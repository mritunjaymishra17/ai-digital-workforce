import { BookOpen, History, Settings2, Sparkles, Wifi, Zap } from 'lucide-react';
import type { ConnectionConfig } from '../../types/workflow';

interface HeaderProps {
  connection: ConnectionConfig;
  historyCount: number;
  onOpenSettings: () => void;
  onOpenGuide: () => void;
  onOpenHistory: () => void;
  onResetHome: () => void;
}

export function Header({
  connection,
  historyCount,
  onOpenSettings,
  onOpenGuide,
  onOpenHistory,
  onResetHome,
}: HeaderProps) {
  const isLive = connection.mode === 'live';

  return (
    <header className="no-print sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-3 sm:px-6">
        {/* Brand Identity - compact */}
        <button
          type="button"
          onClick={onResetHome}
          className="flex items-center gap-2 focus:outline-none"
          title="Reset to home stage"
        >
          <div className="h-8 w-8 rounded-md bg-slate-100 flex items-center justify-center shrink-0">
            <Sparkles className="h-4 w-4 text-slate-500" />
          </div>
          <span className="font-display text-sm font-bold tracking-tight text-slate-900">AI Digital Workforce</span>
        </button>

        {/* Primary actions only - reduced to essentials */}
        <div className="flex items-center gap-1.5">
          {/* History */}
          <button
            type="button"
            onClick={onOpenHistory}
            aria-label="View saved reports"
            className="rounded-full border border-slate-200 bg-white/50 px-2.5 py-1.5 text-slate-600 hover:border-slate-300 hover:bg-slate-50 transition-colors"
          >
            <History className="h-3.5 w-3.5 text-slate-500" />
          </button>

          {/* Settings */}
          <button
            type="button"
            onClick={onOpenSettings}
            aria-label="Connection settings"
            className="rounded-xl border border-slate-200 bg-white/50 px-2.5 py-1.5 text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors"
          >
            <Settings2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </header>
  );
}
