export type WorkflowStage =
  | 'brief'
  | 'processing'
  | 'needs_info'
  | 'review'
  | 'exporting'
  | 'report';

export type ConnectionMode = 'live' | 'demo';

export interface ConnectionConfig {
  mode: ConnectionMode;
  apiBaseUrl: string;
  useViteProxy: boolean;
  n8nOrigin: string;
  pollIntervalMs: number;
  maxPollDurationMs: number;
  authHeaderName: string;
  authHeaderValue: string;
}

export interface ClientBrief {
  title: string;
  problemStatement: string;
  budgetInr: number | null;
  sellingPriceInr: number | null;
  launchPeriodDays: number | null;
  surveyNotes: string;
}

export interface MissingDetailsPrompt {
  message: string;
  missingFields: Array<'budgetInr' | 'sellingPriceInr' | 'launchPeriodDays'>;
  rawMissing?: string;
}

export interface FlaggedIssue {
  id: string;
  title: string;
  category: 'Regulatory' | 'Unit Cost' | 'Budget' | 'Timeline' | 'Market' | 'Audit';
  severity: 'high' | 'medium' | 'low';
  description: string;
  acknowledged: boolean;
  resolutionNote?: string;
}

export interface AuditReview {
  verdict: string;
  mathCheckPassed?: boolean;
  constraintsRespected?: boolean;
  flaggedIssues: FlaggedIssue[];
  unsupportedClaims: string[];
  missingInformation: string[];
  summary: string;
  runId?: string;
  rawResult?: N8nWorkforceResult | unknown;
}

export interface BudgetMetric {
  metric: string;
  calculation: string;
  result: string;
  numericResult: number | null;
}

export interface RiskMitigation {
  id: string;
  risk: string;
  mitigation: string;
  impact: 'High' | 'Medium' | 'Low';
}

export interface FinalReport {
  id: string;
  createdAt: string;
  brief: ClientBrief;
  reviewerVerdict: string;
  humanApproved: boolean;
  reviewerNotes?: string;
  budgetMetrics: BudgetMetric[];
  pilot: string;
  pricing: string;
  channels: string[];
  risks: RiskMitigation[];
  facts: string[];
  assumptions: string[];
  competitors: string[];
  customerNeeds: string[];
  successCriteria: string[];
  missingInformation: string[];
  rawPayload?: unknown;
}

export type FlashcardCategory =
  | 'all'
  | 'financials'
  | 'strategy'
  | 'risks'
  | 'facts';

export interface FlashcardItem {
  id: string;
  category: Exclude<FlashcardCategory, 'all'>;
  badge: string;
  accent: 'indigo' | 'emerald' | 'amber' | 'rose' | 'violet' | 'sky';
  frontTitle: string;
  frontValue?: string;
  frontSubtitle: string;
  backHeading: string;
  backBody: string;
  backMeta?: string[];
}

export interface SavedSession {
  id: string;
  title: string;
  createdAt: string;
  mode: ConnectionMode;
  report: FinalReport;
}

export interface PollingTelemetry {
  runId: string;
  attempt: number;
  elapsedMs: number;
  lastStatus: string;
}

export interface N8nRiskItem {
  risk?: string;
  mitigation?: string;
}

// Exact payload returned by GET /workforce/status?runId=...
export interface N8nWorkforceResult {
  review?: {
    verdict?: string;
    math_check_passed?: boolean;
    constraints_respected?: boolean;
    flagged_issues?: string[] | string;
    unsupported_claims?: string[] | string;
    revision_notes?: string;
  };
  strategy?: {
    budget_feasible?: boolean;
    recommended_pilot?: string;
    pricing_strategy?: string;
    marketing_channels?: string[] | string;
    risks_and_mitigations?: N8nRiskItem[];
    risks?: N8nRiskItem[] | string[] | string;
    risk_mitigations?: N8nRiskItem[];
    success_criteria?: string[] | string;
  };
  analysis?: {
    budget_inr?: number;
    planned_expense_inr?: number;
    remaining_budget_inr?: number;
    potential_revenue_inr?: number;
    potential_surplus_inr?: number;
    supplier_cost_verified?: boolean;
    assumptions?: string[] | string;
    metrics_table?: Array<{
      metric?: string;
      calculation?: string;
      result?: string | number;
    }>;
    risks?: N8nRiskItem[];
  };
  research?: {
    competitors?: string[] | string;
    customer_needs?: string[] | string;
    verified_facts?: string[] | string;
    assumptions?: string[] | string;
    missing_information?: string[] | string;
    source_links?: string[];
  };
  risks?: N8nRiskItem[];
}

export interface N8nStatusResponse {
  runId?: string;
  status: 'running' | 'awaiting_approval' | 'approved' | 'not_found' | string;
  title?: string;
  result?: N8nWorkforceResult;
  error?: string | null;
}
