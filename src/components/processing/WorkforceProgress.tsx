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
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-2xl shadow-slate-200/50">
        <div className="flex flex-col items-center text-center">
          <div className="relative mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-slate-900 text-white shadow-xl shadow-slate-900/20">
            <Sparkles className="h-10 w-10 animate-pulse text-indigo-400" />
            <div className="absolute -right-1 -top-1 h-5 w-5 rounded-full bg-emerald-500 ring-2 ring-white" />
          </div>

          <span className="rounded-full border border-slate-200 bg-slate-50 px-4 py-1 text-[10px] font-bold uppercase tracking-widest text-slate-500">
            {mode === 'live' ? 'Live Execution' : 'Demo Simulation'}
          </span>

          <h2 className="mt-4 font-display text-2xl font-extrabold text-slate-900 tracking-tight">
            {isExporting
              ? 'Finalizing Strategy Report...'
              : 'Workforce Analysis In Progress'}
          </h2>
          <p className="mt-2 max-w-sm text-sm text-slate-600 leading-relaxed">
            {isExporting
              ? 'Committing approval to workflow and building your interactive strategy dashboard.'
              : `Analyzing "${title || 'Business Assignment'}" across multi-agent streams.`}
          </p>
        </div>

        {/* Live n8n Polling Telemetry */}
        {polling && !isExporting && (
          <div className="mt-8 grid grid-cols-1 gap-2 rounded-2xl bg-indigo-50/50 p-4 border border-indigo-100">
            <div className="flex items-center justify-between text-xs">
               <span className="font-semibold text-indigo-900 flex items-center gap-2">
                 <Activity className="h-3.5 w-3.5 animate-pulse text-indigo-600" />
                 Running Stream: {polling.runId}
               </span>
               <span className="font-mono font-bold text-indigo-700">{elapsedSec}s</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-indigo-200/50">
               <div className="h-full bg-indigo-600 animate-pulse rounded-full" style={{ width: `${Math.min((activeStep + 1) * 25, 100)}%` }} />
            </div>
          </div>
        )}

        {!isExporting ? (
          <div className="mt-8 space-y-3">
            {PROCESSING_STEPS.map((step, idx) => {
              const Icon = step.icon;
              const isDone = idx < activeStep;
              const isCurrent = idx === activeStep;

              return (
                <div
                  key={step.label}
                  className={`flex items-center gap-4 rounded-2xl border p-4 transition-all duration-500 ${
                    isCurrent
                      ? 'border-indigo-200 bg-white shadow-md shadow-indigo-100'
                      : isDone
                        ? 'border-emerald-100 bg-emerald-50/30'
                        : 'border-slate-100 bg-slate-50/30 opacity-70'
                  }`}
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                      isCurrent
                        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20'
                        : isDone
                          ? 'bg-emerald-500 text-white'
                          : 'bg-slate-200 text-slate-500'
                    }`}
                  >
                    {isDone ? (
                      <Check className="h-5 w-5 stroke-[3]" />
                    ) : isCurrent ? (
                      <Loader2 className="h-5 w-5 animate-spin" />
                    ) : (
                      <Icon className="h-5 w-5" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className={`text-sm font-bold ${isCurrent ? 'text-indigo-900' : 'text-slate-900'}`}>{step.label}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{step.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="mt-8 flex items-center justify-center gap-3 rounded-2xl border border-indigo-100 bg-indigo-50/50 px-6 py-5 text-sm font-semibold text-indigo-800">
            <Loader2 className="h-5 w-5 animate-spin" />
            <span>Committing final strategy data...</span>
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
