import { CheckCircle2, Loader2, Shield, Wifi, X, XCircle, Zap } from 'lucide-react';
import { useEffect, useState } from 'react';
import { testWorkforceConnection } from '../../services/n8nClient';
import type { ConnectionConfig } from '../../types/workflow';

interface ConnectionModalProps {
  isOpen: boolean;
  config: ConnectionConfig;
  onSave: (config: ConnectionConfig) => void;
  onClose: () => void;
}

export function ConnectionModal({ isOpen, config, onSave, onClose }: ConnectionModalProps) {
  const [draft, setDraft] = useState<ConnectionConfig>(config);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ ok: boolean; detail: string } | null>(null);

  useEffect(() => {
    if (isOpen) {
      setDraft(config);
      setTestResult(null);
    }
  }, [config, isOpen]);

  if (!isOpen) return null;

  const handleTest = async () => {
    setTesting(true);
    setTestResult(null);
    const result = await testWorkforceConnection(draft);
    setTestResult(result);
    setTesting(false);
  };

  const handleApply = () => {
    onSave(draft);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
      <div className="animate-fade-slide-up max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              n8n Workflow Connection
            </h2>
            <p className="text-xs text-slate-500">
              Configured for your n8n Workforce REST + Polling API
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 space-y-5">
          {/* Mode Selector */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setDraft({ ...draft, mode: 'live' })}
              className={`flex items-start gap-2.5 rounded-2xl border p-3.5 text-left transition-all ${
                draft.mode === 'live'
                  ? 'border-emerald-500 bg-emerald-50/70 ring-2 ring-emerald-500/15'
                  : 'border-slate-200 hover:bg-slate-50'
              }`}
            >
              <Wifi className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              <div>
                <p className="text-xs font-bold text-slate-900">Live n8n API</p>
                <p className="mt-0.5 text-[11px] text-slate-500">
                  POST /brief → Poll /status → POST /approve
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setDraft({ ...draft, mode: 'demo' })}
              className={`flex items-start gap-2.5 rounded-2xl border p-3.5 text-left transition-all ${
                draft.mode === 'demo'
                  ? 'border-violet-500 bg-violet-50/70 ring-2 ring-violet-500/15'
                  : 'border-slate-200 hover:bg-slate-50'
              }`}
            >
              <Zap className="mt-0.5 h-4 w-4 shrink-0 text-violet-600" />
              <div>
                <p className="text-xs font-bold text-slate-900">Interactive Demo</p>
                <p className="mt-0.5 text-[11px] text-slate-500">
                  Simulate all stages locally without hitting n8n
                </p>
              </div>
            </button>
          </div>

          {/* Live Settings */}
          <div className="space-y-4 rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                n8n Workforce API Base URL
              </label>
              <input
                type="text"
                value={draft.apiBaseUrl}
                onChange={(e) => setDraft({ ...draft, apiBaseUrl: e.target.value })}
                placeholder="https://mritunjay17.app.n8n.cloud/webhook/workforce"
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 font-mono text-xs text-slate-800 focus:border-indigo-500 focus:outline-none"
              />
              <p className="mt-1 text-[11px] text-slate-500">
                Appends <code>/brief</code>, <code>/status?runId=...</code>, and{' '}
                <code>/approve</code> automatically.
              </p>
            </div>

            {/* Proxy rewrite option */}
            <div className="rounded-xl border border-slate-200 bg-white p-3">
              <label className="flex cursor-pointer items-start gap-2.5">
                <input
                  type="checkbox"
                  checked={draft.useViteProxy}
                  onChange={(e) => setDraft({ ...draft, useViteProxy: e.target.checked })}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-indigo-600"
                />
                <div className="text-xs">
                  <p className="font-semibold text-slate-800">
                    Use Vite Dev Proxy (<code>/n8n</code>) during <code>npm run dev</code>
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-500">
                    Prevents browser CORS blocks in local dev when calling n8n Cloud. Uncheck if
                    n8n already sends CORS headers.
                  </p>
                </div>
              </label>

              {draft.useViteProxy && (
                <input
                  type="text"
                  value={draft.n8nOrigin}
                  onChange={(e) => setDraft({ ...draft, n8nOrigin: e.target.value })}
                  placeholder="https://mritunjay17.app.n8n.cloud"
                  className="mt-2.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-mono text-xs text-slate-700 focus:border-indigo-500 focus:outline-none"
                />
              )}
            </div>

            {/* Polling cadence */}
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Poll Interval (ms)
                </label>
                <input
                  type="number"
                  min={1000}
                  step={500}
                  value={draft.pollIntervalMs}
                  onChange={(e) =>
                    setDraft({ ...draft, pollIntervalMs: Number(e.target.value) || 5000 })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 font-mono text-xs"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Max Wait Timeout (ms)
                </label>
                <input
                  type="number"
                  min={30000}
                  step={10000}
                  value={draft.maxPollDurationMs}
                  onChange={(e) =>
                    setDraft({ ...draft, maxPollDurationMs: Number(e.target.value) || 300000 })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 font-mono text-xs"
                />
              </div>
            </div>

            {/* Optional Auth Header */}
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 flex items-center gap-1 text-xs font-semibold text-slate-700">
                  <Shield className="h-3 w-3 text-slate-400" />
                  <span>Auth Header Name (optional)</span>
                </label>
                <input
                  type="text"
                  value={draft.authHeaderName}
                  onChange={(e) => setDraft({ ...draft, authHeaderName: e.target.value })}
                  placeholder="Authorization or X-API-Key"
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 font-mono text-xs"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Auth Header Value (optional)
                </label>
                <input
                  type="password"
                  value={draft.authHeaderValue}
                  onChange={(e) => setDraft({ ...draft, authHeaderValue: e.target.value })}
                  placeholder="Bearer your-secret-token"
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 font-mono text-xs"
                />
              </div>
            </div>

            {/* Ping Test */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <button
                type="button"
                onClick={handleTest}
                disabled={testing}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60"
              >
                {testing ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Wifi className="h-3.5 w-3.5" />
                )}
                <span>Test /workforce/status</span>
              </button>
            </div>

            {testResult && (
              <div
                className={`flex items-start gap-2 rounded-xl border p-3 text-xs ${
                  testResult.ok
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                    : 'border-rose-200 bg-rose-50 text-rose-800'
                }`}
              >
                {testResult.ok ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                ) : (
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0" />
                )}
                <span>{testResult.detail}</span>
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-2.5 border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleApply}
            className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2 text-xs font-bold text-white shadow-sm hover:opacity-95"
          >
            Save Configuration
          </button>
        </div>
      </div>
    </div>
  );
}
