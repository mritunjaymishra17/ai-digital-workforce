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
    <header className="no-print sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Identity */}
        <button
          type="button"
          onClick={onResetHome}
          className="group flex items-center gap-3 text-left focus:outline-none"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-600 text-white shadow-md shadow-indigo-500/25 transition-transform duration-200 group-hover:scale-105">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-base font-bold tracking-tight text-slate-900 sm:text-lg">
                AI Digital Workforce
              </span>
              <span className="hidden rounded-full border border-indigo-200 bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700 sm:inline-flex">
                n8n Studio
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Research • Analyze • Audit • Strategy Flashcards
            </p>
          </div>
        </button>

        {/* Action Controls */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          {/* Mode Pill */}
          <button
            type="button"
            onClick={onOpenSettings}
            className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-semibold transition-all ${
              isLive
                ? 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                : 'border-violet-200 bg-violet-50 text-violet-700 hover:bg-violet-100'
            }`}
            title="Switch between Demo Sandbox and Live n8n Webhook"
          >
            {isLive ? (
              <>
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                <Wifi className="h-3.5 w-3.5" />
                <span>Live n8n</span>
              </>
            ) : (
              <>
                <Zap className="h-3.5 w-3.5" />
                <span>Interactive Demo</span>
              </>
            )}
          </button>

          {/* History Drawer Trigger */}
          <button
            type="button"
            onClick={onOpenHistory}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-xs transition-colors hover:border-slate-300 hover:bg-slate-50"
          >
            <History className="h-3.5 w-3.5 text-slate-500" />
            <span className="hidden sm:inline">Reports</span>
            {historyCount > 0 && (
              <span className="rounded-full bg-slate-900 px-1.5 py-0.2 text-[10px] font-bold text-white">
                {historyCount}
              </span>
            )}
          </button>

          {/* n8n Setup Guide */}
          <button
            type="button"
            onClick={onOpenGuide}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-indigo-200 bg-indigo-50/70 px-3 py-1.5 text-xs font-semibold text-indigo-700 transition-colors hover:bg-indigo-100"
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span className="hidden md:inline">Connect n8n</span>
          </button>

          {/* Settings */}
          <button
            type="button"
            onClick={onOpenSettings}
            aria-label="Connection settings"
            className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
          >
            <Settings2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
