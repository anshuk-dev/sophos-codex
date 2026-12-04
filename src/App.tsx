import { useCallback, useEffect, useMemo, useState } from 'react';
import { SUITE_CATALOG, loadSuite } from './data/registry';
import type {
  DifficultyTier,
  ExamQuestion,
  PhilosophySuite,
} from './types/philosophy';
import {
  DESKTOP_WIDTH_VALUES,
  HEADING_FONT_VALUES,
  READING_FONT_VALUES,
  READING_LEADING_VALUES,
  READING_MEASURE_VALUES,
  READING_SIZE_VALUES,
  READING_TRACKING_VALUES,
  READING_WEIGHT_VALUES,
  computeSuiteSummary,
  getSuiteProgress,
  loadActiveSuiteId,
  loadProgressMap,
  loadTheme,
  loadTypography,
  loadUxMode,
  saveActiveSuiteId,
  saveProgressMap,
  saveTheme,
  saveTypography,
  saveUxMode,
  type ExamMode,
  type ProgressMap,
  type ThemeId,
  type TypographySettings,
  type UxArchitectureId,
  type WorkspaceTab,
} from './utils/storage';
import { CODEX_NETWORK, COMPANION_LIBRARIES, buildCodexHref } from './data/codexNetwork';
import { SuiteRail } from './components/SuiteRail';
import { TopBar } from './components/TopBar';
import { ScholiaRail } from './components/ScholiaRail';
import { SuiteHeader } from './components/workbench/SuiteHeader';
import {
  SuiteErrorView,
  SuiteLoadingView,
} from './components/workbench/SuiteStateViews';
import { ConceptsLadderView } from './components/workbench/ConceptsLadderView';
import { ChainsArgumentsView } from './components/workbench/ChainsArgumentsView';
import { OperationalDeepDiveView } from './components/workbench/OperationalDeepDiveView';
import { PatternsDistractorsView } from './components/workbench/PatternsDistractorsView';
import { ArgueTeachView } from './components/workbench/ArgueTeachView';
import { MasteryExamView } from './components/workbench/MasteryExamView';

