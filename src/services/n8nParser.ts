import type {
  AuditReview,
  BudgetMetric,
  ClientBrief,
  FinalReport,
  FlaggedIssue,
  N8nStatusResponse,
  N8nWorkforceResult,
  RiskMitigation,
} from '../types/workflow';
import {
  classifyIssue,
  classifyRiskImpact,
  parseNumericValue,
} from '../utils/formatters';

function normalizeStringList(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value
      .map((item) => String(item).trim())
      .filter((s) => s.length > 0 && s.toLowerCase() !== 'none');
  }
  if (typeof value !== 'string') return [];
  const trimmed = value.trim();
  if (!trimmed || /^none\.?$/i.test(trimmed)) return [];
  if (trimmed.includes(';')) {
    return trimmed
      .split(/\s*;\s*/)
      .map((s) => s.replace(/^[-•*]\s*/, '').trim())
      .filter(Boolean);
  }
  if (trimmed.includes('\n')) {
    return trimmed
      .split(/\r?\n+/)
      .map((s) => s.replace(/^[-•*]\s*/, '').trim())
      .filter(Boolean);
  }
  return [trimmed];
}

function normalizeChannels(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter(Boolean);
  }
  if (typeof value !== 'string') return [];
  const trimmed = value.trim();
  if (!trimmed) return [];
  if (trimmed.includes('\n')) {
    return trimmed
      .split(/\r?\n+/)
      .map((s) => s.replace(/^[-•*]\s*/, '').trim())
      .filter(Boolean);
  }
  return trimmed
    .split(/\s*,\s*(?=[A-Z0-9])/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function normalizeMetrics(rawMetrics: unknown): BudgetMetric[] {
  if (!Array.isArray(rawMetrics)) return [];
  return rawMetrics.map((item, idx) => {
    const rec = (item && typeof item === 'object' ? item : {}) as Record<string, unknown>;
    const resultStr = String(rec.result ?? rec.value ?? '0');
    return {
      metric: String(rec.metric ?? rec.name ?? `Metric ${idx + 1}`),
      calculation: String(rec.calculation ?? rec.formula ?? ''),
      result: resultStr,
      numericResult: parseNumericValue(resultStr),
    };
  });
}

function normalizeRisks(result: N8nWorkforceResult): RiskMitigation[] {
  const rawRisks =
    result.strategy?.risks_and_mitigations ??
    result.strategy?.risks ??
    result.strategy?.risk_mitigations ??
    result.analysis?.risks ??
    result.risks;

  if (Array.isArray(rawRisks)) {
    return rawRisks.map((item, idx) => {
      if (typeof item === 'string') {
        return {
          id: `risk-${idx}`,
          risk: item,
          mitigation: 'Monitor closely and apply contingency plan from strategy brief.',
          impact: classifyRiskImpact(item),
        };
      }
      const rec = (item && typeof item === 'object' ? item : {}) as Record<string, unknown>;
      const riskText = String(rec.risk ?? rec.issue ?? '');
      return {
        id: `risk-${idx}`,
        risk: riskText,
        mitigation: String(rec.mitigation ?? rec.action ?? ''),
        impact: classifyRiskImpact(riskText),
      };
    });
  }

  return normalizeStringList(rawRisks).map((line, idx) => ({
    id: `risk-${idx}`,
    risk: line,
    mitigation: 'Review mitigation plan with operations lead.',
    impact: classifyRiskImpact(line),
  }));
}

export function buildFlaggedIssues(rawIssues: unknown): FlaggedIssue[] {
  return normalizeStringList(rawIssues).map((desc, idx) => {
    const meta = classifyIssue(desc, idx);
    return {
      id: `issue-${idx}`,
      ...meta,
      description: desc,
      acknowledged: false,
    };
  });
}

export function hydrateBriefFromStatus(
  statusRes: N8nStatusResponse,
  currentBrief: ClientBrief
): ClientBrief {
  const budgetFromAnalysis = statusRes.result?.analysis?.budget_inr;
  const factsText = normalizeStringList(statusRes.result?.research?.verified_facts).join(' ');

  let inferredPrice = currentBrief.sellingPriceInr;
  if (inferredPrice === null && factsText) {
    const priceMatch = factsText.match(/selling price[^0-9]*(?:INR|₹)?\s*([\d,]+)/i);
    if (priceMatch) inferredPrice = parseNumericValue(priceMatch[1]);
  }

  let inferredDays = currentBrief.launchPeriodDays;
  if (inferredDays === null && factsText) {
    const daysMatch = factsText.match(/(\d+)\s*days/i);
    if (daysMatch) inferredDays = parseNumericValue(daysMatch[1]);
  }

  return {
    ...currentBrief,
    title: currentBrief.title.trim() || statusRes.title || 'AI Digital Workforce Strategy',
    budgetInr:
      currentBrief.budgetInr ??
      (typeof budgetFromAnalysis === 'number' ? budgetFromAnalysis : null),
    sellingPriceInr: inferredPrice,
    launchPeriodDays: inferredDays,
  };
}

export function parseWorkforceReview(
  result: N8nWorkforceResult | undefined,
  runId: string
): AuditReview {
  const review = result?.review ?? {};
  const verdict = String(review.verdict || 'HUMAN REVIEW REQUIRED').trim();
  const flaggedIssues = buildFlaggedIssues(review.flagged_issues);
  const unsupportedClaims = normalizeStringList(review.unsupported_claims);
  const missingInformation = normalizeStringList(result?.research?.missing_information);
  const summary = String(review.revision_notes || '').trim();

  return {
    verdict,
    mathCheckPassed:
      typeof review.math_check_passed === 'boolean' ? review.math_check_passed : undefined,
    constraintsRespected:
      typeof review.constraints_respected === 'boolean'
        ? review.constraints_respected
        : undefined,
    flaggedIssues,
    unsupportedClaims,
    missingInformation,
    summary,
    runId,
    rawResult: result,
  };
}

export function parseWorkforceFinalReport(
  result: N8nWorkforceResult | undefined,
  brief: ClientBrief,
  runId: string,
  reviewerNotes?: string
): FinalReport {
  const safeResult = result ?? {};
  const budgetMetrics = normalizeMetrics(safeResult.analysis?.metrics_table);
  const pilot = String(safeResult.strategy?.recommended_pilot ?? '').trim();
  const pricing = String(safeResult.strategy?.pricing_strategy ?? '').trim();
  const channels = normalizeChannels(safeResult.strategy?.marketing_channels);
  const risks = normalizeRisks(safeResult);
  const facts = normalizeStringList(safeResult.research?.verified_facts);

  // Merge research + analysis assumptions cleanly without duplicates
  const mergedAssumptions = Array.from(
    new Set([
      ...normalizeStringList(safeResult.research?.assumptions),
      ...normalizeStringList(safeResult.analysis?.assumptions),
    ])
  );

  const competitors = normalizeStringList(safeResult.research?.competitors);
  const customerNeeds = normalizeStringList(safeResult.research?.customer_needs);
  const successCriteria = normalizeStringList(safeResult.strategy?.success_criteria);
  const missingInformation = normalizeStringList(safeResult.research?.missing_information);

  const reviewerVerdict = String(
    safeResult.review?.verdict || 'HUMAN REVIEW REQUIRED'
  ).trim();

  const fallbackRisks: RiskMitigation[] =
    risks.length > 0
      ? risks
      : buildFlaggedIssues(safeResult.review?.flagged_issues).map((issue, idx) => ({
          id: `flag-risk-${idx}`,
          risk: issue.description,
          mitigation: 'Verified and accepted during human quality review gate.',
          impact: issue.severity === 'high' ? 'High' : 'Medium',
        }));

  return {
    id: runId || `rep-${Date.now()}`,
    createdAt: new Date().toISOString(),
    brief: {
      ...brief,
      budgetInr:
        brief.budgetInr ??
        (typeof safeResult.analysis?.budget_inr === 'number'
          ? safeResult.analysis.budget_inr
          : null),
    },
    reviewerVerdict,
    humanApproved: true,
    reviewerNotes: reviewerNotes?.trim() || undefined,
    budgetMetrics,
    pilot,
    pricing,
    channels,
    risks: fallbackRisks,
    facts,
    assumptions: mergedAssumptions,
    competitors,
    customerNeeds,
    successCriteria,
    missingInformation,
    rawPayload: safeResult,
  };
}

export function parseMissingFieldsList(missingText: string | undefined): Array<
  'budgetInr' | 'sellingPriceInr' | 'launchPeriodDays'
> {
  const lower = String(missingText || '').toLowerCase();
  const fields: Array<'budgetInr' | 'sellingPriceInr' | 'launchPeriodDays'> = [];
  if (lower.includes('budget')) fields.push('budgetInr');
  if (lower.includes('selling') || lower.includes('price')) fields.push('sellingPriceInr');
  if (lower.includes('launch') || lower.includes('day') || lower.includes('period')) {
    fields.push('launchPeriodDays');
  }
  return fields;
}
