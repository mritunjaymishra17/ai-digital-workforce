import {
  Activity,
  Calculator,
  Check,
  Loader2,
  Search,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  XCircle,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ConnectionMode, PollingTelemetry } from '../../types/workflow';

interface WorkforceProgressProps {
  title: string;
  mode: ConnectionMode;
  polling: PollingTelemetry | null;
  isExporting?: boolean;
  onCancel?: () => void;
}

const PROCESSING_STEPS = [
  {
    label: 'Market Researcher Agent',
    detail: 'Validating target customer segment, verified facts & assumptions...',
    icon: Search,
  },
  {
    label: 'Financial Analyst Agent',
    detail: 'Computing inventory cost, marketing pool, revenue & potential surplus...',
    icon: Calculator,
  },
  {
    label: 'Launch Strategist Agent',
    detail: 'Designing recommended pilot, pricing strategy & marketing channels...',
    icon: TrendingUp,
  },
  {
    label: 'Compliance & Quality Auditor',
    detail: 'Auditing flagged issues, regulatory gaps & revision notes...',
    icon: ShieldCheck,
  },
];

export function WorkforceProgress({
  title,
  mode,
  polling,
  isExporting = false,
  onCancel,
}: WorkforceProgressProps) {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    if (isExporting) return;
    const intervalMs = mode === 'live' ? 4000 : 450;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev < PROCESSING_STEPS.length - 1 ? prev + 1 : prev));
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [isExporting, mode]);

  const elapsedSec = polling ? Math.floor(polling.elapsedMs / 1000) : 0;

  return (
    <div className="animate-fade-slide-up mx-auto max-w-2xl">
      <div className="overflow-hidden rounded-3xl border border-indigo-100 bg-white p-8 shadow-xl shadow-indigo-500/5">
        <div className="flex flex-col items-center text-center">
          <div className="relative mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/30">
            <Sparkles className="h-8 w-8 animate-pulse" />
          </div>

          <span className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-indigo-700">
            {mode === 'live' ? 'Live n8n Cloud Execution' : 'Interactive Demo Simulation'}
          </span>

          <h2 className="mt-3 font-display text-2xl font-bold text-slate-900">
            {isExporting
              ? 'Confirming Approval & Building Flashcards...'
              : 'AI Digital Workforce is Analyzing Your Brief'}
          </h2>
          <p className="mt-1.5 max-w-md text-sm text-slate-500">
            {isExporting
              ? 'Sending human approval to n8n and generating your interactive flashcard strategy report.'
              : `Running multi-agent analysis for "${title || 'Business Assignment'}".`}
          </p>
        </div>

        {/* Live n8n Polling Telemetry Bar */}
        {polling && !isExporting && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-xs">
            <div className="flex items-center gap-2 font-medium text-emerald-900">
              <Activity className="h-4 w-4 animate-pulse text-emerald-600" />
              <span>
                Run ID: <code className="font-mono font-bold">{polling.runId}</code>
              </span>
            </div>
            <div className="flex items-center gap-3 font-mono text-[11px] text-emerald-800">
              <span>Status: {polling.lastStatus}</span>
              <span>•</span>
              <span>Poll #{polling.attempt}</span>
              <span>•</span>
              <span>{elapsedSec}s elapsed</span>
            </div>
          </div>
        )}

        {!isExporting ? (
          <div className="mt-6 space-y-3">
            {PROCESSING_STEPS.map((step, idx) => {
              const Icon = step.icon;
              const isDone = idx < activeStep;
              const isCurrent = idx === activeStep;

              return (
                <div
                  key={step.label}
                  className={`flex items-center gap-3.5 rounded-2xl border p-3.5 transition-all duration-300 ${
                    isCurrent
                      ? 'border-indigo-300 bg-indigo-50/60 shadow-xs'
                      : isDone
                        ? 'border-emerald-200 bg-emerald-50/40'
                        : 'border-slate-100 bg-slate-50/60 opacity-60'
                  }`}
                >
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                      isCurrent
                        ? 'bg-indigo-600 text-white'
                        : isDone
                          ? 'bg-emerald-500 text-white'
                          : 'bg-slate-200 text-slate-500'
                    }`}
                  >
                    {isDone ? (
                      <Check className="h-4 w-4 stroke-[2.5]" />
                    ) : isCurrent ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Icon className="h-4 w-4" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-slate-900">{step.label}</p>
                    <p className="text-xs text-slate-500">{step.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="mt-8 flex items-center justify-center gap-2.5 rounded-2xl border border-indigo-100 bg-indigo-50/60 px-4 py-4 text-xs font-semibold text-indigo-700">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Finalizing approval via POST /workforce/approve...</span>
          </div>
        )}

        {!isExporting && onCancel && (
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={onCancel}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
            >
              <XCircle className="h-3.5 w-3.5" />
              <span>Cancel &amp; Return to Brief</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
