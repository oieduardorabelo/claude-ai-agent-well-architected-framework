import { useMemo } from 'react';
import { useDiscoveryStore } from './hooks/useDiscoveryStore';
import { computeStats } from './utils/risk';
import { TopBar } from './components/TopBar';
import { HomeScreen } from './screens/HomeScreen';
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
    openPillar,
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

  const stats = useMemo(() => computeStats(state.answers), [state.answers]);

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#141413]">
      <TopBar
        state={state}
        stats={stats}
        savedAt={savedAt}
        onSetScreen={setScreen}
        onOpenPillar={openPillar}
        onExportMarkdown={exportMarkdown}
        onExportJson={exportJson}
        onImportJson={importJsonFile}
        onReset={resetAll}
      />

      {state.screen === 'home' && (
        <HomeScreen
          stats={stats}
          onStartSetup={() => setScreen('setup')}
          onOpenPillar={openPillar}
          onOpenSummary={() => setScreen('summary')}
        />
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

      {state.screen === 'guidance' && (
        <GuidanceScreen onJumpToQuestion={setActiveQuestion} />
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
