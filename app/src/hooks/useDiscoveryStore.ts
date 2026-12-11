import { useEffect, useState, useCallback } from 'react';
import { ALL_QUESTIONS, LENS, WORKLOAD_PRESETS } from '../data/lens';
import {
  DiscoveryState,
  EngagementMeta,
  QuestionAnswer,
  emptyAnswer,
  buildMarkdownReport,
  triggerDownload,
} from '../utils/risk';

const STORAGE_KEY = 'claude_agent_wafr_v2';

function createDefaultState(): DiscoveryState {
  return {
    meta: {
      client: '',
      workload: '',
      type: 'Not decided yet',
      stage: 'Phase 1: Prioritize',
      dri: '',
      reviewer: '',
      date: new Date().toISOString().slice(0, 10),
    },
    answers: {},
    screen: 'home',
    activeQuestionId: ALL_QUESTIONS[0].question.id,
    viewMode: 'focused',
  };
}

function loadInitialState(): DiscoveryState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw) as Partial<DiscoveryState>;
    const def = createDefaultState();
    const rawScreen = parsed.screen as string | undefined;
    const screen: DiscoveryState['screen'] =
      rawScreen === 'setup'
        ? 'discovery'
        : ((parsed.screen ?? def.screen) as DiscoveryState['screen']);
    return {
      ...def,
      ...parsed,
      screen,
      meta: { ...def.meta, ...(parsed.meta ?? {}) },
      answers: parsed.answers ?? {},
    };
  } catch {
    return createDefaultState();
  }
}

export function useDiscoveryStore() {
  const [state, setState] = useState<DiscoveryState>(loadInitialState);
  const [savedAt, setSavedAt] = useState<string>('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      setSavedAt(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  const setScreen = useCallback((screen: DiscoveryState['screen']) => {
    setState((s) => ({ ...s, screen }));
  }, []);

  const setViewMode = useCallback((viewMode: DiscoveryState['viewMode']) => {
    setState((s) => ({ ...s, viewMode }));
  }, []);

  const setActiveQuestion = useCallback((questionId: string) => {
    setState((s) => ({ ...s, activeQuestionId: questionId, screen: 'discovery' }));
  }, []);

  const openPillar = useCallback((pillarId: string) => {
    const pillar = LENS.pillars.find((p) => p.id === pillarId);
    const firstQuestionId = pillar?.questions[0]?.id ?? ALL_QUESTIONS[0].question.id;
    setState((s) => ({ ...s, activeQuestionId: firstQuestionId, screen: 'discovery' }));
  }, []);

  const updateMeta = useCallback(<K extends keyof EngagementMeta>(key: K, value: EngagementMeta[K]) => {
    setState((s) => ({ ...s, meta: { ...s.meta, [key]: value } }));
  }, []);

  const selectWorkloadPreset = useCallback((presetId: string) => {
    setState((s) => {
      const isClearing = presetId === 'Not decided yet' || s.meta.type === presetId;
      const preset = isClearing ? undefined : WORKLOAD_PRESETS.find((p) => p.id === presetId);
      const nextAnswers: Record<string, QuestionAnswer> = { ...s.answers };

      for (const pillar of LENS.pillars) {
        for (const q of pillar.questions) {
          const cur = nextAnswers[q.id] ?? emptyAnswer();
          if (preset && preset.naQuestionIds.includes(q.id)) {
            if (cur.checked.length === 0 && !cur.none) {
              nextAnswers[q.id] = {
                ...cur,
                na: true,
                notes: cur.notes || `Marked N/A via ${preset.label} scope.`,
              };
            }
          } else if (cur.na && cur.notes.includes('scope.')) {
            nextAnswers[q.id] = { ...cur, na: false, notes: '' };
          }
        }
      }

      return {
        ...s,
        meta: { ...s.meta, type: preset ? preset.id : 'Not decided yet' },
        answers: nextAnswers,
      };
    });
  }, []);

  const toggleChoice = useCallback((qId: string, cId: string) => {
    setState((s) => {
      const cur = s.answers[qId] ?? emptyAnswer();
      const exists = cur.checked.includes(cId);
      const checked = exists ? cur.checked.filter((id) => id !== cId) : [...cur.checked, cId];
      return {
        ...s,
        answers: {
          ...s.answers,
          [qId]: { ...cur, checked, none: false, na: false },
        },
      };
    });
  }, []);

  const toggleNone = useCallback((qId: string) => {
    setState((s) => {
      const cur = s.answers[qId] ?? emptyAnswer();
      const nextNone = !cur.none;
      return {
        ...s,
        answers: {
          ...s.answers,
          [qId]: { ...cur, none: nextNone, na: false, checked: nextNone ? [] : cur.checked },
        },
      };
    });
  }, []);

  const toggleNa = useCallback((qId: string) => {
    setState((s) => {
      const cur = s.answers[qId] ?? emptyAnswer();
      const nextNa = !cur.na;
      return {
        ...s,
        answers: {
          ...s.answers,
          [qId]: { ...cur, na: nextNa, none: false, checked: nextNa ? [] : cur.checked },
        },
      };
    });
  }, []);

  const updateNoteField = useCallback((qId: string, field: 'notes' | 'owner', value: string) => {
    setState((s) => {
      const cur = s.answers[qId] ?? emptyAnswer();
      return {
        ...s,
        answers: {
          ...s.answers,
          [qId]: { ...cur, [field]: value },
        },
      };
    });
  }, []);

  const resetAll = useCallback(() => {
    setState(createDefaultState());
  }, []);

  const exportJson = useCallback(() => {
    const slug = (state.meta.workload || 'claude-agent-wafr').toLowerCase().replace(/[^a-z0-9]+/g, '-');
    triggerDownload(`${slug}-session.json`, JSON.stringify(state, null, 2), 'application/json');
  }, [state]);

  const exportMarkdown = useCallback(() => {
    const slug = (state.meta.workload || 'claude-agent-wafr').toLowerCase().replace(/[^a-z0-9]+/g, '-');
    triggerDownload(`${slug}-discovery-report.md`, buildMarkdownReport(state), 'text/markdown');
  }, [state]);

  const importJsonFile = useCallback((file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(String(e.target?.result ?? '{}')) as Partial<DiscoveryState>;
        const def = createDefaultState();
        setState({
          ...def,
          ...parsed,
          meta: { ...def.meta, ...(parsed.meta ?? {}) },
          answers: parsed.answers ?? {},
          screen: 'discovery',
        });
      } catch {
        alert('Could not parse the selected JSON session file.');
      }
    };
    reader.readAsText(file);
  }, []);

  return {
    state,
    savedAt,
    setScreen,
    setViewMode,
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
  };
}
