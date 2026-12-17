import {
  Check,
  CheckCircle2,
  Copy,
  Download,
  FileCode2,
  Layers,
  LayoutDashboard,
  Plus,
  Printer,
  ShieldCheck,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import type { FinalReport } from '../../types/workflow';
import { buildFlashcardsFromReport } from '../../utils/flashcardBuilder';
import { downloadTextFile, formatINR, reportToMarkdown } from '../../utils/formatters';
import { BudgetMetricsSection } from './BudgetMetricsSection';
import { FactsAssumptionsGrid } from './FactsAssumptionsGrid';
import { FlashcardDeck } from './FlashcardDeck';
import { MarketResearchSection } from './MarketResearchSection';
import { RiskMitigationSection } from './RiskMitigationSection';
import { StrategySections } from './StrategySections';

interface FinalReportViewProps {
  report: FinalReport;
  onNewBrief: () => void;
}

type ViewTab = 'combined' | 'flashcards' | 'dossier';

export function FinalReportView({ report, onNewBrief }: FinalReportViewProps) {
  const [viewTab, setViewTab] = useState<ViewTab>('combined');
  const [copied, setCopied] = useState(false);

  const flashcards = useMemo(() => buildFlashcardsFromReport(report), [report]);

  const handleCopyMarkdown = async () => {
    try {
      await navigator.clipboard.writeText(reportToMarkdown(report));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleDownloadMarkdown = () => {
    const slug = (report.brief.title || 'strategy-report')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-');
    downloadTextFile(`${slug}.md`, reportToMarkdown(report), 'text/markdown;charset=utf-8');
  };

  const handleDownloadJson = () => {
    const slug = (report.brief.title || 'strategy-report')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-');
    downloadTextFile(`${slug}.json`, JSON.stringify(report, null, 2), 'application/json');
  };

  return (
    <div className="animate-fade-slide-up space-y-8">
      {/* Executive Header Banner */}
      <section className="rounded-3xl border border-emerald-200/90 bg-gradient-to-br from-white via-emerald-50/35 to-indigo-50/40 p-6 shadow-sm sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Final Report • Human Approved
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-800">
                <ShieldCheck className="h-3.5 w-3.5" />
                Reviewer Verdict: {report.reviewerVerdict}
              </span>
            </div>

            <h1 className="font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              {report.brief.title || 'Executive Strategy Dossier'}
            </h1>

            <div className="flex flex-wrap gap-3 text-xs font-medium text-slate-600">
              <span>
                Budget: <strong className="font-mono text-slate-900">{formatINR(report.brief.budgetInr)}</strong>
              </span>
              <span>•</span>
              <span>
                Selling Price:{' '}
                <strong className="font-mono text-slate-900">{formatINR(report.brief.sellingPriceInr)}</strong>
              </span>
              <span>•</span>
              <span>
                Launch Window:{' '}
                <strong className="font-mono text-slate-900">{report.brief.launchPeriodDays ?? '—'} days</strong>
              </span>
            </div>

            {report.reviewerNotes && (
              <p className="mt-2 rounded-xl border border-emerald-200 bg-white/80 px-3.5 py-2 text-xs text-slate-700">
                <strong className="text-emerald-800">Human Sign-Off Note:</strong> {report.reviewerNotes}
              </p>
            )}
          </div>

          {/* Export & New Brief Actions */}
          <div className="no-print flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyMarkdown}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-2xs hover:bg-slate-50"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? 'Copied' : 'Copy MD'}</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadMarkdown}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-2xs hover:bg-slate-50"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export .MD</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadJson}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-2xs hover:bg-slate-50"
            >
              <FileCode2 className="h-3.5 w-3.5" />
              <span>JSON</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-2xs hover:bg-slate-50"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print</span>
            </button>
            <button
              type="button"
              onClick={onNewBrief}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white shadow-sm hover:bg-slate-800"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>New Brief</span>
            </button>
          </div>
        </div>

        {/* View Mode Switcher */}
        <div className="no-print mt-6 flex flex-wrap items-center gap-2 border-t border-slate-200/70 pt-4">
          <span className="mr-1 text-xs font-semibold text-slate-500">Workspace View:</span>
          <button
            type="button"
            onClick={() => setViewTab('combined')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all ${
              viewTab === 'combined'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-white text-slate-600 hover:bg-slate-100'
            }`}
          >
            <LayoutDashboard className="h-3.5 w-3.5" />
            <span>Flashcards + Separated Dossier</span>
          </button>
          <button
            type="button"
            onClick={() => setViewTab('flashcards')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all ${
              viewTab === 'flashcards'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-white text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            <span>Pure Flashcard Deck ({flashcards.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setViewTab('dossier')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all ${
              viewTab === 'dossier'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-white text-slate-600 hover:bg-slate-100'
            }`}
          >
            <span>Separated Dossier Only</span>
          </button>
        </div>
      </section>

      {/* Interactive 3D Flashcards Studio */}
      {(viewTab === 'combined' || viewTab === 'flashcards') && (
        <FlashcardDeck cards={flashcards} />
      )}

      {/* Separated Visual Modules */}
      {(viewTab === 'combined' || viewTab === 'dossier') && (
        <div className="space-y-8">
          <BudgetMetricsSection
            metrics={report.budgetMetrics}
            totalBudget={report.brief.budgetInr}
            className="rounded-xl bg-slate-50/50 p-6 border border-slate-100/50"
          />

          <StrategySections
            pilot={report.pilot}
            pricing={report.pricing}
            channels={report.channels}
            launchPeriodDays={report.brief.launchPeriodDays}
            className="rounded-xl bg-white p-6 border border-slate-100/50"
          />

          <RiskMitigationSection risks={report.risks} className="rounded-xl bg-white p-6 border border-slate-100/50" />

          <MarketResearchSection
            competitors={report.competitors}
            customerNeeds={report.customerNeeds}
            successCriteria={report.successCriteria}
            missingInformation={report.missingInformation}
            className="rounded-xl bg-slate-50/50 p-6 border border-slate-100/50"
          />

          <FactsAssumptionsGrid
            facts={report.facts}
            assumptions={report.assumptions}
            className="rounded-xl bg-white p-6 border border-slate-100/50"
          />
        </div>
      )}
    </div>
  );
}
