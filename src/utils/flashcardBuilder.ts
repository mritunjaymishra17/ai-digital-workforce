import type { FinalReport, FlashcardItem } from '../types/workflow';
import { formatINR, isCurrencyMetric } from './formatters';

export function buildFlashcardsFromReport(report: FinalReport): FlashcardItem[] {
  const cards: FlashcardItem[] = [];

  // 1. Financial Metric Flashcards
  report.budgetMetrics.forEach((metric, index) => {
    const formattedResult = isCurrencyMetric(metric)
      ? formatINR(metric.result)
      : metric.result;

    const lower = metric.metric.toLowerCase();
    const accent: FlashcardItem['accent'] =
      lower.includes('revenue') || lower.includes('surplus')
        ? 'emerald'
        : lower.includes('remaining')
          ? 'amber'
          : 'indigo';

    cards.push({
      id: `metric-${index}`,
      category: 'financials',
      badge: 'Budget Metric',
      accent,
      frontTitle: metric.metric,
      frontValue: formattedResult,
      frontSubtitle: 'Tap to inspect exact AI formula & unit economics breakdown',
      backHeading: 'Calculation Logic',
      backBody: metric.calculation || 'Derived directly from brief constraints.',
      backMeta: [`Output: ${formattedResult}`, `Source: Financial Analyst Agent`],
    });
  });

  // 2. Strategy Flashcards (Pilot, Pricing, Channels, Success Criteria)
  if (report.pilot) {
    cards.push({
      id: 'strategy-pilot',
      category: 'strategy',
      badge: 'Pilot Blueprint',
      accent: 'violet',
      frontTitle: 'Go-To-Market Pilot Design',
      frontValue: `${report.brief.launchPeriodDays ?? 30}-Day Execution`,
      frontSubtitle: 'Hyper-focused validation & launch sprint strategy',
      backHeading: 'Pilot Execution Plan',
      backBody: report.pilot,
      backMeta: ['Stage: Launch Strategist Agent', `Timeline: ${report.brief.launchPeriodDays ?? 30} days`],
    });
  }

  if (report.pricing) {
    cards.push({
      id: 'strategy-pricing',
      category: 'strategy',
      badge: 'Pricing & Incentives',
      accent: 'sky',
      frontTitle: 'Pricing & Offer Mechanics',
      frontValue: report.brief.sellingPriceInr ? formatINR(report.brief.sellingPriceInr) : 'Value Pricing',
      frontSubtitle: 'Anchor price positioning, referrals & bundle incentives',
      backHeading: 'Pricing Playbook',
      backBody: report.pricing,
      backMeta: ['Objective: Maximize AOV & velocity'],
    });
  }

  if (report.channels.length > 0) {
    cards.push({
      id: 'strategy-channels',
      category: 'strategy',
      badge: 'Distribution',
      accent: 'indigo',
      frontTitle: 'Acquisition Channels',
      frontValue: `${report.channels.length} Active Channels`,
      frontSubtitle: 'Targeted organic, community & paid distribution mix',
      backHeading: 'Channel Stack',
      backBody: report.channels.map((c, idx) => `${idx + 1}. ${c}`).join('\n'),
      backMeta: ['Focus: High-intent CAC efficiency'],
    });
  }

  if (report.successCriteria.length > 0) {
    cards.push({
      id: 'strategy-kpis',
      category: 'strategy',
      badge: 'Success KPIs',
      accent: 'emerald',
      frontTitle: 'Pilot Success Criteria',
      frontValue: `${report.successCriteria.length} Target KPIs`,
      frontSubtitle: 'Measurable exit benchmarks to validate scale-up',
      backHeading: 'Target Benchmarks',
      backBody: report.successCriteria.map((k, idx) => `${idx + 1}. ${k}`).join('\n'),
      backMeta: ['Stage: Strategist KPIs'],
    });
  }

  // 3. Risk & Mitigation Flashcards
  report.risks.forEach((item, index) => {
    cards.push({
      id: `risk-${index}`,
      category: 'risks',
      badge: `${item.impact} Risk`,
      accent: 'rose',
      frontTitle: `Risk Alert #${index + 1}`,
      frontValue: item.impact === 'High' ? 'Critical Watch' : 'Mitigable',
      frontSubtitle: item.risk,
      backHeading: 'Recommended Mitigation',
      backBody: item.mitigation,
      backMeta: [`Impact Level: ${item.impact}`, 'Audited by Strategy & Risk Agent'],
    });
  });

  // 4. Market Research, Verified Facts & Assumptions Flashcards
  if (report.competitors.length > 0) {
    cards.push({
      id: 'research-competitors',
      category: 'facts',
      badge: 'Competitors',
      accent: 'violet',
      frontTitle: 'Competitor Landscape',
      frontValue: `${report.competitors.length} Key Players`,
      frontSubtitle: 'Incumbent & niche alternatives competing for buyer budget',
      backHeading: 'Identified Competitors',
      backBody: report.competitors.map((c) => `• ${c}`).join('\n'),
      backMeta: ['Market Researcher Agent'],
    });
  }

  if (report.customerNeeds.length > 0) {
    cards.push({
      id: 'research-needs',
      category: 'facts',
      badge: 'Customer Needs',
      accent: 'sky',
      frontTitle: 'Core Buyer Drivers',
      frontValue: `${report.customerNeeds.length} Insights`,
      frontSubtitle: 'Primary purchase triggers identified in target segment',
      backHeading: 'Customer Needs',
      backBody: report.customerNeeds.map((n) => `• ${n}`).join('\n'),
      backMeta: ['Voice of Customer'],
    });
  }

  if (report.facts.length > 0) {
    cards.push({
      id: 'facts-verified',
      category: 'facts',
      badge: 'Verified Facts',
      accent: 'emerald',
      frontTitle: 'Grounded Project Facts',
      frontValue: `${report.facts.length} Verified Inputs`,
      frontSubtitle: 'Confirmed constraints never invented by the AI team',
      backHeading: 'Confirmed Ground Truth',
      backBody: report.facts.map((f) => `• ${f}`).join('\n'),
      backMeta: ['Zero hallucination guardrail'],
    });
  }

  if (report.assumptions.length > 0) {
    cards.push({
      id: 'facts-assumptions',
      category: 'facts',
      badge: 'Assumptions',
      accent: 'amber',
      frontTitle: 'Working Model Assumptions',
      frontValue: `${report.assumptions.length} Assumptions`,
      frontSubtitle: 'Explicit boundaries requiring real-world validation',
      backHeading: 'Explicit Assumptions',
      backBody: report.assumptions.map((a) => `• ${a}`).join('\n'),
      backMeta: ['Verify before full capital deployment'],
    });
  }

  return cards;
}
