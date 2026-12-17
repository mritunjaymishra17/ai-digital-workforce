import {
  ArrowRight,
  Bot,
  Calculator,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Eraser,
  IndianRupee,
  Layers,
  ShieldCheck,
  Sparkles,
  Tag,
  TrendingUp,
  Wand2,
  Zap,
} from 'lucide-react';
import { useMemo, useState, type FormEvent } from 'react';
import { SAMPLE_CLIENT_BRIEF, SAMPLE_PRESETS } from '../../services/mockEngine';
import type { ClientBrief, ConnectionMode } from '../../types/workflow';
import { formatINR } from '../../utils/formatters';

interface ClientBriefFormProps {
  brief: ClientBrief;
  mode: ConnectionMode;
  onChange: (brief: ClientBrief) => void;
  onSubmit: (brief: ClientBrief, overrideMode?: ConnectionMode) => void;
  onLoadRunById: (runId: string) => void;
  onLoadSample: (presetId?: string) => void;
  onClear: () => void;
}

const WORKFORCE_AGENTS = [
  {
    name: 'Market Researcher',
    role: 'Verified facts, audience segment & assumptions',
    icon: Layers,
    color: 'text-sky-600 bg-sky-50 border-sky-200',
  },
  {
    name: 'Financial Analyst',
    role: 'Metrics table, unit costs & revenue surplus',
    icon: Calculator,
    color: 'text-indigo-600 bg-indigo-50 border-indigo-200',
  },
  {
    name: 'Launch Strategist',
    role: 'Recommended pilot, pricing & marketing channels',
    icon: TrendingUp,
    color: 'text-violet-600 bg-violet-50 border-violet-200',
  },
  {
    name: 'Compliance Auditor',
    role: 'Flags regulatory risks & revision notes',
    icon: ShieldCheck,
    color: 'text-amber-600 bg-amber-50 border-amber-200',
  },
];

