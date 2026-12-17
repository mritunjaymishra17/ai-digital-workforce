import { AlertOctagon, ShieldCheck } from 'lucide-react';
import type { RiskMitigation } from '../../types/workflow';

interface RiskMitigationSectionProps {
  risks: RiskMitigation[];
}

export function RiskMitigationSection({ risks }: RiskMitigationSectionProps) {
  if (risks.length === 0) return null;

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="font-display text-lg font-bold text-slate-900">
            Risk Matrix & Mitigation Playbooks
          </h2>
          <p className="text-xs text-slate-500">
            Every operational threat paired directly with an actionable AI-recommended mitigation
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {risks.map((item, idx) => (
          <article
            key={item.id}
            className="flex flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm transition-shadow hover:shadow-md"
          >
            {/* Top: Risk Alert */}
            <div className="border-b border-rose-100 bg-gradient-to-br from-rose-50/80 to-white p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase text-rose-700">
                  <AlertOctagon className="h-3.5 w-3.5" />
                  <span>Risk #{idx + 1}</span>
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                    item.impact === 'High'
                      ? 'bg-rose-100 text-rose-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {item.impact} Impact
                </span>
              </div>
              <p className="mt-2.5 text-sm font-semibold leading-snug text-slate-900">
                {item.risk}
              </p>
            </div>

            {/* Bottom: Mitigation */}
            <div className="flex flex-1 flex-col justify-between bg-gradient-to-br from-emerald-50/40 to-white p-5">
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase text-emerald-700">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>Mitigation Plan</span>
                </span>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.mitigation}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
