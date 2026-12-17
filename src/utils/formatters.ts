import type {
  BudgetMetric,
  ClientBrief,
  FinalReport,
  FlaggedIssue,
  RiskMitigation,
} from '../types/workflow';

export function formatINR(amount: number | string | null | undefined): string {
  if (amount === null || amount === undefined || amount === '') return '—';
  const num = typeof amount === 'number' ? amount : Number(String(amount).replace(/[^0-9.-]/g, ''));
  if (!Number.isFinite(num)) return String(amount);
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(num);
}

export function parseNumericValue(value: unknown): number | null {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value !== 'string') return null;
  const cleaned = value.replace(/[^0-9.-]/g, '');
  if (!cleaned) return null;
  const num = Number(cleaned);
  return Number.isFinite(num) ? num : null;
}

export function classifyIssue(text: string, index: number): Pick<FlaggedIssue, 'title' | 'category' | 'severity'> {
  const lower = text.toLowerCase();
  if (lower.includes('bis') || lower.includes('certification')) {
    return {
      title: 'Mandatory BIS & Certification Compliance',
      category: 'Regulatory',
      severity: 'high',
    };
  }
  if (lower.includes('legal') || lower.includes('gst') || lower.includes('regulatory')) {
    return {
      title: 'Legal, GST & Regulatory Exclusion',
      category: 'Regulatory',
      severity: 'high',
    };
  }
  if (lower.includes('branding') || lower.includes('logistics') || lower.includes('tight') || lower.includes('packaging')) {
    return {
      title: 'Logistics & Packaging Estimate Risk',
      category: 'Budget',
      severity: 'medium',
    };
  }
  if (lower.includes('production cost') || lower.includes('per unit') || lower.includes('moq') || lower.includes('unit cost')) {
    return {
      title: 'Unverified Supplier Unit Cost',
      category: 'Unit Cost',
      severity: 'medium',
    };
  }
  if (lower.includes('budget') || lower.includes('buffer') || lower.includes('expense')) {
    return {
      title: 'Budget Allocation Watch',
      category: 'Budget',
      severity: 'medium',
    };
  }
  if (lower.includes('timeline') || lower.includes('day') || lower.includes('launch') || lower.includes('schedule')) {
    return {
      title: 'Launch Timeline Feasibility',
      category: 'Timeline',
      severity: 'medium',
    };
  }
  return {
    title: `Audit Finding #${index + 1}`,
    category: 'Audit',
    severity: 'medium',
  };
}

export function classifyRiskImpact(text: string): RiskMitigation['impact'] {
  const lower = text.toLowerCase();
  if (lower.includes('exhaustion') || lower.includes('mandatory') || lower.includes('legal') || lower.includes('fail')) {
    return 'High';
  }
  if (lower.includes('high') || lower.includes('trust') || lower.includes('cost')) {
    return 'Medium';
  }
  return 'Low';
}

export function isCurrencyMetric(metric: BudgetMetric): boolean {
  const name = metric.metric.toLowerCase();
  return (
    name.includes('cost') ||
    name.includes('budget') ||
    name.includes('revenue') ||
    name.includes('surplus') ||
    name.includes('profit') ||
    name.includes('allocation') ||
    name.includes('logistics') ||
    name.includes('price') ||
    name.includes('marketing')
  );
}

export function extractPricingHighlights(pricingText: string): string[] {
  const matches =
    pricingText.match(
      /(?:₹\s*\d[\d,]*|INR\s*\d[\d,]*|\d[\d,]*\s*INR|\d+(?:\.\d+)?%|Bundle\s+of\s+\d+)/gi
    ) ?? [];
  return Array.from(new Set(matches.map((m) => m.trim()))).slice(0, 4);
}

export function reportToMarkdown(report: FinalReport): string {
  const lines: string[] = [
    `# ${report.brief.title || 'AI Digital Workforce — Final Report'}`,
    '',
    `**Generated:** ${new Date(report.createdAt).toLocaleString()}`,
    `**Reviewer Verdict:** ${report.reviewerVerdict}`,
    `**Human Approved:** ${report.humanApproved ? 'Yes' : 'Pending'}`,
    report.reviewerNotes ? `**Reviewer Notes:** ${report.reviewerNotes}` : '',
    '',
    '## Client Brief',
    `- **Problem Statement:** ${report.brief.problemStatement}`,
    `- **Budget:** ${formatINR(report.brief.budgetInr)}`,
    `- **Selling Price:** ${formatINR(report.brief.sellingPriceInr)}`,
    `- **Launch Period:** ${report.brief.launchPeriodDays ?? '—'} days`,
    report.brief.surveyNotes ? `- **Survey Notes:** ${report.brief.surveyNotes}` : '',
    '',
    '## Budget Metrics',
    ...report.budgetMetrics.map(
      (m) => `- **${m.metric}:** ${isCurrencyMetric(m) ? formatINR(m.result) : m.result} _(${m.calculation})_`
    ),
    '',
    '## Pilot Blueprint',
    report.pilot,
    '',
    '## Pricing Strategy',
    report.pricing,
    '',
    '## Acquisition Channels',
    ...report.channels.map((ch) => `- ${ch}`),
    '',
    '## Risks & Mitigations',
    ...report.risks.map((r, i) => `${i + 1}. **Risk:** ${r.risk}\n   - **Mitigation:** ${r.mitigation}`),
    ...(report.successCriteria.length > 0
      ? ['', '## Success Criteria', ...report.successCriteria.map((s) => `- ${s}`)]
      : []),
    ...(report.competitors.length > 0
      ? ['', '## Competitor Landscape', ...report.competitors.map((c) => `- ${c}`)]
      : []),
    ...(report.customerNeeds.length > 0
      ? ['', '## Customer Needs', ...report.customerNeeds.map((n) => `- ${n}`)]
      : []),
    '',
    '## Verified Facts',
    ...report.facts.map((f) => `- ${f}`),
    '',
    '## Key Assumptions',
    ...report.assumptions.map((a) => `- ${a}`),
    ...(report.missingInformation.length > 0
      ? ['', '## Missing Information / Due Diligence', ...report.missingInformation.map((m) => `- ${m}`)]
      : []),
  ];

  return lines.filter((line) => line !== undefined).join('\n');
}

export function downloadTextFile(filename: string, content: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

export function sanitizeBriefForWebhook(brief: ClientBrief) {
  return {
    title: brief.title.trim(),
    problemStatement: brief.problemStatement.trim(),
    budget: brief.budgetInr,
    budgetInr: brief.budgetInr,
    sellingPrice: brief.sellingPriceInr,
    sellingPriceInr: brief.sellingPriceInr,
    launchPeriod: brief.launchPeriodDays,
    launchPeriodDays: brief.launchPeriodDays,
    surveyNotes: brief.surveyNotes.trim(),
    // Also provide exact n8n Form Trigger labels so existing n8n expressions can read either camelCase or form keys
    Title: brief.title.trim(),
    'Problem Statement': brief.problemStatement.trim(),
    'Budget (INR)': brief.budgetInr ?? '',
    'Selling Price (INR)': brief.sellingPriceInr ?? '',
    'Launch Period (days)': brief.launchPeriodDays ?? '',
    'Survey Notes (optional)': brief.surveyNotes.trim(),
  };
}
