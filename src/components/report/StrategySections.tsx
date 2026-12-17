import { Megaphone, Rocket, Share2, Tag } from 'lucide-react';
import { extractPricingHighlights } from '../../utils/formatters';

interface StrategySectionsProps {
  pilot: string;
  pricing: string;
  channels: string[];
  launchPeriodDays: number | null;
}

export function StrategySections({
  pilot,
  pricing,
  channels,
  launchPeriodDays,
}: StrategySectionsProps) {
  const pricingHighlights = extractPricingHighlights(pricing);

  return (
    <section className="space-y-4">
      <div>
        <h2 className="font-display text-lg font-bold text-slate-900">
          Go-To-Market Blueprint (Separated Strategy Cards)
        </h2>
        <p className="text-xs text-slate-500">
          Pilot execution, pricing incentives, and acquisition channels isolated for fast execution
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {/* 1. Pilot Card */}
        <article className="flex flex-col justify-between rounded-3xl border border-violet-200/80 bg-gradient-to-br from-violet-50/60 via-white to-white p-6 shadow-sm">
          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                <Rocket className="h-5 w-5" />
              </div>
              {launchPeriodDays && (
                <span className="rounded-full bg-violet-100 px-2.5 py-1 font-mono text-[11px] font-bold text-violet-800">
                  {launchPeriodDays}-DAY SPRINT
                </span>
              )}
            </div>
            <h3 className="mt-4 font-display text-base font-bold text-slate-900">
              Pilot Launch Blueprint
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
              {pilot || 'No pilot details returned.'}
            </p>
          </div>
          <div className="mt-5 border-t border-violet-100 pt-3 text-[11px] font-semibold text-violet-700">
            Execution Focus • Demand Validation
          </div>
        </article>

        {/* 2. Pricing Card */}
        <article className="flex flex-col justify-between rounded-3xl border border-sky-200/80 bg-gradient-to-br from-sky-50/60 via-white to-white p-6 shadow-sm">
          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
                <Tag className="h-5 w-5" />
              </div>
              <span className="rounded-full bg-sky-100 px-2.5 py-1 font-mono text-[11px] font-bold text-sky-800">
                UNIT MONETIZATION
              </span>
            </div>
            <h3 className="mt-4 font-display text-base font-bold text-slate-900">
              Pricing & Volume Incentives
            </h3>

            {pricingHighlights.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {pricingHighlights.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-lg border border-sky-200 bg-white px-2.5 py-1 font-mono text-xs font-bold text-sky-800"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            )}

            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {pricing || 'No pricing playbook returned.'}
            </p>
          </div>
          <div className="mt-5 border-t border-sky-100 pt-3 text-[11px] font-semibold text-sky-700">
            Lever • Higher AOV & Referral Velocity
          </div>
        </article>

        {/* 3. Channels Card */}
        <article className="flex flex-col justify-between rounded-3xl border border-indigo-200/80 bg-gradient-to-br from-indigo-50/60 via-white to-white p-6 shadow-sm">
          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
                <Megaphone className="h-5 w-5" />
              </div>
              <span className="rounded-full bg-indigo-100 px-2.5 py-1 font-mono text-[11px] font-bold text-indigo-800">
                {channels.length} CHANNELS
              </span>
            </div>
            <h3 className="mt-4 font-display text-base font-bold text-slate-900">
              Acquisition Channels
            </h3>

            <ul className="mt-3 space-y-2.5">
              {channels.map((channel, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 rounded-2xl border border-indigo-100 bg-white/90 p-3 text-xs font-medium leading-relaxed text-slate-700"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-indigo-600 font-mono text-[10px] font-bold text-white">
                    {idx + 1}
                  </span>
                  <span>{channel}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-5 flex items-center gap-1.5 border-t border-indigo-100 pt-3 text-[11px] font-semibold text-indigo-700">
            <Share2 className="h-3.5 w-3.5" />
            <span>Omnichannel Student & Digital Reach</span>
          </div>
        </article>
      </div>
    </section>
  );
}
