import { Calculator, IndianRupee, PieChart, RotateCw, TrendingUp, Wallet } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { BudgetMetric } from '../../types/workflow';
import { formatINR, isCurrencyMetric } from '../../utils/formatters';

interface BudgetMetricsSectionProps {
  metrics: BudgetMetric[];
  totalBudget: number | null;
}

export function BudgetMetricsSection({ metrics, totalBudget }: BudgetMetricsSectionProps) {
  const [flippedMap, setFlippedMap] = useState<Record<number, boolean>>({});

  const toggleCard = (idx: number) => {
    setFlippedMap((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const breakdown = useMemo(() => {
    const findMetric = (keyword: string) =>
      metrics.find((m) => m.metric.toLowerCase().includes(keyword))?.numericResult ?? 0;

    const inventory = findMetric('inventory');
    const marketing = findMetric('marketing');
    const branding = findMetric('branding') || findMetric('logistics');
    const revenue = findMetric('revenue');
    const surplus = findMetric('surplus');
    const budget = totalBudget || inventory + marketing + branding || 1;

    return {
      inventory,
      marketing,
      branding,
      revenue,
      surplus,
      budget,
      invPct: Math.min(100, Math.round((inventory / budget) * 100)),
      mktPct: Math.min(100, Math.round((marketing / budget) * 100)),
      brandPct: Math.min(100, Math.round((branding / budget) * 100)),
    };
  }, [metrics, totalBudget]);

  if (metrics.length === 0) return null;

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
            <IndianRupee className="h-4 w-4" />
          </div>
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              Budget & Unit Economics Flashcards
            </h2>
            <p className="text-xs text-slate-500">
              Click any metric card to flip and inspect the exact AI calculation formula
            </p>
          </div>
        </div>
      </div>

      {/* Visual Allocation Bar */}
      {(breakdown.inventory > 0 || breakdown.marketing > 0 || breakdown.branding > 0) && (
        <div className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-sm">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
              <PieChart className="h-4 w-4 text-indigo-600" />
              <span>Capital Allocation Split ({formatINR(breakdown.budget)})</span>
            </div>
            {breakdown.revenue > 0 && (
              <div className="flex items-center gap-3 text-xs">
                <span className="font-medium text-slate-500">
                  Projected Revenue:{' '}
                  <strong className="font-mono text-emerald-700">
                    {formatINR(breakdown.revenue)}
                  </strong>
                </span>
                {breakdown.surplus !== 0 && (
                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-700">
                    +{formatINR(breakdown.surplus)} Surplus
                  </span>
                )}
              </div>
            )}
          </div>

          <div className="flex h-3.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              style={{ width: `${breakdown.invPct}%` }}
              className="bg-indigo-600 transition-all duration-500"
              title={`Inventory: ${breakdown.invPct}%`}
            />
            <div
              style={{ width: `${breakdown.mktPct}%` }}
              className="bg-violet-500 transition-all duration-500"
              title={`Marketing: ${breakdown.mktPct}%`}
            />
            <div
              style={{ width: `${breakdown.brandPct}%` }}
              className="bg-sky-400 transition-all duration-500"
              title={`Branding & Logistics: ${breakdown.brandPct}%`}
            />
          </div>

          <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-indigo-600" />
              Inventory ({breakdown.invPct}%)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-violet-500" />
              Marketing ({breakdown.mktPct}%)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-sky-400" />
              Branding & Logistics ({breakdown.brandPct}%)
            </span>
          </div>
        </div>
      )}

      {/* Flippable Metric Flashcards Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {metrics.map((metric, idx) => {
          const isFlipped = Boolean(flippedMap[idx]);
          const lower = metric.metric.toLowerCase();
          const isPositive = lower.includes('revenue') || lower.includes('surplus');
          const isNeutral = lower.includes('remaining');
          const displayVal = isCurrencyMetric(metric)
            ? formatINR(metric.result)
            : metric.result;

          return (
            <button
              key={`${metric.metric}-${idx}`}
              type="button"
              onClick={() => toggleCard(idx)}
              className="perspective-1200 group h-40 w-full cursor-pointer text-left focus:outline-none"
            >
              <div
                className={`preserve-3d relative h-full w-full transition-transform duration-500 ${
                  isFlipped ? 'rotate-y-180' : ''
                }`}
              >
                {/* Front Face */}
                <div
                  className={`backface-hidden absolute inset-0 flex flex-col justify-between rounded-3xl border p-5 shadow-sm transition-shadow group-hover:shadow-md ${
                    isPositive
                      ? 'border-emerald-200 bg-gradient-to-br from-emerald-50/70 via-white to-teal-50/40'
                      : isNeutral
                        ? 'border-amber-200 bg-gradient-to-br from-amber-50/60 via-white to-white'
                        : 'border-slate-200/90 bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        isPositive
                          ? 'bg-emerald-100 text-emerald-800'
                          : isNeutral
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-indigo-50 text-indigo-700'
                      }`}
                    >
                      {isPositive ? (
                        <TrendingUp className="h-3 w-3" />
                      ) : (
                        <Wallet className="h-3 w-3" />
                      )}
                      <span>{metric.metric}</span>
                    </span>
                    <RotateCw className="h-3.5 w-3.5 text-slate-400 transition-transform group-hover:rotate-45" />
                  </div>

                  <div>
                    <p
                      className={`font-mono text-2xl font-extrabold tracking-tight ${
                        isPositive ? 'text-emerald-700' : 'text-slate-900'
                      }`}
                    >
                      {displayVal}
                    </p>
                    <p className="mt-1 text-[11px] font-medium text-slate-400">
                      Click flashcard to view formula
                    </p>
                  </div>
                </div>

                {/* Back Face (Formula) */}
                <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-3xl border border-indigo-200 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-5 text-white shadow-md">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-indigo-300">
                      <Calculator className="h-3.5 w-3.5" />
                      <span>Formula • {metric.metric}</span>
                    </span>
                    <RotateCw className="h-3.5 w-3.5 text-indigo-300" />
                  </div>

                  <p className="text-sm font-medium leading-relaxed text-slate-100">
                    {metric.calculation || 'Directly calculated from brief inputs.'}
                  </p>

                  <p className="font-mono text-xs font-semibold text-emerald-300">
                    Result: {displayVal}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
