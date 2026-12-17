import { useCallback, useEffect, useRef, useState } from 'react';
import {
  checkDemoMissingFields,
  generateDemoAuditReview,
  generateDemoFinalReport,
  SAMPLE_CLIENT_BRIEF,
  SAMPLE_PRESETS,
} from '../services/mockEngine';
import {
  approveWorkforceRun,
  fetchWorkforceStatus,
  submitWorkforceBrief,
} from '../services/n8nClient';
import {
  hydrateBriefFromStatus,
  parseWorkforceFinalReport,
  parseWorkforceReview,
} from '../services/n8nParser';
import type {
  AuditReview,
  ClientBrief,
  ConnectionConfig,
  FinalReport,
  FlaggedIssue,
  MissingDetailsPrompt,
  N8nWorkforceResult,
  PollingTelemetry,
  SavedSession,
  WorkflowStage,
} from '../types/workflow';

const CONFIG_STORAGE_KEY = 'ai_workforce_n8n_config_v2';
const HISTORY_STORAGE_KEY = 'ai_workforce_history_v1';

const DEFAULT_CONFIG: ConnectionConfig = {
  mode: 'live',
  apiBaseUrl:
    import.meta.env.VITE_N8N_WORKFORCE_BASE ||
    'https://mritunjay17.app.n8n.cloud/webhook/workforce',
  useViteProxy: true,
  n8nOrigin: import.meta.env.VITE_N8N_TARGET || 'https://mritunjay17.app.n8n.cloud',
  pollIntervalMs: 5000,
  maxPollDurationMs: 300000,
  authHeaderName: '',
  authHeaderValue: '',
};

const EMPTY_BRIEF: ClientBrief = {
  title: '',
  problemStatement: '',
  budgetInr: null,
  sellingPriceInr: null,
  launchPeriodDays: null,
  surveyNotes: '',
};

