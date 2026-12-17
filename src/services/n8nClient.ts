import type {
  ClientBrief,
  ConnectionConfig,
  N8nStatusResponse,
} from '../types/workflow';
import { parseMissingFieldsList } from './n8nParser';

export function resolveApiBaseUrl(config: ConnectionConfig): string {
  const rawBase = config.apiBaseUrl.trim().replace(/\/+$/, '');
  if (!rawBase) return '';

  if (rawBase.startsWith('/n8n')) {
    return rawBase;
  }

  // In Vite dev server, rewrite matching n8n origin through /n8n proxy to avoid CORS issues
  if (import.meta.env.DEV && config.useViteProxy && config.n8nOrigin) {
    const cleanOrigin = config.n8nOrigin.trim().replace(/\/+$/, '');
    if (rawBase.startsWith(cleanOrigin)) {
      return `/n8n${rawBase.slice(cleanOrigin.length)}`;
    }
  }

  return rawBase;
}

function buildHeaders(config: ConnectionConfig): Record<string, string> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  };

  if (config.authHeaderName.trim() && config.authHeaderValue.trim()) {
    headers[config.authHeaderName.trim()] = config.authHeaderValue.trim();
  }

  return headers;
}

export function buildBriefPayload(brief: ClientBrief) {
  return {
    title: brief.title.trim(),
    problem_statement: brief.problemStatement.trim(),
    budget_inr: Number(brief.budgetInr ?? 0),
    selling_price_inr: Number(brief.sellingPriceInr ?? 0),
    launch_days: Number(brief.launchPeriodDays ?? 0),
    optional_survey_notes: brief.surveyNotes.trim(),
  };
}

export type SubmitBriefOutcome =
  | { kind: 'running'; runId: string; status: string }
  | { kind: 'missing_fields'; missingText: string; missingFields: Array<'budgetInr' | 'sellingPriceInr' | 'launchPeriodDays'> };

export async function submitWorkforceBrief(
  brief: ClientBrief,
  config: ConnectionConfig
): Promise<SubmitBriefOutcome> {
  const base = resolveApiBaseUrl(config);
  if (!base) {
    throw new Error('API Base URL is not configured. Open Connection Settings to set it.');
  }

  const response = await fetch(`${base}/brief`, {
    method: 'POST',
    headers: buildHeaders(config),
    body: JSON.stringify(buildBriefPayload(brief)),
  });

  let json: Record<string, unknown> = {};
  const text = await response.text();
  if (text.trim()) {
    try {
      json = JSON.parse(text) as Record<string, unknown>;
    } catch {
      if (!response.ok) {
        throw new Error(`n8n returned HTTP ${response.status}: ${text.slice(0, 200)}`);
      }
    }
  }

  if (!response.ok) {
    if (json.error === 'missing_fields' || typeof json.missing === 'string') {
      const missingText = String(json.missing || 'Required commercial fields are missing.');
      return {
        kind: 'missing_fields',
        missingText,
        missingFields: parseMissingFieldsList(missingText),
      };
    }
    throw new Error(
      String(json.message || json.error || `n8n returned HTTP ${response.status}`)
    );
  }

  const runId = String(json.runId || '');
  if (!runId) {
    throw new Error('n8n /brief succeeded but did not return a runId.');
  }

  return {
    kind: 'running',
    runId,
    status: String(json.status || 'running'),
  };
}

export async function fetchWorkforceStatus(
  runId: string,
  config: ConnectionConfig,
  signal?: AbortSignal
): Promise<N8nStatusResponse> {
  const base = resolveApiBaseUrl(config);
  const response = await fetch(
    `${base}/status?runId=${encodeURIComponent(runId)}`,
    {
      method: 'GET',
      headers: buildHeaders(config),
      signal,
    }
  );

  const text = await response.text();
  if (!response.ok) {
    throw new Error(`Status check failed (HTTP ${response.status})${text ? `: ${text.slice(0, 160)}` : ''}`);
  }

  return JSON.parse(text) as N8nStatusResponse;
}

export async function approveWorkforceRun(
  runId: string,
  config: ConnectionConfig
): Promise<{ status: string }> {
  const base = resolveApiBaseUrl(config);
  const response = await fetch(`${base}/approve`, {
    method: 'POST',
    headers: buildHeaders(config),
    body: JSON.stringify({
      runId,
      confirmed: true,
    }),
  });

  const text = await response.text();
  let json: Record<string, unknown> = {};
  if (text.trim()) {
    try {
      json = JSON.parse(text) as Record<string, unknown>;
    } catch {
      throw new Error(`Invalid JSON from /approve: ${text.slice(0, 160)}`);
    }
  }

  if (!response.ok) {
    throw new Error(String(json.error || json.message || `Approval failed (HTTP ${response.status})`));
  }

  if (json.status !== 'approved') {
    throw new Error(String(json.error || `Approval returned unexpected status: ${json.status}`));
  }

  return { status: 'approved' };
}

export async function testWorkforceConnection(
  config: ConnectionConfig
): Promise<{ ok: boolean; detail: string }> {
  const base = resolveApiBaseUrl(config);
  if (!base) {
    return { ok: false, detail: 'Please enter your n8n Workforce API Base URL first.' };
  }

  try {
    const response = await fetch(`${base}/status?runId=__connection_check__`, {
      method: 'GET',
      headers: buildHeaders(config),
    });

    if (response.ok) {
      return {
        ok: true,
        detail: `Connected to ${base} (HTTP ${response.status}). Ready to run workflows.`,
      };
    }

    return {
      ok: false,
      detail: `Reached ${base} but received HTTP ${response.status}. Check if your n8n workflow is Active.`,
    };
  } catch (err) {
    return {
      ok: false,
      detail: `Could not reach ${base}. ${err instanceof Error ? err.message : 'Enable Vite Proxy or check CORS.'}`,
    };
  }
}