export function ClientBriefForm({
  brief,
  mode,
  onChange,
  onSubmit,
  onLoadRunById,
  onLoadSample,
  onClear,
}: ClientBriefFormProps) {
  const [validationError, setValidationError] = useState<string | null>(null);
  const [resumeRunId, setResumeRunId] = useState('');

  const previewEconomics = useMemo(() => {
    const budget = brief.budgetInr ?? 0;
    const price = brief.sellingPriceInr ?? 0;
    const days = brief.launchPeriodDays ?? 0;
    const marketingPool = budget > 0 ? Math.round(budget * 0.3) : null;
    const impliedBreakEvenUnits = budget > 0 && price > 0 ? Math.ceil(budget / price) : null;
    const dailyTargetUnits =
      impliedBreakEvenUnits && days > 0 ? (impliedBreakEvenUnits / days).toFixed(1) : null;

    return { marketingPool, impliedBreakEvenUnits, dailyTargetUnits };
  }, [brief.budgetInr, brief.launchPeriodDays, brief.sellingPriceInr]);

  const handleNumberChange = (
    field: 'budgetInr' | 'sellingPriceInr' | 'launchPeriodDays',
    raw: string
  ) => {
    if (raw.trim() === '') {
      onChange({ ...brief, [field]: null });
      return;
    }
    const parsed = Number(raw);
    if (!Number.isNaN(parsed) && parsed >= 0) {
      onChange({ ...brief, [field]: parsed });
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!brief.title.trim()) {
      setValidationError('Please enter a project Title before generating the report.');
      return;
    }
    if (!brief.problemStatement.trim()) {
      setValidationError('Please describe your Problem Statement so the AI team has context.');
      return;
    }
    if (!brief.budgetInr || brief.budgetInr <= 0) {
      setValidationError('Please provide Budget (INR) greater than 0.');
      return;
    }
    if (!brief.sellingPriceInr || brief.sellingPriceInr <= 0) {
      setValidationError('Please provide Selling Price (INR) greater than 0.');
      return;
    }
    if (!brief.launchPeriodDays || brief.launchPeriodDays <= 0) {
      setValidationError('Please provide Launch Period (days) greater than 0.');
      return;
    }
    setValidationError(null);
    onSubmit(brief);
  };

  return (
    <div className="animate-fade-slide-up grid gap-6 lg:grid-cols-12">
      {/* Left Column: Separated Clean Form Cards */}
      <form onSubmit={handleSubmit} className="space-y-5 lg:col-span-7">
        {/* Hero Intro Banner */}
        <div className="rounded-3xl border border-indigo-100 bg-gradient-to-br from-white via-indigo-50/40 to-violet-50/50 p-6 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100/80 px-2.5 py-1 text-[11px] font-semibold text-indigo-700">
                <Bot className="h-3.5 w-3.5" />
                <span>Stage 1 • Client Brief Intake</span>
              </div>
              <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900">
                Launch Your AI Digital Workforce
              </h1>
              <p className="max-w-xl text-sm leading-relaxed text-slate-600">
                Describe your business assignment. Our AI team will research, analyze, plan and
                audit it—then hand off to human quality approval before rendering your flashcard
                strategy report.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onLoadSample()}
                className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-white px-3 py-2 text-xs font-semibold text-indigo-700 shadow-xs transition-all hover:bg-indigo-50"
              >
                <Wand2 className="h-3.5 w-3.5" />
                <span>Fill Sample</span>
              </button>
              <button
                type="button"
                onClick={onClear}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-50"
              >
                <Eraser className="h-3.5 w-3.5" />
                <span>Clear</span>
              </button>
            </div>
          </div>

          {/* Curated Sample Data Presets */}
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-indigo-100/80 pt-3.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Sample Datasets:
            </span>
            {SAMPLE_PRESETS.map((preset) => {
              const isSelected = brief.title === preset.brief.title;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => onLoadSample(preset.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-all ${
                    isSelected
                      ? 'border-indigo-600 bg-indigo-600 text-white shadow-xs'
                      : 'border-indigo-200/80 bg-white/90 text-slate-700 hover:border-indigo-300 hover:bg-indigo-50'
                  }`}
                >
                  <span>{preset.label}</span>
                  <span
                    className={`font-mono text-[10px] ${
                      isSelected ? 'text-indigo-100' : 'text-slate-400'
                    }`}
                  >
                    {preset.tag}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Section Card 1: Core Assignment */}
        <section className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
              <ClipboardList className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-display text-sm font-bold text-slate-900">
                1. Assignment Overview
              </h2>
              <p className="text-xs text-slate-500">Required mission scope and problem context</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label htmlFor="brief-title" className="mb-1.5 block text-xs font-semibold text-slate-700">
                Title <span className="text-rose-500">*</span>
              </label>
              <input
                id="brief-title"
                type="text"
                required
                value={brief.title}
                onChange={(e) => onChange({ ...brief, title: e.target.value })}
                placeholder="e.g., KalaBrew — Ready-to-Drink Artisanal Cold Brew (4-Pack)"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 transition-all placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/10"
              />
            </div>

            <div>
              <label
                htmlFor="brief-problem"
                className="mb-1.5 block text-xs font-semibold text-slate-700"
              >
                Problem Statement <span className="text-rose-500">*</span>
              </label>
              <textarea
                id="brief-problem"
                required
                rows={4}
                value={brief.problemStatement}
                onChange={(e) => onChange({ ...brief, problemStatement: e.target.value })}
                placeholder="Describe your product, target customers, core challenge, and launch goal..."
                className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm leading-relaxed text-slate-900 transition-all placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/10"
              />
            </div>
          </div>
        </section>

        {/* Section Card 2: Unit Economics & Timeline */}
        <section className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
              <IndianRupee className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-display text-sm font-bold text-slate-900">
                2. Financial & Timeline Constraints
              </h2>
              <p className="text-xs text-slate-500">
                Required by n8n AI analysts — never invented
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="brief-budget" className="mb-1.5 block text-xs font-semibold text-slate-700">
                Budget (INR) <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400">
                  ₹
                </span>
                <input
                  id="brief-budget"
                  type="number"
                  required
                  min={1}
                  value={brief.budgetInr ?? ''}
                  onChange={(e) => handleNumberChange('budgetInr', e.target.value)}
                  placeholder="80000"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 pl-7 pr-3 font-mono text-sm text-slate-900 transition-all placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/10"
                />
              </div>
            </div>

            <div>
              <label htmlFor="brief-price" className="mb-1.5 block text-xs font-semibold text-slate-700">
                Selling Price (INR) <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Tag className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  id="brief-price"
                  type="number"
                  required
                  min={1}
                  value={brief.sellingPriceInr ?? ''}
                  onChange={(e) => handleNumberChange('sellingPriceInr', e.target.value)}
                  placeholder="349"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 pl-8 pr-3 font-mono text-sm text-slate-900 transition-all placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/10"
                />
              </div>
            </div>

            <div>
              <label htmlFor="brief-days" className="mb-1.5 block text-xs font-semibold text-slate-700">
                Launch Period (days) <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <CalendarDays className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  id="brief-days"
                  type="number"
                  required
                  min={1}
                  value={brief.launchPeriodDays ?? ''}
                  onChange={(e) => handleNumberChange('launchPeriodDays', e.target.value)}
                  placeholder="45"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 pl-8 pr-3 font-mono text-sm text-slate-900 transition-all placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/10"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Section Card 3: Survey Notes */}
        <section className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm">
          <div className="mb-3 flex items-center justify-between">
            <label htmlFor="brief-notes" className="font-display text-sm font-bold text-slate-900">
              3. Survey Notes <span className="font-sans text-xs font-medium text-slate-400">(optional)</span>
            </label>
            <span className="text-[11px] text-slate-400">Customer insights, pricing feedback</span>
          </div>
          <textarea
            id="brief-notes"
            rows={3}
            value={brief.surveyNotes}
            onChange={(e) => onChange({ ...brief, surveyNotes: e.target.value })}
            placeholder="Optional field notes, target customer feedback, supplier quotes, or channel ideas..."
            className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm leading-relaxed text-slate-900 transition-all placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/10"
          />
        </section>

        {validationError && (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
            {validationError}
          </div>
        )}

        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="submit"
            className="group flex flex-1 items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-indigo-500/25 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-500/30 active:translate-y-0"
          >
            <Sparkles className="h-4 w-4" />
            <span>
              {mode === 'live'
                ? 'Generate Report via Live n8n'
                : 'Generate Report (Interactive Demo)'}
            </span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>

          {mode === 'live' && (
            <button
              type="button"
              onClick={() => {
                const isComplete =
                  brief.title.trim() &&
                  brief.problemStatement.trim() &&
                  brief.budgetInr &&
                  brief.sellingPriceInr &&
                  brief.launchPeriodDays;
                const demoBrief = isComplete ? brief : SAMPLE_CLIENT_BRIEF;
                onSubmit(demoBrief, 'demo');
              }}
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-violet-200 bg-violet-50/70 px-4 py-4 text-xs font-bold text-violet-800 transition-colors hover:bg-violet-100"
              title="Preview the flashcard UI instantly without spending live AI tokens"
            >
              <Zap className="h-4 w-4" />
              <span>Preview Demo</span>
            </button>
          )}
        </div>
      </form>

      {/* Right Column: AI Workforce Blueprint & Live Economics Preview */}
      <aside className="space-y-5 lg:col-span-5">
        {/* Live Unit Snapshot Card */}
        <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-sm font-bold text-slate-900">
              Live Brief Snapshot
            </h3>
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-slate-600">
              PRE-FLIGHT
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-3.5">
              <p className="text-[11px] font-medium text-slate-500">Capital Budget</p>
              <p className="mt-1 font-mono text-lg font-bold text-slate-900">
                {formatINR(brief.budgetInr)}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-3.5">
              <p className="text-[11px] font-medium text-slate-500">Unit Selling Price</p>
              <p className="mt-1 font-mono text-lg font-bold text-slate-900">
                {formatINR(brief.sellingPriceInr)}
              </p>
            </div>
            <div className="rounded-2xl border border-indigo-100 bg-indigo-50/60 p-3.5">
              <p className="text-[11px] font-medium text-indigo-700">Est. 30% Marketing Pool</p>
              <p className="mt-1 font-mono text-base font-bold text-indigo-900">
                {previewEconomics.marketingPool !== null
                  ? formatINR(previewEconomics.marketingPool)
                  : '—'}
              </p>
            </div>
            <div className="rounded-2xl border border-emerald-100 bg-emerald-50/60 p-3.5">
              <p className="text-[11px] font-medium text-emerald-700">Break-Even Units</p>
              <p className="mt-1 font-mono text-base font-bold text-emerald-900">
                {previewEconomics.impliedBreakEvenUnits !== null
                  ? `${previewEconomics.impliedBreakEvenUnits} units`
                  : '—'}
              </p>
              {previewEconomics.dailyTargetUnits && (
                <p className="mt-0.5 text-[10px] text-emerald-700/80">
                  ~{previewEconomics.dailyTargetUnits} units / day
                </p>
              )}
            </div>
          </div>
        </div>

        {/* AI Workforce Squad Card */}
        <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm">
          <h3 className="font-display text-sm font-bold text-slate-900">
            Digital Workforce Pipeline
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Submits to <code className="font-mono text-[11px] text-indigo-700">/workforce/brief</code> and polls{' '}
            <code className="font-mono text-[11px] text-indigo-700">/workforce/status</code> every 5s.
          </p>

          <div className="mt-4 space-y-2.5">
            {WORKFORCE_AGENTS.map((agent, index) => {
              const Icon = agent.icon;
              return (
                <div
                  key={agent.name}
                  className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-slate-50/60 p-3 transition-colors hover:bg-slate-50"
                >
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${agent.color}`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-bold text-slate-900">{agent.name}</p>
                      <span className="font-mono text-[10px] font-medium text-slate-400">
                        AGENT 0{index + 1}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-500">{agent.role}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-4 flex items-center gap-2 rounded-2xl border border-emerald-200/80 bg-emerald-50/70 px-3.5 py-2.5 text-xs font-medium text-emerald-800">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
            <span>Human-in-the-loop audit gate ensures zero unverified financial claims.</span>
          </div>
        </div>

        {/* Resume Existing Live Run by ID */}
        <div className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-sm font-bold text-slate-900">
              Load Existing n8n Run
            </h3>
            <span className="rounded-full bg-indigo-50 px-2 py-0.5 font-mono text-[10px] font-bold text-indigo-700">
              /status
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Already have a <code>runId</code> in <code>workforce_runs</code>? Load it directly
            to inspect review flashcards or approve.
          </p>
          <div className="mt-3 flex gap-2">
            <input
              type="text"
              value={resumeRunId}
              onChange={(e) => setResumeRunId(e.target.value)}
              placeholder="run_1797523453726_44986"
              className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs text-slate-800 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none"
            />
            <button
              type="button"
              onClick={() => resumeRunId.trim() && onLoadRunById(resumeRunId)}
              disabled={!resumeRunId.trim()}
              className="shrink-0 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              Fetch Run
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
