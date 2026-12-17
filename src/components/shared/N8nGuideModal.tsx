import { Check, Copy, ExternalLink, Workflow, X } from 'lucide-react';
import { useState } from 'react';

interface N8nGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenSettings: () => void;
}

const API_CONTRACT = `Base: https://mritunjay17.app.n8n.cloud/webhook/workforce

1. POST /brief
   Body: { title, problem_statement, budget_inr, selling_price_inr, launch_days, optional_survey_notes }
   Returns: { runId, status: "running" } (or HTTP 400 { error: "missing_fields", missing })

2. GET /status?runId=... (polled every 5s)
   Returns: { runId, status: "running" | "awaiting_approval" | "approved" | "not_found", result }

3. POST /approve
   Body: { runId, confirmed: true }
   Returns: { runId, status: "approved" }`;

export function N8nGuideModal({ isOpen, onClose, onOpenSettings }: N8nGuideModalProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (!isOpen) return null;

  const copySnippet = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Ignore clipboard error
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
      <div className="animate-fade-slide-up max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-7">
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
              <Workflow className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                Connected n8n Cloud Architecture
              </h2>
              <p className="text-xs text-slate-500">
                Pre-wired to your 3-endpoint n8n Workforce API at mritunjay17.app.n8n.cloud
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 space-y-5 text-sm text-slate-700">
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-xs leading-relaxed text-emerald-900">
            <strong>Ready Out of the Box:</strong> Your React app is already pre-configured for{' '}
            <code>https://mritunjay17.app.n8n.cloud/webhook/workforce</code> and maps{' '}
            <code>result.review</code>, <code>result.analysis.metrics_table</code>,{' '}
            <code>result.strategy</code>, and <code>result.research</code> straight into separated
            flashcards!
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-sm font-bold text-slate-900">
                Active Endpoint Contract
              </h3>
              <button
                type="button"
                onClick={() => copySnippet('contract', API_CONTRACT)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-[11px] font-semibold text-slate-600 hover:bg-slate-50"
              >
                {copiedId === 'contract' ? (
                  <Check className="h-3 w-3 text-emerald-600" />
                ) : (
                  <Copy className="h-3 w-3" />
                )}
                <span>{copiedId === 'contract' ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <pre className="overflow-x-auto rounded-2xl bg-slate-900 p-4 font-mono text-xs leading-relaxed text-indigo-100">
              {API_CONTRACT}
            </pre>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed">
              <p className="font-bold text-slate-900">Local Dev (CORS-Free)</p>
              <p className="mt-1 text-slate-600">
                When running <code>npm run dev</code>, Vite automatically proxies{' '}
                <code>/n8n/webhook/workforce/*</code> to{' '}
                <code>https://mritunjay17.app.n8n.cloud</code> so browser CORS never blocks you.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed">
              <p className="font-bold text-slate-900">Production Hosting</p>
              <p className="mt-1 text-slate-600">
                When deploying <code>dist/</code> to Vercel/Netlify, ensure your n8n Webhook
                Respond nodes allow your hosted domain in{' '}
                <code>Access-Control-Allow-Origin</code>.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenSettings();
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>Open Connection Settings</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