export function App() {
  const validIds = useMemo(() => SUITE_CATALOG.map((s) => s.id), []);

  const [theme, setTheme] = useState<ThemeId>(() => loadTheme());
  const [ux, setUx] = useState<UxArchitectureId>(() => loadUxMode(theme));
  const [typography, setTypography] = useState<TypographySettings>(() =>
    loadTypography(),
  );
  const [activeSuiteId, setActiveSuiteId] = useState<string>(() =>
    loadActiveSuiteId(validIds),
  );
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('concepts');
  const [progressMap, setProgressMap] = useState<ProgressMap>(() =>
    loadProgressMap(),
  );

  const [suiteCache, setSuiteCache] = useState<Record<string, PhilosophySuite>>(
    {},
  );
  const [loadingSuiteId, setLoadingSuiteId] = useState<string | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [reloadNonce, setReloadNonce] = useState(0);

  const [examTierFilter, setExamTierFilter] = useState<'All' | DifficultyTier>(
    'All',
  );
  const [focusQuestionTarget, setFocusQuestionTarget] = useState<{
    id: string;
    nonce: number;
  } | null>(null);
  const [focusConceptTarget, setFocusConceptTarget] = useState<{
    id: string;
    nonce: number;
  } | null>(null);
  const [activeQuestion, setActiveQuestion] = useState<ExamQuestion | null>(
    null,
  );

  const [suiteDrawerOpen, setSuiteDrawerOpen] = useState(false);
  const [scholiaDrawerOpen, setScholiaDrawerOpen] = useState(false);

  // Apply UI visual theme + independent UX architecture to root html element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    saveTheme(theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-ux', ux);
    saveUxMode(ux);
  }, [ux]);

  // Apply reading typography CSS tokens to root html element
  useEffect(() => {
    const root = document.documentElement;
    const proseFont = READING_FONT_VALUES[typography.font];
    const headingFont =
      typography.headingFont === 'match'
        ? proseFont
        : HEADING_FONT_VALUES[typography.headingFont];
    const uiFont =
      typography.scope === 'global'
        ? proseFont
        : 'var(--mood-ui-font, var(--font-sans))';

    root.style.setProperty('--reading-font', proseFont);
    root.style.setProperty('--heading-font', headingFont);
    root.style.setProperty('--ui-font', uiFont);
    root.style.setProperty('--reading-scale', READING_SIZE_VALUES[typography.size]);
    root.style.setProperty(
      '--reading-weight',
      READING_WEIGHT_VALUES[typography.weight],
    );
    root.style.setProperty(
      '--reading-tracking',
      READING_TRACKING_VALUES[typography.tracking],
    );
    root.style.setProperty(
      '--reading-leading',
      READING_LEADING_VALUES[typography.leading],
    );
    root.style.setProperty(
      '--reading-measure',
      READING_MEASURE_VALUES[typography.measure],
    );
    root.style.setProperty(
      '--workbench-max-width',
      DESKTOP_WIDTH_VALUES[typography.layoutWidth],
    );
    root.style.setProperty('--reading-align', typography.align);

    root.setAttribute('data-typo-font', typography.font);
    root.setAttribute('data-typo-heading', typography.headingFont);
    root.setAttribute('data-typo-scope', typography.scope);
    root.setAttribute('data-typo-size', typography.size);
    root.setAttribute('data-typo-weight', typography.weight);
    root.setAttribute('data-typo-tracking', typography.tracking);
    root.setAttribute('data-typo-leading', typography.leading);
    root.setAttribute('data-typo-measure', typography.measure);
    root.setAttribute('data-layout-width', typography.layoutWidth);
    root.setAttribute('data-typo-align', typography.align);
    saveTypography(typography);
  }, [typography]);

  // Persist progress map to localStorage
  useEffect(() => {
    saveProgressMap(progressMap);
  }, [progressMap]);

  // Sync active suite ID to localStorage and URL hash
  useEffect(() => {
    saveActiveSuiteId(activeSuiteId);
    const desiredHash = `#suite=${activeSuiteId}`;
    if (window.location.hash !== desiredHash) {
      window.history.replaceState(null, '', desiredHash);
    }
  }, [activeSuiteId]);

  // Load suite module dynamically on selection
  useEffect(() => {
    if (suiteCache[activeSuiteId]) {
      setLoadError(null);
      setLoadingSuiteId(null);
      return;
    }

    let cancelled = false;
    setLoadingSuiteId(activeSuiteId);
    setLoadError(null);

    loadSuite(activeSuiteId)
      .then((loaded) => {
        if (cancelled) return;
        setSuiteCache((prev) => ({ ...prev, [activeSuiteId]: loaded }));
        setLoadingSuiteId(null);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        const msg =
          err instanceof Error
            ? err.message
            : 'Failed to load philosophical suite data module.';
        setLoadError(msg);
        setLoadingSuiteId(null);
      });

    return () => {
      cancelled = true;
    };
  }, [activeSuiteId, reloadNonce, suiteCache]);

  // Keyboard Cmd/Ctrl+K toggles Domain Library and Escape closes slide-over drawers
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setScholiaDrawerOpen(false);
        setSuiteDrawerOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSuiteDrawerOpen(false);
        setScholiaDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const activeMeta = useMemo(
    () =>
      SUITE_CATALOG.find((s) => s.id === activeSuiteId) ?? SUITE_CATALOG[0],
    [activeSuiteId],
  );

  const activeSuite = suiteCache[activeSuiteId] ?? null;
  const activeProgress = useMemo(
    () => getSuiteProgress(progressMap, activeSuiteId),
    [progressMap, activeSuiteId],
  );

  const activeSummary = useMemo(
    () => computeSuiteSummary(activeProgress, activeSuite?.questions),
    [activeProgress, activeSuite],
  );

  // Persist cached graded/correct counts for active suite so SuiteRail shows score across reloads
  useEffect(() => {
    if (!activeSuite) return;
    const summary = computeSuiteSummary(activeProgress, activeSuite.questions);
    if (
      activeProgress.cachedCorrectCount !== summary.correctCount ||
      activeProgress.cachedGradedCount !== summary.gradedCount
    ) {
      setProgressMap((prev) => {
        const curr = getSuiteProgress(prev, activeSuite.id);
        return {
          ...prev,
          [activeSuite.id]: {
            ...curr,
            cachedCorrectCount: summary.correctCount,
            cachedGradedCount: summary.gradedCount,
          },
        };
      });
    }
  }, [activeSuite, activeProgress]);

  // Compute known scores for any suites already loaded into cache
  const loadedScores = useMemo(() => {
    const out: Record<string, { correct: number; graded: number }> = {};
    for (const [id, suite] of Object.entries(suiteCache)) {
      const prog = getSuiteProgress(progressMap, id);
      const summary = computeSuiteSummary(prog, suite.questions);
      out[id] = {
        correct: summary.correctCount,
        graded: summary.gradedCount,
      };
    }
    return out;
  }, [suiteCache, progressMap]);

  const handleSelectSuite = useCallback((id: string) => {
    setActiveSuiteId(id);
    setFocusQuestionTarget(null);
    setFocusConceptTarget(null);
    setActiveQuestion(null);
    setExamTierFilter('All');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectAnswer = useCallback(
    (questionId: string, optionIndex: number) => {
      setProgressMap((prev) => {
        const curr = getSuiteProgress(prev, activeSuiteId);
        const nextChecked =
          curr.examMode === 'study'
            ? { ...curr.checkedIds, [questionId]: true }
            : curr.checkedIds;
        return {
          ...prev,
          [activeSuiteId]: {
            ...curr,
            answers: { ...curr.answers, [questionId]: optionIndex },
            checkedIds: nextChecked,
          },
        };
      });
    },
    [activeSuiteId],
  );

  const handleSetExamMode = useCallback(
    (mode: ExamMode) => {
      setProgressMap((prev) => {
        const curr = getSuiteProgress(prev, activeSuiteId);
        return {
          ...prev,
          [activeSuiteId]: {
            ...curr,
            examMode: mode,
          },
        };
      });
    },
    [activeSuiteId],
  );

  const handleSubmitExam = useCallback(() => {
    setProgressMap((prev) => {
      const curr = getSuiteProgress(prev, activeSuiteId);
      const nextChecked = { ...curr.checkedIds };
      for (const qId of Object.keys(curr.answers)) {
        nextChecked[qId] = true;
      }
      return {
        ...prev,
        [activeSuiteId]: {
          ...curr,
          checkedIds: nextChecked,
          examSubmitted: true,
        },
      };
    });
  }, [activeSuiteId]);

  const handleTickTimer = useCallback(() => {
    setProgressMap((prev) => {
      const curr = getSuiteProgress(prev, activeSuiteId);
      return {
        ...prev,
        [activeSuiteId]: {
          ...curr,
          elapsedSeconds: curr.elapsedSeconds + 1,
        },
      };
    });
  }, [activeSuiteId]);

  const handleResetAttempt = useCallback(() => {
    setProgressMap((prev) => {
      const curr = getSuiteProgress(prev, activeSuiteId);
      return {
        ...prev,
        [activeSuiteId]: {
          answers: {},
          checkedIds: {},
          examMode: curr.examMode,
          examSubmitted: false,
          elapsedSeconds: 0,
        },
      };
    });
  }, [activeSuiteId]);

  const handlePracticeTier = useCallback((tier: DifficultyTier) => {
    setExamTierFilter(tier);
    setActiveTab('exam');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleJumpToQuestion = useCallback((questionId: string) => {
    setFocusQuestionTarget({ id: questionId, nonce: Date.now() });
    setActiveTab('exam');
  }, []);

  const handleJumpToConcept = useCallback((conceptId: string) => {
    setFocusConceptTarget({ id: conceptId, nonce: Date.now() });
    setActiveTab('concepts');
  }, []);

  const isDrawerBackdropOpen = suiteDrawerOpen || scholiaDrawerOpen;

  return (
    <div className="codex-shell">
      <div
        className={`drawer-backdrop ${isDrawerBackdropOpen ? 'is-open' : ''}`}
        onClick={() => {
          setSuiteDrawerOpen(false);
          setScholiaDrawerOpen(false);
        }}
        aria-hidden="true"
      />

      <SuiteRail
        currentCodexId="sophos"
        catalog={SUITE_CATALOG}
        activeSuiteId={activeSuiteId}
        progressMap={progressMap}
        loadedScores={loadedScores}
        theme={theme}
        typography={typography}
        isOpen={suiteDrawerOpen}
        onSelectSuite={handleSelectSuite}
        onSelectTheme={setTheme}
        onClose={() => setSuiteDrawerOpen(false)}
      />

      <div className="codex-main-column">
        <TopBar
          currentCodexId="sophos"
          suiteMeta={activeMeta}
          questionTotal={activeSuite?.questions.length ?? activeMeta.questionCount}
          activeTab={activeTab}
          answeredCount={activeSummary.answeredCount}
          sourceCount={activeSuite?.primarySources.length ?? 0}
          theme={theme}
          onSelectTheme={setTheme}
          ux={ux}
          onSelectUx={setUx}
          typography={typography}
          onChangeTypography={setTypography}
          onSelectTab={setActiveTab}
          onOpenSuiteRail={() => {
            setScholiaDrawerOpen(false);
            setSuiteDrawerOpen(true);
          }}
          onOpenScholiaRail={() => {
            setSuiteDrawerOpen(false);
            setScholiaDrawerOpen(true);
          }}
        />

        <main className="codex-workbench">
          {loadError ? (
            <SuiteErrorView
              suiteMeta={activeMeta}
              errorMessage={loadError}
              onRetry={() => setReloadNonce((n) => n + 1)}
            />
          ) : loadingSuiteId === activeSuiteId || !activeSuite ? (
            <SuiteLoadingView suiteMeta={activeMeta} />
          ) : (
            <>
              <SuiteHeader
                suite={activeSuite}
                answeredCount={activeSummary.answeredCount}
                gradedCount={activeSummary.gradedCount}
                correctCount={activeSummary.correctCount}
                activeTab={activeTab}
                onJumpToExam={() => setActiveTab('exam')}
              />

              {activeTab === 'concepts' && (
                <ConceptsLadderView
                  suite={activeSuite}
                  focusConceptTarget={focusConceptTarget}
                  onPracticeTier={handlePracticeTier}
                  onJumpToExam={() => setActiveTab('exam')}
                  onJumpToSuite={handleSelectSuite}
                />
              )}

              {activeTab === 'chains' && (
                <ChainsArgumentsView
                  suite={activeSuite}
                  onJumpToConcept={handleJumpToConcept}
                />
              )}

              {activeTab === 'operational' && (
                <OperationalDeepDiveView suite={activeSuite} />
              )}

              {activeTab === 'patterns' && (
                <PatternsDistractorsView
                  suite={activeSuite}
                  onJumpToSuite={handleSelectSuite}
                  onJumpToConcept={handleJumpToConcept}
                />
              )}

              {activeTab === 'argue' && (
                <ArgueTeachView suite={activeSuite} />
              )}

              {activeTab === 'exam' && (
                <MasteryExamView
                  suite={activeSuite}
                  progress={activeProgress}
                  initialTierFilter={examTierFilter}
                  focusQuestionTarget={focusQuestionTarget}
                  onSelectAnswer={handleSelectAnswer}
                  onSetMode={handleSetExamMode}
                  onSubmitExam={handleSubmitExam}
                  onTickTimer={handleTickTimer}
                  onResetAttempt={handleResetAttempt}
                  onActiveQuestionChange={setActiveQuestion}
                />
              )}

              <footer className="codex-ecosystem-footer" aria-label="Connected Codex Network">
                <div className="codex-eco-header">
                  <span className="codex-eco-eyebrow">Connected Codex Ecosystem</span>
                  <span className="codex-eco-sub">Jump directly between all 4 Codex studios &amp; primary libraries with your display settings preserved</span>
                </div>
                <div className="codex-eco-grid">
                  {CODEX_NETWORK.map((entry) => {
                    const isCurrent = entry.id === 'sophos';
                    const href = buildCodexHref(entry, theme, typography, ux);
                    return isCurrent ? (
                      <div key={entry.id} className="codex-eco-card is-current">
                        <div className="codex-eco-top">
                          <span className="codex-eco-name">{entry.name}</span>
                          <span className="codex-network-badge">Current Studio</span>
                        </div>
                        <div className="codex-eco-meta">{entry.coverage}</div>
                        <div className="codex-eco-desc">{entry.tagline}</div>
                      </div>
                    ) : (
                      <a key={entry.id} href={href} className="codex-eco-card">
                        <div className="codex-eco-top">
                          <span className="codex-eco-name">{entry.name}</span>
                          <span className="codex-eco-open">Open Portal →</span>
                        </div>
                        <div className="codex-eco-meta">{entry.coverage}</div>
                        <div className="codex-eco-desc">{entry.tagline}</div>
                      </a>
                    );
                  })}
                </div>
                <div className="codex-eco-libs-header">Neuroscience, Primary Books &amp; Connected Libraries</div>
                <div className="codex-eco-libs-grid">
                  {COMPANION_LIBRARIES.map((lib) => (
                    <a
                      key={lib.id}
                      href={lib.url}
                      target="_blank"
                      rel="noreferrer"
                      className="codex-eco-card"
                    >
                      <div className="codex-eco-top">
                        <span className="codex-eco-name">{lib.name}</span>
                        <span className="codex-eco-open">{lib.access} ↗</span>
                      </div>
                      <div className="codex-eco-meta">{lib.coverage}</div>
                      <div className="codex-eco-desc">{lib.tagline}</div>
                    </a>
                  ))}
                </div>
              </footer>
            </>
          )}
        </main>
      </div>

      <ScholiaRail
        suite={activeSuite}
        activeTab={activeTab}
        progress={activeProgress}
        activeQuestion={activeQuestion}
        isOpen={scholiaDrawerOpen}
        onClose={() => setScholiaDrawerOpen(false)}
        onJumpToQuestion={handleJumpToQuestion}
      />
    </div>
  );
}

export default App;
