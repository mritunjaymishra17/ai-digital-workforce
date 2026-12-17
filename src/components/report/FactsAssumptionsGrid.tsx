import { CheckCircle2, Compass } from 'lucide-react';

interface FactsAssumptionsGridProps {
  facts: string[];
  assumptions: string[];
}

export function FactsAssumptionsGrid({ facts, assumptions }: FactsAssumptionsGridProps) {
  if (facts.length === 0 && assumptions.length === 0) return null;

  return (
    <section className="grid gap-5 lg:grid-cols-2">
      {/* Verified Facts Card */}
      <div className="rounded-3xl border border-emerald-200/80 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-slate-900">
                Verified Facts ({facts.length})
              </h3>
              <p className="text-xs text-slate-500">Directly grounded from your client brief</p>
            </div>
          </div>
          <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-700">
            GROUND TRUTH
          </span>
        </div>

        <ul className="space-y-2.5">
          {facts.map((fact, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 rounded-2xl border border-emerald-100 bg-emerald-50/35 px-3.5 py-2.5 text-sm text-slate-700"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              <span>{fact}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Working Assumptions Card */}
      <div className="rounded-3xl border border-amber-200/80 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
              <Compass className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-slate-900">
                Working Assumptions ({assumptions.length})
              </h3>
              <p className="text-xs text-slate-500">Hypotheses to validate during execution</p>
            </div>
          </div>
          <span className="rounded-full bg-amber-50 px-2.5 py-0.5 font-mono text-[10px] font-bold text-amber-700">
            VALIDATE
          </span>
        </div>

        <ul className="space-y-2.5">
          {assumptions.map((assumption, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 rounded-2xl border border-amber-100 bg-amber-50/35 px-3.5 py-2.5 text-sm text-slate-700"
            >
              <Compass className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              <span>{assumption}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