function loadSavedConfig(): ConnectionConfig {
  try {
    const raw = localStorage.getItem(CONFIG_STORAGE_KEY);
    if (!raw) return DEFAULT_CONFIG;
    return { ...DEFAULT_CONFIG, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_CONFIG;
  }
}

function loadSavedHistory(): SavedSession[] {
  try {
    const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function useWorkflowSession() {
  const [stage, setStage] = useState<WorkflowStage>('brief');
  const [brief, setBrief] = useState<ClientBrief>(EMPTY_BRIEF);
  const [connection, setConnection] = useState<ConnectionConfig>(loadSavedConfig);
  const [missingPrompt, setMissingPrompt] = useState<MissingDetailsPrompt | null>(null);
  const [auditReview, setAuditReview] = useState<AuditReview | null>(null);
  const [issues, setIssues] = useState<FlaggedIssue[]>([]);
  const [finalReport, setFinalReport] = useState<FinalReport | null>(null);
  const [history, setHistory] = useState<SavedSession[]>(loadSavedHistory);
  const [polling, setPolling] = useState<PollingTelemetry | null>(null);
  const [error, setError] = useState<string | null>(null);

  const currentRunIdRef = useRef<string | null>(null);
  const latestResultRef = useRef<N8nWorkforceResult | undefined>(undefined);
  const pollTimerRef = useRef<number | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const stopPolling = useCallback(() => {
    if (pollTimerRef.current !== null) {
      window.clearInterval(pollTimerRef.current);
      pollTimerRef.current = null;
    }
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
  }, []);

  useEffect(() => stopPolling, [stopPolling]);

  useEffect(() => {
    try {
      localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(connection));
    } catch {
      // Ignore storage quota issues
    }
  }, [connection]);

  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history.slice(0, 20)));
    } catch {
      // Ignore storage quota issues
    }
  }, [history]);

  const saveReportToHistory = useCallback(
    (report: FinalReport, mode: ConnectionConfig['mode']) => {
      const entry: SavedSession = {
        id: report.id,
        title: report.brief.title || 'Untitled Strategy Report',
        createdAt: report.createdAt,
        mode,
        report,
      };
      setHistory((prev) => [entry, ...prev.filter((item) => item.id !== entry.id)].slice(0, 20));
    },
    []
  );

  const startStatusPolling = useCallback(
    (runId: string, submittedBrief: ClientBrief, cfg: ConnectionConfig) => {
      stopPolling();
      const startedAt = Date.now();
      let attempt = 0;

      setPolling({
        runId,
        attempt: 0,
        elapsedMs: 0,
        lastStatus: 'running',
      });

      const pollOnce = async () => {
        const elapsedMs = Date.now() - startedAt;
        if (elapsedMs > cfg.maxPollDurationMs) {
          stopPolling();
          setPolling(null);
          setError('Workflow run timed out after 5 minutes. Please try again.');
          setStage('brief');
          return;
        }

        attempt += 1;
        const controller = new AbortController();
        abortControllerRef.current = controller;

        try {
          const statusRes = await fetchWorkforceStatus(runId, cfg, controller.signal);
          setPolling({
            runId,
            attempt,
            elapsedMs: Date.now() - startedAt,
            lastStatus: statusRes.status,
          });

          const hydratedBrief = hydrateBriefFromStatus(statusRes, submittedBrief);

          if (statusRes.status === 'awaiting_approval') {
            stopPolling();
            setPolling(null);
            setBrief(hydratedBrief);
            latestResultRef.current = statusRes.result;
            const parsedReview = parseWorkforceReview(statusRes.result, runId);
            setMissingPrompt(null);
            setAuditReview(parsedReview);
            setIssues(parsedReview.flaggedIssues);
            setStage('review');
            return;
          }

          if (statusRes.status === 'approved') {
            stopPolling();
            setPolling(null);
            setBrief(hydratedBrief);
            latestResultRef.current = statusRes.result ?? latestResultRef.current;
            const report = parseWorkforceFinalReport(
              latestResultRef.current,
              hydratedBrief,
              runId
            );
            setFinalReport(report);
            saveReportToHistory(report, 'live');
            setStage('report');
            return;
          }

          if (statusRes.status === 'not_found' || statusRes.error) {
            stopPolling();
            setPolling(null);
            setError(statusRes.error || `Run "${runId}" was not found by n8n.`);
            setStage('brief');
          }
        } catch (err) {
          if (err instanceof DOMException && err.name === 'AbortError') return;
          setPolling((prev) =>
            prev
              ? {
                  ...prev,
                  attempt,
                  elapsedMs: Date.now() - startedAt,
                  lastStatus: 'retrying',
                }
              : null
          );
        }
      };

      window.setTimeout(() => {
        if (currentRunIdRef.current === runId) {
          void pollOnce();
        }
      }, 1500);

      pollTimerRef.current = window.setInterval(() => {
        void pollOnce();
      }, cfg.pollIntervalMs || 5000);
    },
    [saveReportToHistory, stopPolling]
  );

  const loadRunById = useCallback(
    async (rawRunId: string) => {
      const runId = rawRunId.trim();
      if (!runId) return;
      stopPolling();
      setError(null);
      currentRunIdRef.current = runId;
      setStage('processing');

      try {
        const statusRes = await fetchWorkforceStatus(runId, connection);
        if (statusRes.status === 'not_found' || statusRes.error) {
          setError(statusRes.error || `Run "${runId}" was not found.`);
          setStage('brief');
          return;
        }

        const hydratedBrief = hydrateBriefFromStatus(statusRes, EMPTY_BRIEF);
        setBrief(hydratedBrief);

        if (statusRes.status === 'awaiting_approval') {
          latestResultRef.current = statusRes.result;
          const parsedReview = parseWorkforceReview(statusRes.result, runId);
          setAuditReview(parsedReview);
          setIssues(parsedReview.flaggedIssues);
          setStage('review');
          return;
        }

        if (statusRes.status === 'approved') {
          latestResultRef.current = statusRes.result;
          const report = parseWorkforceFinalReport(statusRes.result, hydratedBrief, runId);
          setFinalReport(report);
          saveReportToHistory(report, 'live');
          setStage('report');
          return;
        }

        // Still running -> transition into normal 5s polling
        startStatusPolling(runId, hydratedBrief, connection);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : `Failed to fetch status for runId "${runId}".`
        );
        setStage('brief');
      }
    },
    [connection, saveReportToHistory, startStatusPolling, stopPolling]
  );

  const submitBrief = useCallback(
    async (submittedBrief: ClientBrief, overrideMode?: ConnectionConfig['mode']) => {
      const effectiveMode = overrideMode ?? connection.mode;
      stopPolling();
      setError(null);
      setBrief(submittedBrief);
      setStage('processing');

      if (effectiveMode === 'demo') {
        setPolling(null);
        await new Promise((r) => setTimeout(r, 1500));
        const missing = checkDemoMissingFields(submittedBrief);
        if (missing) {
          setMissingPrompt(missing);
          setStage('needs_info');
          return;
        }
        const { review, rawResult } = generateDemoAuditReview(submittedBrief);
        const demoRunId = review.runId || `demo-${Date.now()}`;
        currentRunIdRef.current = demoRunId;
        latestResultRef.current = rawResult;
        setAuditReview(review);
        setIssues(review.flaggedIssues);
        setStage('review');
        return;
      }

      try {
        const outcome = await submitWorkforceBrief(submittedBrief, connection);
        if (outcome.kind === 'missing_fields') {
          setMissingPrompt({
            message: `n8n requires the following missing fields: ${outcome.missingText}`,
            missingFields: outcome.missingFields,
            rawMissing: outcome.missingText,
          });
          setStage('needs_info');
          return;
        }

        currentRunIdRef.current = outcome.runId;
        startStatusPolling(outcome.runId, submittedBrief, connection);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'Failed to submit brief to n8n /workforce/brief.'
        );
        setStage('brief');
      }
    },
    [connection, startStatusPolling, stopPolling]
  );

  const submitMissingDetails = useCallback(
    async (completedBrief: ClientBrief) => {
      await submitBrief(completedBrief);
    },
    [submitBrief]
  );

  const approveAndExport = useCallback(
    async (reviewerNotes: string) => {
      if (!auditReview) return;
      setError(null);
      setStage('exporting');

      const runId = auditReview.runId || currentRunIdRef.current || `run-${Date.now()}`;
      const rawResult = latestResultRef.current || (auditReview.rawResult as N8nWorkforceResult);

      if (connection.mode === 'demo' || runId.startsWith('demo-')) {
        await new Promise((r) => setTimeout(r, 850));
        const report = generateDemoFinalReport(brief, rawResult, runId, reviewerNotes);
        setFinalReport(report);
        saveReportToHistory(report, 'demo');
        setStage('report');
        return;
      }

      try {
        await approveWorkforceRun(runId, connection);
        const report = parseWorkforceFinalReport(rawResult, brief, runId, reviewerNotes);
        setFinalReport(report);
        saveReportToHistory(report, 'live');
        setStage('report');
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Approval request failed.');
        setStage('review');
      }
    },
    [auditReview, brief, connection, saveReportToHistory]
  );

  const toggleIssue = useCallback((id: string) => {
    setIssues((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, acknowledged: !item.acknowledged } : item
      )
    );
  }, []);

  const acknowledgeAllIssues = useCallback(() => {
    setIssues((prev) => prev.map((item) => ({ ...item, acknowledged: true })));
  }, []);

  const updateIssueNote = useCallback((id: string, note: string) => {
    setIssues((prev) =>
      prev.map((item) => (item.id === id ? { ...item, resolutionNote: note } : item))
    );
  }, []);

  const loadSampleBrief = useCallback((presetId?: string) => {
    const found = presetId
      ? SAMPLE_PRESETS.find((p) => p.id === presetId)?.brief
      : SAMPLE_CLIENT_BRIEF;
    setBrief(found ?? SAMPLE_CLIENT_BRIEF);
    setError(null);
  }, []);

  const clearBrief = useCallback(() => {
    setBrief(EMPTY_BRIEF);
    setError(null);
  }, []);

  const openSavedReport = useCallback(
    (session: SavedSession) => {
      stopPolling();
      setBrief(session.report.brief);
      setFinalReport(session.report);
      setError(null);
      setStage('report');
    },
    [stopPolling]
  );

  const deleteSavedReport = useCallback((id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const resetWorkflow = useCallback(() => {
    stopPolling();
    currentRunIdRef.current = null;
    latestResultRef.current = undefined;
    setPolling(null);
    setBrief(EMPTY_BRIEF);
    setStage('brief');
    setMissingPrompt(null);
    setAuditReview(null);
    setIssues([]);
    setFinalReport(null);
    setError(null);
  }, [stopPolling]);

  const cancelPolling = useCallback(() => {
    stopPolling();
    setPolling(null);
    setStage('brief');
  }, [stopPolling]);

  const navigateStage = useCallback(
    (target: WorkflowStage) => {
      if (target === 'brief') {
        stopPolling();
        setStage('brief');
      }
      if (target === 'review' && auditReview) setStage('review');
      if (target === 'report' && finalReport) setStage('report');
    },
    [auditReview, finalReport, stopPolling]
  );

  return {
    stage,
    brief,
    setBrief,
    connection,
    setConnection,
    missingPrompt,
    auditReview,
    issues,
    finalReport,
    history,
    polling,
    error,
    setError,
    submitBrief,
    loadRunById,
    submitMissingDetails,
    approveAndExport,
    toggleIssue,
    acknowledgeAllIssues,
    updateIssueNote,
    loadSampleBrief,
    clearBrief,
    openSavedReport,
    deleteSavedReport,
    resetWorkflow,
    cancelPolling,
    navigateStage,
  };
}
