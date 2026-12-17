import { AlertCircle, X } from 'lucide-react';
import { useState } from 'react';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { ClientBriefForm } from './components/brief/ClientBriefForm';
import { MissingDetailsModal } from './components/brief/MissingDetailsModal';
import { Header } from './components/layout/Header';
import { PipelineStepper } from './components/layout/PipelineStepper';
import { WorkforceProgress } from './components/processing/WorkforceProgress';
import { FinalReportView } from './components/report/FinalReportView';
import { QualityReviewGate } from './components/review/QualityReviewGate';
import { ConnectionModal } from './components/shared/ConnectionModal';
import { HistoryDrawer } from './components/shared/HistoryDrawer';
import { N8nGuideModal } from './components/shared/N8nGuideModal';
import { useWorkflowSession } from './hooks/useWorkflowSession';

export function App() {
  const {
    stage,
    brief,
    setBrief,
    connection,
    setConnection,
    missingPrompt,
    auditReview,
    issues,
    finalReport,
    history,
    polling,
    error,
    setError,
    submitBrief,
    loadRunById,
    submitMissingDetails,
    approveAndExport,
    toggleIssue,
    acknowledgeAllIssues,
    updateIssueNote,
    loadSampleBrief,
    clearBrief,
    openSavedReport,
    deleteSavedReport,
    resetWorkflow,
    cancelPolling,
    navigateStage,
  } = useWorkflowSession();

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  // Keyboard shortcuts for accessibility and power users
  useKeyboardShortcuts({
    // Escape key closes open modals
    Escape: () => {
      if (isHistoryOpen) setIsHistoryOpen(false);
      else if (isGuideOpen) setIsGuideOpen(false);
      else if (isSettingsOpen) setIsSettingsOpen(false);
    },
    // Cmd+/ (Mac) / Ctrl+/ (Windows) opens help overlay
    '/': () => {
      setIsGuideOpen(true);
    },
  }, true);

  return (
    <div className="min-h-screen text-slate-900">
      <Header
        connection={connection}
        historyCount={history.length}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenGuide={() => setIsGuideOpen(true)}
        onOpenHistory={() => setIsHistoryOpen(true)}
        onResetHome={resetWorkflow}
      />

      <main className="mx-auto max-w-7xl px-6 py-8 sm:px-8 lg:px-8">
        <PipelineStepper
          currentStage={stage}
          hasReview={Boolean(auditReview)}
          hasReport={Boolean(finalReport)}
          onNavigate={navigateStage}
        />

        {error && (
          <div className="mb-6 sticky top-0 z-40 flex items-start justify-between gap-3 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3.5 text-sm text-rose-800 shadow-lg shadow-rose-500/20">
            <div className="flex items-start gap-2.5">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
              <div>
                <p className="font-semibold">n8n Workflow Connection Error</p>
                <p className="mt-0.5 text-xs text-rose-700">{error}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setError(null)}
              className="rounded-lg p-1 text-rose-500 hover:bg-rose-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {stage === 'brief' && (
          <ClientBriefForm
            brief={brief}
            mode={connection.mode}
            onChange={setBrief}
            onSubmit={submitBrief}
            onLoadRunById={loadRunById}
            onLoadSample={loadSampleBrief}
            onClear={clearBrief}
          />
        )}

        {stage === 'needs_info' && missingPrompt && (
          <MissingDetailsModal
            brief={brief}
            prompt={missingPrompt}
            onSubmit={submitMissingDetails}
            onBack={() => navigateStage('brief')}
          />
        )}

        {(stage === 'processing' || stage === 'exporting') && (
          <WorkforceProgress
            title={brief.title}
            mode={connection.mode}
            polling={polling}
            isExporting={stage === 'exporting'}
            onCancel={cancelPolling}
          />
        )}

        {stage === 'review' && auditReview && (
          <QualityReviewGate
            review={auditReview}
            issues={issues}
            onToggleIssue={toggleIssue}
            onAcknowledgeAll={acknowledgeAllIssues}
            onUpdateIssueNote={updateIssueNote}
            onApprove={approveAndExport}
            onBackToBrief={() => navigateStage('brief')}
          />
        )}

        {stage === 'report' && finalReport && (
          <FinalReportView report={finalReport} onNewBrief={resetWorkflow} />
        )}
      </main>

      <ConnectionModal
        isOpen={isSettingsOpen}
        config={connection}
        onSave={setConnection}
        onClose={() => setIsSettingsOpen(false)}
      />

      <N8nGuideModal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />

      <HistoryDrawer
        isOpen={isHistoryOpen}
        history={history}
        onSelect={openSavedReport}
        onDelete={deleteSavedReport}
        onClose={() => setIsHistoryOpen(false)}
      />
    </div>
  );
}

export default App;
