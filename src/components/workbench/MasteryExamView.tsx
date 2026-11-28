import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  GraduationCap,
  Pause,
  Play,
  RotateCcw,
  Search,
  Send,
  X,
  XCircle,
} from 'lucide-react';
import { RichText } from '../RichText';
import type {
  DifficultyTier,
  ExamQuestion,
  PhilosophySuite,
} from '../../types/philosophy';
import {
  TIERS,
  buildSubfieldOptions,
  formatElapsed,
  getTierPillClass,
  matchesSubfield,
  resolveSubfieldLabel,
  type ExamMode,
  type SuiteProgress,
} from '../../utils/storage';

interface MasteryExamViewProps {
  suite: PhilosophySuite;
  progress: SuiteProgress;
  initialTierFilter?: 'All' | DifficultyTier;
  focusQuestionTarget: { id: string; nonce: number } | null;
  onSelectAnswer: (questionId: string, optionIndex: number) => void;
  onSetMode: (mode: ExamMode) => void;
  onSubmitExam: () => void;
  onTickTimer: () => void;
  onResetAttempt: () => void;
  onActiveQuestionChange: (question: ExamQuestion | null) => void;
}

type StatusFilter = 'all' | 'unanswered' | 'missed';
type DisplayLayout = 'focus' | 'ledger';
type ExamSetId = 'set-1' | 'set-2' | 'set-3' | 'set-4' | 'set-5' | 'all';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

const EXAM_SET_DEFS: {
  id: ExamSetId;
  label: string;
  min: number;
  max: number;
}[] = [
  { id: 'set-1', label: 'Set I: 1–50', min: 1, max: 50 },
  { id: 'set-2', label: 'Set II: 51–100', min: 51, max: 100 },
  { id: 'set-3', label: 'Set III: 101–150', min: 101, max: 150 },
  { id: 'set-4', label: 'Set IV: 151–200', min: 151, max: 200 },
  { id: 'set-5', label: 'Set V: 201–250', min: 201, max: 250 },
  { id: 'all', label: 'All 250', min: 1, max: 9999 },
];

