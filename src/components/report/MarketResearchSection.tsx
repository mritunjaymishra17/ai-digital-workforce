import { Award, Building2, HelpCircle, Users } from 'lucide-react';

interface MarketResearchSectionProps {
  competitors: string[];
  customerNeeds: string[];
  successCriteria: string[];
  missingInformation: string[];
}

export function MarketResearchSection({
  competitors,
  customerNeeds,
  successCriteria,
  missingInformation,
}: MarketResearchSectionProps) {
  if (
    competitors.length === 0 &&
    customerNeeds.length === 0 &&
    successCriteria.length === 0 &&
    missingInformation.length === 0
  ) {
    return null;
  }

  return (
    <section className="space-y-4">
      <div>
        <h2 className="font-display text-lg font-bold text-slate-900">
          Market Intelligence &amp; Success Benchmarks
        </h2>
        <p className="text-xs text-slate-500">
          Structured competitor landscape, buyer drivers, KPI exit targets, and due diligence items
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {/* Competitors & Customer Needs */}
        {(competitors.length > 0 || customerNeeds.length > 0) && (
          <div className="space-y-4 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm">
            {competitors.length > 0 && (
              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-violet-700">
                  <Building2 className="h-4 w-4" />
                  <span>Competitor Landscape ({competitors.length})</span>
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {competitors.map((comp) => (
                    <span
                      key={comp}
                      className="rounded-xl border border-violet-200 bg-violet-50/70 px-3 py-1.5 text-xs font-semibold text-violet-900"
                    >
                      {comp}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {customerNeeds.length > 0 && (
              <div className={competitors.length > 0 ? 'border-t border-slate-100 pt-4' : ''}>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-700">
                  <Users className="h-4 w-4" />
                  <span>Target Customer Needs ({customerNeeds.length})</span>
                </div>
                <ul className="mt-2.5 space-y-2">
                  {customerNeeds.map((need, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 rounded-2xl border border-sky-100 bg-sky-50/40 px-3.5 py-2 text-xs font-medium text-slate-700"
                    >
                      <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
                      <span>{need}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Success Criteria & Missing Info */}
        {(successCriteria.length > 0 || missingInformation.length > 0) && (
          <div className="space-y-4 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm">
            {successCriteria.length > 0 && (
              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700">
                  <Award className="h-4 w-4" />
                  <span>Launch Success Criteria ({successCriteria.length})</span>
                </div>
                <ul className="mt-2.5 space-y-2">
                  {successCriteria.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 rounded-2xl border border-emerald-100 bg-emerald-50/50 px-3.5 py-2.5 text-xs font-semibold text-emerald-900"
                    >
                      <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-600 font-mono text-[10px] text-white">
                        {idx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {missingInformation.length > 0 && (
              <div className={successCriteria.length > 0 ? 'border-t border-slate-100 pt-4' : ''}>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-700">
                  <HelpCircle className="h-4 w-4" />
                  <span>Due Diligence / Open Questions ({missingInformation.length})</span>
                </div>
                <ul className="mt-2.5 space-y-1.5">
                  {missingInformation.map((info, idx) => (
                    <li
                      key={idx}
                      className="rounded-xl border border-amber-100 bg-amber-50/40 px-3 py-2 text-xs text-slate-700"
                    >
                      {info}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
