import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Pause,
  Play,
  RotateCcw,
  Send,
  XCircle,
} from 'lucide-react';
import type {
  DifficultyTier,
  ExamQuestion,
  PhilosophySuite,
} from '../../types/philosophy';
import {
  TIERS,
  formatElapsed,
  getTierPillClass,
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

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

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
  const [tierFilter, setTierFilter] = useState<'All' | DifficultyTier>(
    initialTierFilter,
  );
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [layout, setLayout] = useState<DisplayLayout>('focus');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  // Sync external tier filter trigger (e.g., from Progression Ladder "Drill Basic")
  useEffect(() => {
    setTierFilter(initialTierFilter);
    setStatusFilter('all');
    setCurrentIdx(0);
  }, [initialTierFilter, suite.id]);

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

  const filteredQuestions = useMemo(() => {
    return suite.questions.filter((q) => {
      if (tierFilter !== 'All' && q.tier !== tierFilter) return false;
      const ans = progress.answers[q.id];
      const graded = isQuestionGraded(q);
      if (statusFilter === 'unanswered') return ans === undefined;
      if (statusFilter === 'missed') {
        return graded && ans !== undefined && ans !== q.correctIndex;
      }
      return true;
    });
  }, [suite.questions, tierFilter, statusFilter, progress]);

  // Handle jump from ScholiaRail missed items
  useEffect(() => {
    if (!focusQuestionTarget) return;
    const foundIdx = filteredQuestions.findIndex(
      (q) => q.id === focusQuestionTarget.id,
    );
    if (foundIdx >= 0) {
      setCurrentIdx(foundIdx);
      setLayout('focus');
    } else {
      const allIdx = suite.questions.findIndex(
        (q) => q.id === focusQuestionTarget.id,
      );
      if (allIdx >= 0) {
        setTierFilter('All');
        setStatusFilter('all');
        setCurrentIdx(allIdx);
        setLayout('focus');
      }
    }
  }, [focusQuestionTarget]);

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

  // Compute telemetry & per-tier stats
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

    for (const q of suite.questions) {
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
    return { answered, graded, correct, missed, byTier };
  }, [suite.questions, progress]);

  const renderQuestionBlock = (q: ExamQuestion) => {
    const selected = progress.answers[q.id];
    const graded = isQuestionGraded(q);
    const isCorrect = graded && selected === q.correctIndex;
    const locked = progress.examMode === 'exam' && progress.examSubmitted;

    return (
      <article key={q.id} className="question-panel">
        <div className="question-meta">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span className="ledger-pill font-mono tabular">
              Q{String(q.number).padStart(2, '0')} / {suite.questions.length}
            </span>
            <span className={getTierPillClass(q.tier)}>{q.tier}</span>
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

        <p className="question-stem">{q.stem}</p>

        <div className="options-list" role="radiogroup" aria-label={`Options for question ${q.number}`}>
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
                aria-checked={isSelected}
                disabled={locked}
                className={`option-btn ${stateClass}`}
                onClick={() => onSelectAnswer(q.id, optIdx)}
              >
                <span className="option-letter">
                  {OPTION_LETTERS[optIdx]}
                </span>
                <span className="measure">{optText}</span>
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
                  fontSize: '0.885rem',
                  lineHeight: 1.58,
                  color: 'var(--ink-primary)',
                }}
              >
                {q.correctExplanation}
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
                            fontSize: '0.835rem',
                            lineHeight: 1.52,
                            maxWidth: '66ch',
                          }}
                        >
                          <p style={{ color: 'var(--ink-secondary)' }}>
                            <strong>Why tempting:</strong> {detail.whyTempting}
                          </p>
                          <p style={{ color: 'var(--ink-primary)' }}>
                            <strong>Refutation:</strong> {detail.refutation}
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
                      <span>Submit Exam ({stats.answered}/50)</span>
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
              }}
            >
              All Tiers ({suite.questions.length})
            </button>
            {TIERS.map((tier) => (
              <button
                key={tier}
                type="button"
                className={`filter-pill tabular ${tierFilter === tier ? 'is-active' : ''}`}
                onClick={() => {
                  setTierFilter(tier);
                  setCurrentIdx(0);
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
              }}
            >
              Unanswered ({suite.questions.length - stats.answered})
            </button>
            <button
              type="button"
              className={`filter-pill tabular ${statusFilter === 'missed' ? 'is-active' : ''}`}
              onClick={() => {
                setStatusFilter('missed');
                setCurrentIdx(0);
              }}
            >
              Missed Review ({stats.missed})
            </button>
          </div>
        </div>

        <div className="exam-toolbar-row">
          <div className="exam-telemetry tabular">
            <span>
              <strong>Answered:</strong> {stats.answered}/{suite.questions.length}
            </span>
            <span>
              <strong>Graded:</strong> {stats.graded}/{suite.questions.length}
            </span>
            <span>
              <strong>Score:</strong>{' '}
              {accuracyPct !== null
                ? `${stats.correct}/${stats.graded} (${accuracyPct}%)`
                : 'Pending'}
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

      {/* 50-Cell Navigator Matrix */}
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
              : 'Adjust the difficulty or status filter above to continue.'}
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
          {filteredQuestions.map((q) => renderQuestionBlock(q))}
        </div>
      )}
    </div>
  );
}
