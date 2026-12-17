import { CheckCircle2, Circle, MessageSquarePlus, ShieldAlert } from 'lucide-react';
import { useState } from 'react';
import type { FlaggedIssue } from '../../types/workflow';

interface FlaggedIssueFlashcardProps {
  issue: FlaggedIssue;
  index: number;
  onToggleAcknowledge: (id: string) => void;
  onUpdateNote: (id: string, note: string) => void;
}

export function FlaggedIssueFlashcard({
  issue,
  index,
  onToggleAcknowledge,
  onUpdateNote,
}: FlaggedIssueFlashcardProps) {
  const [showNoteInput, setShowNoteInput] = useState(Boolean(issue.resolutionNote));

  const severityStyles =
    issue.severity === 'high'
      ? 'border-rose-200 bg-rose-50 text-rose-700'
      : 'border-amber-200 bg-amber-50 text-amber-700';

  return (
    <article
      className={`group flex flex-col justify-between rounded-3xl border p-5 transition-all duration-200 ${
        issue.acknowledged
          ? 'border-emerald-300 bg-emerald-50/40 shadow-xs'
          : 'border-slate-200/90 bg-white shadow-sm hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md'
      }`}
    >
      <div>
        {/* Card Header Pills */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-slate-900 px-2 py-0.5 font-mono text-[10px] font-bold text-white">
              FLAG #{index + 1}
            </span>
            <span className="rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700">
              {issue.category}
            </span>
          </div>

          <span
            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-bold uppercase ${severityStyles}`}
          >
            <ShieldAlert className="h-3 w-3" />
            {issue.severity}
          </span>
        </div>

        {/* Title & Full Finding */}
        <h3 className="mt-3.5 font-display text-base font-bold leading-snug text-slate-900">
          {issue.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{issue.description}</p>
      </div>

      {/* Interactive Resolution Controls */}
      <div className="mt-5 space-y-2.5 border-t border-slate-100 pt-4">
        {showNoteInput && (
          <input
            type="text"
            value={issue.resolutionNote || ''}
            onChange={(e) => onUpdateNote(issue.id, e.target.value)}
            placeholder="Optional resolution note (e.g., Sourced BIS-certified OEM)..."
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/15"
          />
        )}

        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onToggleAcknowledge(issue.id)}
            className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition-all ${
              issue.acknowledged
                ? 'bg-emerald-600 text-white shadow-xs hover:bg-emerald-700'
                : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700'
            }`}
          >
            {issue.acknowledged ? (
              <>
                <CheckCircle2 className="h-4 w-4" />
                <span>Verified & Addressed</span>
              </>
            ) : (
              <>
                <Circle className="h-4 w-4 text-slate-400" />
                <span>Mark Reviewed</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setShowNoteInput((prev) => !prev)}
            title="Add human resolution note"
            className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-900"
          >
            <MessageSquarePlus className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
}
