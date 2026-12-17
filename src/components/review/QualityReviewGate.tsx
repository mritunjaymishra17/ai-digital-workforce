import { ArrowLeft, ArrowRight, CheckCheck, FileCheck2, HelpCircle, Sparkles } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import type { AuditReview, FlaggedIssue } from '../../types/workflow';
import { AuditVerdictBanner } from './AuditVerdictBanner';
import { FlaggedIssueFlashcard } from './FlaggedIssueFlashcard';

interface QualityReviewGateProps {
  review: AuditReview;
  issues: FlaggedIssue[];
  onToggleIssue: (id: string) => void;
  onAcknowledgeAll: () => void;
  onUpdateIssueNote: (id: string, note: string) => void;
  onApprove: (reviewerNotes: string) => void;
  onBackToBrief: () => void;
}

export function QualityReviewGate({
  review,
  issues,
  onToggleIssue,
  onAcknowledgeAll,
  onUpdateIssueNote,
  onApprove,
  onBackToBrief,
}: QualityReviewGateProps) {
  const [confirmed, setConfirmed] = useState(false);
  const [reviewerNotes, setReviewerNotes] = useState('');

  const acknowledgedCount = issues.filter((i) => i.acknowledged).length;
  const allReviewed = issues.length > 0 && acknowledgedCount === issues.length;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!confirmed) return;
    onApprove(reviewerNotes);
  };

  return (
    <div className="animate-fade-slide-up space-y-6">
      {/* Stage Intro */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-800">
              Stage 3 • Human-in-the-Loop Audit Gate
            </span>
            {review.runId && (
              <span className="rounded-full border border-slate-200 bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-slate-600">
                {review.runId}
              </span>
            )}
          </div>
          <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900">
            Quality Review — Human Approval
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Inspect each flagged compliance &amp; financial assumption flashcard before releasing the
            final strategy report.
          </p>
        </div>

        <button
          type="button"
          onClick={onBackToBrief}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-xs hover:bg-slate-50"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Edit Brief</span>
        </button>
      </div>

      {/* Verdict & Unsupported Claims Cards */}
      <AuditVerdictBanner
        verdict={review.verdict}
        mathCheckPassed={review.mathCheckPassed}
        constraintsRespected={review.constraintsRespected}
        unsupportedClaims={review.unsupportedClaims}
        issueCount={issues.length}
        acknowledgedCount={acknowledgedCount}
      />

      {/* Auditor Executive Summary Callout */}
      {review.summary && (
        <section className="rounded-3xl border border-indigo-100 bg-gradient-to-r from-indigo-50/60 via-white to-violet-50/50 p-6 shadow-sm">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-display text-sm font-bold text-slate-900">
                Auditor Assessment Summary
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">{review.summary}</p>
            </div>
          </div>
        </section>
      )}

      {/* Separated Flagged Issue Flashcards */}
      <section className="space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-base font-bold text-slate-900">
              Flagged Audit Findings ({issues.length})
            </h2>
            <p className="text-xs text-slate-500">
              Each finding from the AI auditor is isolated into an actionable verification card
            </p>
          </div>

          {issues.length > 0 && !allReviewed && (
            <button
              type="button"
              onClick={onAcknowledgeAll}
              className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 transition-colors hover:bg-emerald-100"
            >
              <CheckCheck className="h-3.5 w-3.5" />
              <span>Mark All Reviewed</span>
            </button>
          )}
        </div>

        {issues.length === 0 ? (
          <div className="rounded-3xl border border-emerald-200 bg-emerald-50/50 p-6 text-sm font-medium text-emerald-800">
            No flagged issues reported by the quality auditor.
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {issues.map((issue, idx) => (
              <FlaggedIssueFlashcard
                key={issue.id}
                issue={issue}
                index={idx}
                onToggleAcknowledge={onToggleIssue}
                onUpdateNote={onUpdateIssueNote}
              />
            ))}
          </div>
        )}
      </section>

      {/* Missing Information Watchlist (if provided by Researcher Agent) */}
      {review.missingInformation.length > 0 && (
        <section className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-sm">
          <div className="mb-3 flex items-center gap-2">
            <HelpCircle className="h-4 w-4 text-sky-600" />
            <h3 className="font-display text-sm font-bold text-slate-900">
              Research Gaps / Due Diligence Checklist ({review.missingInformation.length})
            </h3>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            {review.missingInformation.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-100 bg-slate-50/80 px-3.5 py-2.5 text-xs text-slate-700"
              >
                {item}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Human Confirmation & Approval Form */}
      <form
        onSubmit={handleSubmit}
        className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-md"
      >
        <div className="grid gap-5 lg:grid-cols-12 lg:items-end">
          <div className="space-y-3 lg:col-span-7">
            <div className="flex items-center gap-2">
              <FileCheck2 className="h-4 w-4 text-indigo-600" />
              <h3 className="font-display text-sm font-bold text-slate-900">
                Human Sign-Off &amp; Resolution Notes
              </h3>
            </div>

            <input
              type="text"
              value={reviewerNotes}
              onChange={(e) => setReviewerNotes(e.target.value)}
              placeholder="Optional sign-off note (e.g., Supplier MOQ & GST plan verified)..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/10"
            />

            <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 transition-colors hover:border-indigo-200 hover:bg-indigo-50/30">
              <input
                type="checkbox"
                checked={confirmed}
                onChange={(e) => setConfirmed(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
              />
              <span className="text-sm font-semibold text-slate-800">
                I have verified costs and resolved flagged items <span className="text-rose-500">*</span>
              </span>
            </label>
          </div>

          <div className="lg:col-span-5">
            <button
              type="submit"
              disabled={!confirmed}
              className={`flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-4 text-sm font-bold text-white shadow-lg transition-all ${
                confirmed
                  ? 'bg-gradient-to-r from-emerald-600 to-teal-600 shadow-emerald-500/25 hover:-translate-y-0.5 hover:shadow-xl'
                  : 'cursor-not-allowed bg-slate-300 shadow-none'
              }`}
            >
              <span>Approve &amp; Export Final Report</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
