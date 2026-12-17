import { AlertTriangle, CheckCircle2, ShieldAlert, ShieldCheck } from 'lucide-react';

interface AuditVerdictBannerProps {
  verdict: string;
  mathCheckPassed?: boolean;
  constraintsRespected?: boolean;
  unsupportedClaims: string[];
  issueCount: number;
  acknowledgedCount: number;
}

export function AuditVerdictBanner({
  verdict,
  mathCheckPassed,
  constraintsRespected,
  unsupportedClaims,
  issueCount,
  acknowledgedCount,
}: AuditVerdictBannerProps) {
  const isApproved =
    verdict.toLowerCase().includes('approved') || verdict.toLowerCase().includes('pass');

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {/* Verdict Card */}
      <div
        className={`rounded-3xl border p-5 shadow-sm md:col-span-2 ${
          isApproved
            ? 'border-emerald-200 bg-gradient-to-br from-emerald-50/80 to-white'
            : 'border-amber-200 bg-gradient-to-br from-amber-50/90 via-white to-rose-50/40'
        }`}
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3.5">
            <div
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
                isApproved ? 'bg-emerald-600 text-white' : 'bg-amber-500 text-white'
              }`}
            >
              {isApproved ? (
                <ShieldCheck className="h-6 w-6" />
              ) : (
                <ShieldAlert className="h-6 w-6" />
              )}
            </div>
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Quality Review • AI Auditor Verdict
              </p>
              <h2 className="mt-0.5 font-display text-xl font-extrabold tracking-tight text-slate-900">
                {verdict || 'HUMAN REVIEW REQUIRED'}
              </h2>

              {/* Verification Guardrail Badges */}
              {(typeof mathCheckPassed === 'boolean' || typeof constraintsRespected === 'boolean') && (
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {typeof mathCheckPassed === 'boolean' && (
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        mathCheckPassed
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      <CheckCircle2 className="h-3 w-3" />
                      <span>Math Check: {mathCheckPassed ? 'Passed' : 'Failed'}</span>
                    </span>
                  )}
                  {typeof constraintsRespected === 'boolean' && (
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        constraintsRespected
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      <CheckCircle2 className="h-3 w-3" />
                      <span>Constraints: {constraintsRespected ? 'Respected' : 'Violated'}</span>
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>

          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
              acknowledgedCount === issueCount && issueCount > 0
                ? 'bg-emerald-100 text-emerald-800'
                : 'bg-amber-100 text-amber-800'
            }`}
          >
            <AlertTriangle className="h-3.5 w-3.5" />
            <span>
              {acknowledgedCount}/{issueCount} Issues Reviewed
            </span>
          </span>
        </div>
      </div>

      {/* Unsupported Claims Card */}
      <div className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-sm">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          Unsupported Claims
        </p>
        {unsupportedClaims.length === 0 ? (
          <div className="mt-2.5 flex items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-emerald-800">None Detected</p>
              <p className="text-xs text-slate-500">All numbers map to input brief</p>
            </div>
          </div>
        ) : (
          <ul className="mt-2.5 space-y-2">
            {unsupportedClaims.map((claim, idx) => (
              <li
                key={idx}
                className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium leading-relaxed text-rose-800"
              >
                {claim}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
