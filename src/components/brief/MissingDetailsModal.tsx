import { AlertCircle, ArrowRight, CalendarDays, IndianRupee, Tag } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import type { ClientBrief, MissingDetailsPrompt } from '../../types/workflow';

interface MissingDetailsModalProps {
  brief: ClientBrief;
  prompt: MissingDetailsPrompt;
  onSubmit: (completedBrief: ClientBrief) => void;
  onBack: () => void;
}

export function MissingDetailsModal({
  brief,
  prompt,
  onSubmit,
  onBack,
}: MissingDetailsModalProps) {
  const [budget, setBudget] = useState<string>(brief.budgetInr ? String(brief.budgetInr) : '');
  const [price, setPrice] = useState<string>(
    brief.sellingPriceInr ? String(brief.sellingPriceInr) : ''
  );
  const [days, setDays] = useState<string>(
    brief.launchPeriodDays ? String(brief.launchPeriodDays) : ''
  );
  const [formError, setFormError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const b = Number(budget);
    const p = Number(price);
    const d = Number(days);

    if (!Number.isFinite(b) || b <= 0) {
      setFormError('Please provide a valid Budget (INR) greater than 0.');
      return;
    }
    if (!Number.isFinite(p) || p <= 0) {
      setFormError('Please provide a valid Selling Price (INR) greater than 0.');
      return;
    }
    if (!Number.isFinite(d) || d <= 0) {
      setFormError('Please provide a valid Launch Period (days) greater than 0.');
      return;
    }

    setFormError(null);
    onSubmit({
      ...brief,
      budgetInr: b,
      sellingPriceInr: p,
      launchPeriodDays: d,
    });
  };

  return (
    <div className="animate-fade-slide-up mx-auto max-w-2xl">
      <div className="rounded-3xl border border-amber-200 bg-white p-6 shadow-lg shadow-amber-500/5 sm:p-8">
        <div className="flex items-start gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
            <AlertCircle className="h-6 w-6" />
          </div>
          <div>
            <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-amber-800">
              AI Guardrail • Missing Inputs Requested
            </span>
            <h2 className="mt-1.5 font-display text-xl font-bold text-slate-900">
              Complete Required Commercial Numbers
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">{prompt.message}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Budget (INR) <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <IndianRupee className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  type="number"
                  min={1}
                  required
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  placeholder="50000"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-8 pr-3 font-mono text-sm focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/10"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Selling Price (INR) <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Tag className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  type="number"
                  min={1}
                  required
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="499"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-8 pr-3 font-mono text-sm focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/10"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Launch Period (days) <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <CalendarDays className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  type="number"
                  min={1}
                  required
                  value={days}
                  onChange={(e) => setDays(e.target.value)}
                  placeholder="30"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-8 pr-3 font-mono text-sm focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/10"
                />
              </div>
            </div>
          </div>

          {formError && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
              {formError}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={onBack}
              className="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
            >
              Back to Brief
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-indigo-500/20 hover:opacity-95"
            >
              <span>Continue Analysis</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
