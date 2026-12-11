import { useMemo, useState } from 'react';
import { useDiscoveryStore } from './hooks/useDiscoveryStore';
import { computeStats } from './utils/risk';
import { TopBar } from './components/TopBar';
import { SessionDetailsDrawer } from './components/SessionDetailsDrawer';
import { HomeScreen } from './screens/HomeScreen';
import { PillarsScreen } from './screens/PillarsScreen';
import { DiscoveryScreen } from './screens/DiscoveryScreen';
import { GuidanceScreen } from './screens/GuidanceScreen';
import { SummaryScreen } from './screens/SummaryScreen';

export function App() {
  const {
    state,
    savedAt,
    setScreen,
    setActiveQuestion,
    updateMeta,
    selectWorkloadPreset,
    toggleChoice,
    toggleNone,
    toggleNa,
    updateNoteField,
    resetAll,
    exportJson,
    exportMarkdown,
    importJsonFile,
  } = useDiscoveryStore();

  const [browsePillarId, setBrowsePillarId] = useState<string>('ALL');
  const [detailsOpen, setDetailsOpen] = useState<boolean>(false);
  const stats = useMemo(() => computeStats(state.answers), [state.answers]);

  const handleBrowsePillar = (pillarId: string) => {
    setBrowsePillarId(pillarId);
    setScreen('pillars');
  };

  const handleStartDiscovery = () => {
    setScreen('discovery');
  };

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#141413]">
      <TopBar
        state={state}
        stats={stats}
        savedAt={savedAt}
        onSetScreen={(screen) => {
          if (screen === 'pillars') setBrowsePillarId('ALL');
          setScreen(screen);
        }}
        onStartDiscovery={handleStartDiscovery}
        onOpenSessionDetails={() => setDetailsOpen(true)}
        onExportMarkdown={exportMarkdown}
        onExportJson={exportJson}
        onImportJson={importJsonFile}
        onReset={resetAll}
      />

      {state.screen === 'home' && (
        <>
        <HomeScreen
          stats={stats}
          onStartDiscovery={handleStartDiscovery}
          onBrowsePillar={handleBrowsePillar}
          onOpenSummary={() => setScreen('summary')}
        />
      {/* Top Attribution Strip */}
      <div className="bg-ink text-canvas">
        <div className="mx-auto flex h-8 max-w-[1380px] items-center justify-center px-5 text-xs">
          <a
            href="https://github.com/oieduardorabelo/claude-ai-agent-well-architected-framework"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-medium text-canvas/90 transition hover:text-white"
          >
            <span>Made with</span>
            <span className="text-clay" aria-hidden="true">
              ♥
            </span>
            <span>by</span>
            <span className="underline decoration-canvas/40 underline-offset-4 hover:decoration-white">
              @oieduardorabelo
            </span>
          </a>
        </div>
      </div>
        </>
      )}

      {state.screen === 'pillars' && (
        <PillarsScreen
          initialPillarId={browsePillarId}
          onStartDiscovery={handleStartDiscovery}
          onJumpToQuestion={setActiveQuestion}
        />
      )}

      {state.screen === 'guidance' && (
        <GuidanceScreen onJumpToQuestion={setActiveQuestion} />
      )}

      {state.screen === 'discovery' && (
        <DiscoveryScreen
          state={state}
          stats={stats}
          onSelectQuestion={setActiveQuestion}
          onToggleChoice={toggleChoice}
          onToggleNone={toggleNone}
          onToggleNa={toggleNa}
          onUpdateNote={updateNoteField}
          onGoSummary={() => setScreen('summary')}
        />
      )}

      {state.screen === 'summary' && (
        <SummaryScreen
          state={state}
          stats={stats}
          onJumpToQuestion={setActiveQuestion}
          onOpenSessionDetails={() => setDetailsOpen(true)}
          onExportMarkdown={exportMarkdown}
        />
      )}

      <SessionDetailsDrawer
        open={detailsOpen}
        meta={state.meta}
        onClose={() => setDetailsOpen(false)}
        onUpdateMeta={updateMeta}
        onSelectPreset={selectWorkloadPreset}
      />
    </div>
  );
}

export default App;
