import { useMemo, useState } from 'react';
import { useDiscoveryStore } from './hooks/useDiscoveryStore';
import { computeStats } from './utils/risk';
import { TopBar } from './components/TopBar';
import { HomeScreen } from './screens/HomeScreen';
import { PillarsScreen } from './screens/PillarsScreen';
import { SetupScreen } from './screens/SetupScreen';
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
  const stats = useMemo(() => computeStats(state.answers), [state.answers]);

  const handleBrowsePillar = (pillarId: string) => {
    setBrowsePillarId(pillarId);
    setScreen('pillars');
  };

  const handleStartDiscovery = () => {
    if (stats.answered > 0) {
      setScreen('discovery');
    } else {
      setScreen('setup');
    }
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
        onExportMarkdown={exportMarkdown}
        onExportJson={exportJson}
        onImportJson={importJsonFile}
        onReset={resetAll}
      />

      {state.screen === 'home' && (
        <HomeScreen
          stats={stats}
          onStartSetup={() => setScreen('setup')}
          onBrowsePillar={handleBrowsePillar}
          onOpenSummary={() => setScreen('summary')}
        />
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

      {state.screen === 'setup' && (
        <SetupScreen
          meta={state.meta}
          stats={stats}
          onUpdateMeta={updateMeta}
          onSelectPreset={selectWorkloadPreset}
          onStart={() => setScreen('discovery')}
        />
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
          onExportMarkdown={exportMarkdown}
        />
      )}
    </div>
  );
}

export default App;
