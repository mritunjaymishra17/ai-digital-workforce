import { ArrowUpRight, FileText, Trash2, X } from 'lucide-react';
import type { SavedSession } from '../../types/workflow';
import { formatINR } from '../../utils/formatters';

interface HistoryDrawerProps {
  isOpen: boolean;
  history: SavedSession[];
  onSelect: (session: SavedSession) => void;
  onDelete: (id: string) => void;
  onClose: () => void;
}

export function HistoryDrawer({
  isOpen,
  history,
  onSelect,
  onDelete,
  onClose,
}: HistoryDrawerProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-xs">
      <div className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <div>
            <h2 className="font-display text-base font-bold text-slate-900">
              Saved Strategy Reports
            </h2>
            <p className="text-xs text-slate-500">
              Human-approved reports stored locally in your browser
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto p-5">
          {history.length === 0 ? (
            <div className="flex h-48 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 p-6 text-center">
              <FileText className="h-8 w-8 text-slate-300" />
              <p className="mt-2 text-sm font-semibold text-slate-600">No saved reports yet</p>
              <p className="mt-1 text-xs text-slate-400">
                Complete a workflow run and approve the final report to save it here.
              </p>
            </div>
          ) : (
            history.map((item) => (
              <div
                key={item.id}
                className="group rounded-2xl border border-slate-200/90 bg-slate-50/50 p-4 transition-all hover:border-indigo-200 hover:bg-white hover:shadow-sm"
              >
                <div className="flex items-start justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onSelect(item);
                      onClose();
                    }}
                    className="flex-1 text-left"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                          item.mode === 'live'
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-violet-100 text-violet-700'
                        }`}
                      >
                        {item.mode}
                      </span>
                      <span className="text-[11px] text-slate-400">
                        {new Date(item.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <h3 className="mt-1.5 flex items-center gap-1 font-display text-sm font-bold text-slate-900 group-hover:text-indigo-700">
                      <span className="line-clamp-1">{item.title}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
                    </h3>
                    <p className="mt-1 font-mono text-xs text-slate-500">
                      Budget {formatINR(item.report.brief.budgetInr)} •{' '}
                      {item.report.budgetMetrics.length} metrics • {item.report.risks.length} risks
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => onDelete(item.id)}
                    aria-label="Delete saved report"
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