export function MasteryExamView({
  suite,
  progress,
  initialTierFilter = 'All',
  focusQuestionTarget,
  onSelectAnswer,
  onSetMode,
  onSubmitExam,
  onTickTimer,
  onResetAttempt,
  onActiveQuestionChange,
}: MasteryExamViewProps) {
  const [examSet, setExamSet] = useState<ExamSetId>('set-1');
  const [examQuery, setExamQuery] = useState('');
  const [subfieldFilter, setSubfieldFilter] = useState<string>('All');
  const [tierFilter, setTierFilter] = useState<'All' | DifficultyTier>(
    initialTierFilter,
  );
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [layout, setLayout] = useState<DisplayLayout>('focus');
  const [ledgerLimit, setLedgerLimit] = useState(50);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const subfieldOptions = useMemo(() => buildSubfieldOptions(suite), [suite]);

  const availableSets = useMemo(() => {
    const total = suite.questions.length;
    if (total <= 50) {
      return [
        { id: 'set-1' as const, label: `Set I: 1–${total}`, min: 1, max: 50 },
      ];
    }
    return EXAM_SET_DEFS.filter(
      (s) => s.id === 'all' || s.min <= total,
    ).map((s) =>
      s.id === 'all' ? { ...s, label: `All ${total}` } : s,
    );
  }, [suite.questions.length]);

  // Sync external tier filter trigger (e.g., from Progression Ladder "Drill Basic")
  useEffect(() => {
    setTierFilter(initialTierFilter);
    setStatusFilter('all');
    setSubfieldFilter('All');
    setExamQuery('');
    setExamSet(
      initialTierFilter !== 'All' && suite.questions.length > 50
        ? 'all'
        : 'set-1',
    );
    setLedgerLimit(50);
    setCurrentIdx(0);
  }, [initialTierFilter, suite.id, suite.questions.length]);

  // Auto-start timer when entering Timed Exam mode if not yet submitted
  useEffect(() => {
    if (progress.examMode === 'exam' && !progress.examSubmitted) {
      setTimerRunning(true);
    } else {
      setTimerRunning(false);
    }
  }, [progress.examMode, progress.examSubmitted]);

  useEffect(() => {
    if (!timerRunning || progress.examMode !== 'exam' || progress.examSubmitted) {
      return;
    }
    const id = window.setInterval(() => {
      onTickTimer();
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, progress.examMode, progress.examSubmitted, onTickTimer]);

  const isQuestionGraded = (q: ExamQuestion) =>
    progress.answers[q.id] !== undefined &&
    (progress.examSubmitted || Boolean(progress.checkedIds[q.id]));

  const activeSetRange = useMemo(
    () =>
      availableSets.find((s) => s.id === examSet) ?? availableSets[0],
    [availableSets, examSet],
  );

  const questionsInSet = useMemo(() => {
    if (!activeSetRange || activeSetRange.id === 'all') return suite.questions;
    return suite.questions.filter(
      (q) => q.number >= activeSetRange.min && q.number <= activeSetRange.max,
    );
  }, [suite.questions, activeSetRange]);

  const filteredQuestions = useMemo(() => {
    const qLower = examQuery.trim().toLowerCase();
    return questionsInSet.filter((q) => {
      if (
        subfieldFilter !== 'All' &&
        !matchesSubfield(subfieldFilter, q.subfield, suite.subfields)
      ) {
        return false;
      }
      if (tierFilter !== 'All' && q.tier !== tierFilter) return false;
      const ans = progress.answers[q.id];
      const graded = isQuestionGraded(q);
      if (statusFilter === 'unanswered' && ans !== undefined) return false;
      if (
        statusFilter === 'missed' &&
        !(graded && ans !== undefined && ans !== q.correctIndex)
      ) {
        return false;
      }
      if (!qLower) return true;
      return (
        q.topic.toLowerCase().includes(qLower) ||
        q.stem.toLowerCase().includes(qLower) ||
        q.sourceAnchor.toLowerCase().includes(qLower) ||
        String(q.number) === qLower ||
        `q${q.number}` === qLower
      );
    });
  }, [
    questionsInSet,
    suite.subfields,
    subfieldFilter,
    tierFilter,
    statusFilter,
    examQuery,
    progress,
  ]);

  // Handle jump from ScholiaRail missed items
  useEffect(() => {
    if (!focusQuestionTarget) return;
    const targetQuestion = suite.questions.find(
      (q) => q.id === focusQuestionTarget.id,
    );
    if (!targetQuestion) return;

    const targetSet =
      availableSets.find(
        (s) =>
          s.id !== 'all' &&
          targetQuestion.number >= s.min &&
          targetQuestion.number <= s.max,
      ) ?? availableSets[0];

    setExamSet(targetSet.id);
    setSubfieldFilter('All');
    setTierFilter('All');
    setStatusFilter('all');
    const indexInSet = suite.questions
      .filter((q) => q.number >= targetSet.min && q.number <= targetSet.max)
      .findIndex((q) => q.id === focusQuestionTarget.id);
    setCurrentIdx(Math.max(0, indexInSet));
    setLayout('focus');
  }, [focusQuestionTarget, availableSets, suite.questions]);

  const clampedIdx = Math.min(
    currentIdx,
    Math.max(0, filteredQuestions.length - 1),
  );
  const currentQuestion = filteredQuestions[clampedIdx] ?? null;

  useEffect(() => {
    onActiveQuestionChange(currentQuestion);
  }, [currentQuestion, onActiveQuestionChange]);

  // Keyboard navigation in Single Question Focus mode
  useEffect(() => {
    if (layout !== 'focus' || !currentQuestion) return;
    const handler = (e: globalThis.KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setCurrentIdx((prev) =>
          Math.min(filteredQuestions.length - 1, prev + 1),
        );
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setCurrentIdx((prev) => Math.max(0, prev - 1));
      } else if (['1', '2', '3', '4'].includes(e.key)) {
        const optIdx = Number(e.key) - 1;
        const locked =
          progress.examMode === 'exam' && progress.examSubmitted;
        if (!locked) {
          onSelectAnswer(currentQuestion.id, optIdx);
        }
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [
    layout,
    currentQuestion,
    filteredQuestions.length,
    progress.examMode,
    progress.examSubmitted,
    onSelectAnswer,
  ]);

  // Compute telemetry & per-tier stats scoped to active set (+ suite-wide totals)
  const stats = useMemo(() => {
    let answered = 0;
    let graded = 0;
    let correct = 0;
    let missed = 0;
    const byTier: Record<
      DifficultyTier,
      { total: number; graded: number; correct: number }
    > = {
      Basic: { total: 0, graded: 0, correct: 0 },
      Intermediate: { total: 0, graded: 0, correct: 0 },
      Advanced: { total: 0, graded: 0, correct: 0 },
      Expert: { total: 0, graded: 0, correct: 0 },
    };

    for (const q of questionsInSet) {
      byTier[q.tier].total += 1;
      const ans = progress.answers[q.id];
      if (ans !== undefined) answered += 1;
      if (isQuestionGraded(q)) {
        graded += 1;
        byTier[q.tier].graded += 1;
        if (ans === q.correctIndex) {
          correct += 1;
          byTier[q.tier].correct += 1;
        } else {
          missed += 1;
        }
      }
    }

    let suiteAnswered = 0;
    let suiteMissed = 0;
    for (const q of suite.questions) {
      const ans = progress.answers[q.id];
      if (ans !== undefined) {
        suiteAnswered += 1;
        if (isQuestionGraded(q) && ans !== q.correctIndex) {
          suiteMissed += 1;
        }
      }
    }

    return {
      answered,
      graded,
      correct,
      missed,
      byTier,
      suiteAnswered,
      suiteMissed,
    };
  }, [questionsInSet, suite.questions, progress]);

  const renderQuestionBlock = (q: ExamQuestion) => {
    const selected = progress.answers[q.id];
    const graded = isQuestionGraded(q);
    const isCorrect = graded && selected === q.correctIndex;
    const locked = progress.examMode === 'exam' && progress.examSubmitted;
    const subfieldName = resolveSubfieldLabel(q.subfield, suite.subfields);

    return (
      <article key={q.id} className="question-panel">
        <div className="question-meta">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <span className="ledger-pill font-mono tabular">
              Q{String(q.number).padStart(2, '0')} / {suite.questions.length}
            </span>
            <span className={getTierPillClass(q.tier)}>{q.tier}</span>
            {subfieldName && (
              <span className="ledger-pill">{subfieldName}</span>
            )}
            <span
              style={{
                fontSize: '0.8125rem',
                fontWeight: 600,
                color: 'var(--ink-secondary)',
              }}
            >
              {q.topic}
            </span>
          </div>

          {graded && (
            <span
              className={`ledger-pill ${isCorrect ? 'is-valid' : 'is-danger'}`}
            >
              {isCorrect ? (
                <>
                  <CheckCircle2 size={13} strokeWidth={1.8} aria-hidden="true" />
                  <span>Correct</span>
                </>
              ) : (
                <>
                  <XCircle size={13} strokeWidth={1.8} aria-hidden="true" />
                  <span>Missed</span>
                </>
              )}
            </span>
          )}
        </div>

        <p className="question-stem">
          <RichText text={q.stem} />
        </p>

        <div
          className="options-list"
          role="radiogroup"
          aria-label={`Options for question ${q.number}`}
        >
          {q.options.map((optText, optIdx) => {
            const isSelected = selected === optIdx;
            const isOptionCorrect = optIdx === q.correctIndex;

            let stateClass = '';
            if (graded) {
              if (isOptionCorrect) {
                stateClass = 'is-correct';
              } else if (isSelected) {
                stateClass = 'is-wrong';
              }
            } else if (isSelected) {
              stateClass = 'is-selected';
            }

            return (
              <button
                key={optIdx}
                type="button"
                role="radio"
                data-option-index={optIdx}
                aria-checked={isSelected}
                disabled={locked}
                className={`option-btn ${stateClass}`}
                onClick={() => onSelectAnswer(q.id, optIdx)}
              >
                <span className="option-letter">
                  {OPTION_LETTERS[optIdx]}
                </span>
                <span className="measure">
                  <RichText text={optText} />
                </span>
                {graded && isOptionCorrect && (
                  <CheckCircle2
                    size={17}
                    strokeWidth={1.8}
                    style={{ color: 'var(--accent-valid)', marginTop: 2 }}
                    aria-hidden="true"
                  />
                )}
                {graded && isSelected && !isOptionCorrect && (
                  <XCircle
                    size={17}
                    strokeWidth={1.8}
                    style={{ color: 'var(--accent-danger)', marginTop: 2 }}
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        {graded && (
          <div className="analysis-block">
            <div className="analysis-correct">
              <div className="analysis-correct-head">
                <CheckCircle2 size={15} strokeWidth={1.9} aria-hidden="true" />
                <span>
                  Correct Answer ({OPTION_LETTERS[q.correctIndex]}) — Justification
                </span>
              </div>
              <p
                className="measure"
                style={{
                  fontSize: 'calc(0.885rem * var(--reading-scale, 1))',
                  color: 'var(--ink-primary)',
                }}
              >
                <RichText text={q.correctExplanation} />
              </p>
              <div
                style={{
                  marginTop: 8,
                  fontSize: '0.77rem',
                  color: 'var(--ink-secondary)',
                }}
              >
                <strong>Source anchor:</strong> {q.sourceAnchor}
              </div>

              {q.teachingTakeaway && (
                <div className="teaching-takeaway-block">
                  <div className="teaching-takeaway-head">
                    <GraduationCap
                      size={13}
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                    <span>How to Explain &amp; Remember</span>
                  </div>
                  <p
                    className="measure"
                    style={{
                      fontSize: 'calc(0.84rem * var(--reading-scale, 1))',
                      color: 'var(--ink-primary)',
                    }}
                  >
                    <RichText text={q.teachingTakeaway} />
                  </p>
                </div>
              )}
            </div>

            <div className="field-label" style={{ marginBottom: 8 }}>
              Distractor Analysis (Why Each Wrong Option Fails)
            </div>

            <div className="distractor-table">
              {[0, 1, 2, 3]
                .filter((idx) => idx !== q.correctIndex)
                .map((wrongIdx) => {
                  const detail = q.distractorAnalysis[wrongIdx];
                  const wasChosen = selected === wrongIdx;

                  return (
                    <div
                      key={wrongIdx}
                      data-distractor-index={wrongIdx}
                      className={`distractor-row ${wasChosen ? 'is-chosen-trap' : ''}`}
                    >
                      <div className="distractor-row-head">
                        <span className="ledger-pill font-mono tabular">
                          Option {OPTION_LETTERS[wrongIdx]}
                        </span>
                        <span
                          style={{
                            fontSize: '0.84rem',
                            fontWeight: 700,
                            color: 'var(--ink-primary)',
                          }}
                        >
                          {detail?.trapName ?? 'Conceptual Distractor'}
                        </span>
                        {wasChosen && (
                          <span className="ledger-pill is-danger">
                            <AlertTriangle
                              size={12}
                              strokeWidth={1.8}
                              aria-hidden="true"
                            />
                            <span>Your selection</span>
                          </span>
                        )}
                      </div>

                      {detail ? (
                        <div
                          style={{
                            display: 'grid',
                            gap: 5,
                            fontSize: 'calc(0.835rem * var(--reading-scale, 1))',
                            lineHeight: 'var(--reading-leading, 1.54)',
                            maxWidth: 'var(--reading-measure, 66ch)',
                          }}
                        >
                          <p style={{ color: 'var(--ink-secondary)' }}>
                            <strong>Why tempting:</strong>{' '}
                            <RichText text={detail.whyTempting} />
                          </p>
                          <p style={{ color: 'var(--ink-primary)' }}>
                            <strong>Refutation:</strong>{' '}
                            <RichText text={detail.refutation} />
                          </p>
                        </div>
                      ) : (
                        <p
                          style={{
                            fontSize: '0.82rem',
                            color: 'var(--ink-muted)',
                          }}
                        >
                          Incorrect option under canonical textual criteria.
                        </p>
                      )}
                    </div>
                  );
                })}
            </div>
          </div>
        )}
      </article>
    );
  };

  const accuracyPct =
    stats.graded > 0 ? Math.round((stats.correct / stats.graded) * 100) : null;

  const visibleLedgerQuestions =
    layout === 'ledger'
      ? filteredQuestions.slice(0, ledgerLimit)
      : filteredQuestions;

  return (
    <div>
      {/* Exam Controls Toolbar */}
      <section className="exam-toolbar" aria-label="Exam and Study Controls">
        <div className="exam-toolbar-row">
          <div
            className="filter-row"
            role="group"
            aria-label="Assessment mode"
          >
            <button
              type="button"
              className={`filter-pill ${progress.examMode === 'study' ? 'is-active' : ''}`}
              onClick={() => onSetMode('study')}
            >
              Untimed Study Mode (Instant Grading)
            </button>
            <button
              type="button"
              className={`filter-pill ${progress.examMode === 'exam' ? 'is-active' : ''}`}
              onClick={() => onSetMode('exam')}
            >
              Timed Exam Mode (Grade on Submit)
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {progress.examMode === 'exam' && (
              <>
                <span className="exam-timer" aria-label="Elapsed exam time">
                  <Clock size={14} strokeWidth={1.8} aria-hidden="true" />
                  <span>{formatElapsed(progress.elapsedSeconds)}</span>
                </span>
                {!progress.examSubmitted && (
                  <>
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => setTimerRunning((r) => !r)}
                      aria-label={timerRunning ? 'Pause timer' : 'Resume timer'}
                    >
                      {timerRunning ? (
                        <Pause size={13} strokeWidth={1.8} />
                      ) : (
                        <Play size={13} strokeWidth={1.8} />
                      )}
                    </button>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={onSubmitExam}
                      disabled={stats.answered === 0}
                    >
                      <Send size={13} strokeWidth={1.8} aria-hidden="true" />
                      <span>
                        Submit Exam ({stats.answered}/{suite.questions.length})
                      </span>
                    </button>
                  </>
                )}
              </>
            )}

            {!confirmReset ? (
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => setConfirmReset(true)}
                disabled={stats.answered === 0 && progress.elapsedSeconds === 0}
              >
                <RotateCcw size={13} strokeWidth={1.8} aria-hidden="true" />
                <span>Reset</span>
              </button>
            ) : (
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={() => {
                    onResetAttempt();
                    setConfirmReset(false);
                    setCurrentIdx(0);
                  }}
                >
                  Confirm Reset
                </button>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => setConfirmReset(false)}
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Question Bank Search */}
        <div className="workbench-search-wrap">
          <Search
            size={14}
            strokeWidth={1.8}
            className="workbench-search-icon"
            aria-hidden="true"
          />
          <input
            type="search"
            value={examQuery}
            onChange={(e) => {
              setExamQuery(e.target.value);
              setCurrentIdx(0);
              setLedgerLimit(50);
            }}
            placeholder={`Search topics, stems, sources, or Q# inside ${activeSetRange?.label ?? 'set'}...`}
            aria-label="Search exam questions"
            className="workbench-search-input"
          />
          {examQuery && (
            <button
              type="button"
              className="workbench-search-clear"
              onClick={() => {
                setExamQuery('');
                setCurrentIdx(0);
              }}
              aria-label="Clear question search"
            >
              <X size={13} strokeWidth={1.8} />
            </button>
          )}
        </div>

        {/* Exam Set Selector (5 Sets x 50 Qs + All 250) */}
        {availableSets.length > 1 && (
          <div className="exam-toolbar-row">
            <div
              className="filter-row"
              role="group"
              aria-label="Select exam question set"
            >
              {availableSets.map((setDef) => (
                <button
                  key={setDef.id}
                  type="button"
                  className={`filter-pill tabular ${examSet === setDef.id ? 'is-active' : ''}`}
                  onClick={() => {
                    setExamSet(setDef.id);
                    setCurrentIdx(0);
                    setLedgerLimit(50);
                  }}
                >
                  {setDef.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Subfield Filter */}
        {subfieldOptions.length > 0 && (
          <div className="exam-toolbar-row">
            <div
              className="filter-row"
              role="group"
              aria-label="Filter questions by subfield"
            >
              <button
                type="button"
                className={`filter-pill ${subfieldFilter === 'All' ? 'is-active' : ''}`}
                onClick={() => {
                  setSubfieldFilter('All');
                  setCurrentIdx(0);
                  setLedgerLimit(50);
                }}
              >
                All Subfields
              </button>
              {subfieldOptions.map((sf) => (
                <button
                  key={sf.id}
                  type="button"
                  className={`filter-pill ${subfieldFilter === sf.id ? 'is-active' : ''}`}
                  onClick={() => {
                    setSubfieldFilter(sf.id);
                    setCurrentIdx(0);
                    setLedgerLimit(50);
                  }}
                >
                  {sf.name}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="exam-toolbar-row">
          <div
            className="filter-row"
            role="group"
            aria-label="Filter questions by difficulty tier"
          >
            <button
              type="button"
              className={`filter-pill tabular ${tierFilter === 'All' ? 'is-active' : ''}`}
              onClick={() => {
                setTierFilter('All');
                setCurrentIdx(0);
                setLedgerLimit(50);
              }}
            >
              All Tiers ({questionsInSet.length})
            </button>
            {TIERS.map((tier) => (
              <button
                key={tier}
                type="button"
                className={`filter-pill tabular ${tierFilter === tier ? 'is-active' : ''}`}
                onClick={() => {
                  setTierFilter(tier);
                  setCurrentIdx(0);
                  setLedgerLimit(50);
                }}
              >
                {tier} ({stats.byTier[tier].total})
              </button>
            ))}
          </div>

          <div
            className="filter-row"
            role="group"
            aria-label="Filter by completion status"
          >
            <button
              type="button"
              className={`filter-pill ${statusFilter === 'all' ? 'is-active' : ''}`}
              onClick={() => {
                setStatusFilter('all');
                setCurrentIdx(0);
                setLedgerLimit(50);
              }}
            >
              All
            </button>
            <button
              type="button"
              className={`filter-pill tabular ${statusFilter === 'unanswered' ? 'is-active' : ''}`}
              onClick={() => {
                setStatusFilter('unanswered');
                setCurrentIdx(0);
                setLedgerLimit(50);
              }}
            >
              Unanswered ({questionsInSet.length - stats.answered})
            </button>
            <button
              type="button"
              className={`filter-pill tabular ${statusFilter === 'missed' ? 'is-active' : ''}`}
              onClick={() => {
                if (stats.missed === 0 && stats.suiteMissed > 0) {
                  setExamSet('all');
                }
                setStatusFilter('missed');
                setCurrentIdx(0);
                setLedgerLimit(50);
              }}
            >
              Missed Review ({stats.missed})
            </button>
          </div>
        </div>

        <div className="exam-toolbar-row">
          <div className="exam-telemetry tabular">
            <span>
              <strong>Set Answered:</strong> {stats.answered}/
              {questionsInSet.length}
            </span>
            <span>
              <strong>Suite:</strong> {stats.suiteAnswered}/
              {suite.questions.length}
            </span>
            <span>
              <strong>Graded:</strong> {stats.graded}/{questionsInSet.length}
            </span>
            <span>
              <strong>Score:</strong>{' '}
              {accuracyPct !== null
                ? `${stats.correct}/${stats.graded} (${accuracyPct}%)`
                : 'Pending'}
            </span>
            <span>
              <strong>In View:</strong> {filteredQuestions.length}
            </span>
          </div>

          <div className="filter-row" role="group" aria-label="Question layout">
            <button
              type="button"
              className={`filter-pill ${layout === 'focus' ? 'is-active' : ''}`}
              onClick={() => setLayout('focus')}
            >
              Single Focus
            </button>
            <button
              type="button"
              className={`filter-pill ${layout === 'ledger' ? 'is-active' : ''}`}
              onClick={() => setLayout('ledger')}
            >
              Continuous Ledger
            </button>
          </div>
        </div>
      </section>

      {/* Tier Mastery Breakdown */}
      <div className="tier-breakdown" aria-label="Tier Mastery Breakdown">
        {TIERS.map((tier) => {
          const info = stats.byTier[tier];
          const pct =
            info.graded > 0
              ? `${Math.round((info.correct / info.graded) * 100)}%`
              : '—';
          return (
            <div key={tier} className="tier-stat">
              <span className="tier-stat-name">{tier}</span>
              <span className="tier-stat-val">
                {info.correct}/{info.total} · {pct}
              </span>
            </div>
          );
        })}
      </div>

      {/* 50-Cell Navigator Matrix (per active set) */}
      {filteredQuestions.length > 0 && layout === 'focus' && (
        <div
          className="question-matrix"
          role="navigation"
          aria-label="Question navigator"
        >
          {filteredQuestions.map((q, idx) => {
            const ans = progress.answers[q.id];
            const graded = isQuestionGraded(q);
            const isCurr = idx === clampedIdx;
            let cls = '';
            if (graded) {
              cls = ans === q.correctIndex ? 'is-correct' : 'is-wrong';
            } else if (ans !== undefined) {
              cls = 'is-answered';
            }
            return (
              <button
                key={q.id}
                type="button"
                className={`q-cell ${cls} ${isCurr ? 'is-current' : ''}`}
                onClick={() => setCurrentIdx(idx)}
                aria-label={`Question ${q.number}`}
                aria-current={isCurr ? 'step' : undefined}
              >
                {q.number}
              </button>
            );
          })}
        </div>
      )}

      {/* Question Display */}
      {filteredQuestions.length === 0 ? (
        <div className="surface-panel">
          <h2 className="concept-title" style={{ marginBottom: 6 }}>
            No questions match the current filter
          </h2>
          <p className="section-desc">
            {statusFilter === 'missed'
              ? 'You currently have zero missed graded questions in this view.'
              : 'Adjust the set, subfield, difficulty, or status filter above to continue.'}
          </p>
        </div>
      ) : layout === 'focus' && currentQuestion ? (
        <div>
          {renderQuestionBlock(currentQuestion)}

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginTop: 14,
              gap: 10,
              flexWrap: 'wrap',
            }}
          >
            <button
              type="button"
              className="btn"
              disabled={clampedIdx === 0}
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
            >
              <ChevronLeft size={15} strokeWidth={1.8} aria-hidden="true" />
              <span>Previous</span>
            </button>

            <span
              className="font-mono tabular"
              style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}
            >
              Item {clampedIdx + 1} of {filteredQuestions.length} (Keys 1–4 to
              answer, ←/→ to step)
            </span>

            <button
              type="button"
              className="btn"
              disabled={clampedIdx >= filteredQuestions.length - 1}
              onClick={() =>
                setCurrentIdx((i) =>
                  Math.min(filteredQuestions.length - 1, i + 1),
                )
              }
            >
              <span>Next</span>
              <ChevronRight size={15} strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : (
        <div className="surface-stack">
          {visibleLedgerQuestions.map((q) => renderQuestionBlock(q))}

          {visibleLedgerQuestions.length < filteredQuestions.length && (
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: 6 }}>
              <button
                type="button"
                className="btn"
                onClick={() => setLedgerLimit((n) => n + 50)}
              >
                Load 50 More ({visibleLedgerQuestions.length} of{' '}
                {filteredQuestions.length} shown)
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
