import { Check, Cpu, FileSpreadsheet, ShieldAlert, Sparkles } from 'lucide-react';
import type { WorkflowStage } from '../../types/workflow';

interface PipelineStepperProps {
  currentStage: WorkflowStage;
  hasReview: boolean;
  hasReport: boolean;
  onNavigate: (stage: WorkflowStage) => void;
}

const STEPS = [
  {
    id: 'brief' as const,
    num: '01',
    label: 'Client Brief',
    sublabel: 'Assignment & constraints',
    icon: Sparkles,
  },
  {
    id: 'processing' as const,
    num: '02',
    label: 'AI Workforce',
    sublabel: 'Research, model & audit',
    icon: Cpu,
  },
  {
    id: 'review' as const,
    num: '03',
    label: 'Quality Review',
    sublabel: 'Human approval gate',
    icon: ShieldAlert,
  },
  {
    id: 'report' as const,
    num: '04',
    label: 'Final Report',
    sublabel: 'Interactive flashcards',
    icon: FileSpreadsheet,
  },
];

function getStepIndex(stage: WorkflowStage): number {
  switch (stage) {
    case 'brief':
    case 'needs_info':
      return 0;
    case 'processing':
      return 1;
    case 'review':
    case 'exporting':
      return 2;
    case 'report':
      return 3;
  }
}

export function PipelineStepper({
  currentStage,
  hasReview,
  hasReport,
  onNavigate,
}: PipelineStepperProps) {
  const activeIdx = getStepIndex(currentStage);

  return (
    <nav aria-label="Workflow stages" className="no-print mb-8">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {STEPS.map((step, index) => {
          const Icon = step.icon;
          const isActive = index === activeIdx;
          const isCompleted = index < activeIdx || (step.id === 'report' && currentStage === 'report');
          const isClickable =
            step.id === 'brief' ||
            (step.id === 'review' && hasReview) ||
            (step.id === 'report' && hasReport);

          return (
            <button
              key={step.id}
              type="button"
              aria-current={isActive ? 'step' : undefined}
              disabled={!isClickable}
              onClick={() => isClickable && onNavigate(step.id)}
              className={`group relative flex items-center gap-3 rounded-2xl border p-3.5 text-left transition-all duration-200 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 ${
                isActive
                  ? 'border-indigo-500/60 bg-indigo-50 shadow-md shadow-indigo-500/10 ring-2 ring-indigo-500/15 text-slate-900'
                  : isCompleted
                    ? 'border-emerald-200/90 bg-white/90 hover:border-emerald-300 text-slate-800'
                    : 'border-slate-200/80 bg-white/60 opacity-75 text-slate-600'
              } ${isClickable ? 'cursor-pointer' : 'cursor-default'}`}
            >
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                  isActive
                    ? 'bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-sm'
                    : isCompleted
                      ? 'bg-emerald-100 text-emerald-700'
                      : 'bg-slate-100 text-slate-500'
                }`}
              >
                {isCompleted && !isActive ? (
                  <Check className="h-4 w-4 stroke-[2.5]" />
                ) : (
                  <Icon className={`h-4 w-4 ${isActive && step.id === 'processing' ? 'animate-spin' : ''}`} />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    {step.num}
                  </span>
                  <span
                    className={`truncate text-sm font-semibold ${
                      isActive ? 'text-slate-900' : isCompleted ? 'text-slate-800' : 'text-slate-600'
                    }`}
                  >
                    {step.label}
                  </span>
                </div>
                <p className="truncate text-xs text-slate-500">{step.sublabel}</p>
              </div>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
