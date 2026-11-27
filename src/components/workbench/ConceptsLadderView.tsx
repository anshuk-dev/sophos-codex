import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookMarked,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import type { DifficultyTier, PhilosophySuite } from '../../types/philosophy';
import { TIERS, getTierPillClass } from '../../utils/storage';

interface ConceptsLadderViewProps {
  suite: PhilosophySuite;
  onPracticeTier: (tier: DifficultyTier) => void;
  onJumpToExam: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export function ConceptsLadderView({
  suite,
  onPracticeTier,
  onJumpToExam,
}: ConceptsLadderViewProps) {
  const [selectedTier, setSelectedTier] = useState<'All' | DifficultyTier>('All');
  const [specimenChoice, setSpecimenChoice] = useState<number | null>(null);

  useEffect(() => {
    setSpecimenChoice(null);
  }, [suite.id]);

  const specimenQuestion = useMemo(() => {
    return (
      suite.questions.find((q) => q.tier === 'Expert') ??
      suite.questions[suite.questions.length - 1] ??
      null
    );
  }, [suite.questions]);

  const filteredConcepts = useMemo(() => {
    if (selectedTier === 'All') return suite.coreConcepts;
    return suite.coreConcepts.filter((c) => c.tier === selectedTier);
  }, [suite.coreConcepts, selectedTier]);

  const specimenSelectedTrap =
    specimenQuestion &&
    specimenChoice !== null &&
    specimenChoice !== specimenQuestion.correctIndex
      ? specimenQuestion.distractorAnalysis[specimenChoice]
      : specimenQuestion
        ? Object.values(specimenQuestion.distractorAnalysis)[0]
        : undefined;

  return (
    <div>
      {/* Basic-to-Expert Progression Ladder (2x2 Grid) */}
      <section className="section-block" aria-labelledby="ladder-heading">
        <div className="section-head" style={{ marginBottom: 7 }}>
          <div>
            <h2
              id="ladder-heading"
              className="section-title"
              style={{ fontSize: '1.22rem' }}
            >
              Basic-to-Expert Progression Ladder
            </h2>
          </div>
        </div>

        <div className="ladder-list">
          {suite.progressionLadder.map((stage) => (
            <div key={stage.tier} className="ladder-row">
              <div className="ladder-tier-col">
                <span className={getTierPillClass(stage.tier)}>
                  {stage.tier}
                </span>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => onPracticeTier(stage.tier)}
                  title={`Drill ${stage.tier} exam questions`}
                >
                  <span>Drill {stage.tier}</span>
                  <ArrowRight size={12} strokeWidth={1.8} aria-hidden="true" />
                </button>
              </div>

              <div className="ladder-body">
                <div className="ladder-focus">{stage.focus}</div>
                <p className="ladder-competency">{stage.competency}</p>
                <p className="ladder-check">
                  <strong>Diagnostic:</strong> {stage.diagnosticCheck}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Live Diagnostic Specimen */}
      {specimenQuestion && (
        <section
          className="section-block"
          aria-labelledby="specimen-heading"
          style={{ marginTop: 12 }}
        >
          <article className="surface-panel specimen-panel">
            <div className="concept-head" style={{ marginBottom: 6 }}>
              <h2
                id="specimen-heading"
                className="section-title"
                style={{ fontSize: '1.12rem' }}
              >
                Live Diagnostic Specimen
              </h2>
              <div className="suite-meta-row">
                <span className={getTierPillClass(specimenQuestion.tier)}>
                  {specimenQuestion.tier}
                </span>
                <span className="ledger-pill font-mono tabular">
                  Q{String(specimenQuestion.number).padStart(2, '0')} ·{' '}
                  {specimenQuestion.topic}
                </span>
              </div>
            </div>

            <p className="specimen-stem">{specimenQuestion.stem}</p>

            <div
              className="specimen-options"
              role="radiogroup"
              aria-label="Diagnostic specimen options"
            >
              {specimenQuestion.options.map((opt, idx) => {
                const isSelected = specimenChoice === idx;
                const isCorrect = idx === specimenQuestion.correctIndex;
                const revealed = specimenChoice !== null;

                let cls = '';
                if (revealed) {
                  if (isCorrect) cls = 'is-correct';
                  else if (isSelected) cls = 'is-wrong';
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    className={`option-btn specimen-option ${cls}`}
                    onClick={() => setSpecimenChoice(idx)}
                  >
                    <span className="option-letter">
                      {OPTION_LETTERS[idx]}
                    </span>
                    <span>{opt}</span>
                    {revealed && isCorrect && (
                      <CheckCircle2
                        size={15}
                        strokeWidth={1.8}
                        style={{ color: 'var(--accent-valid)', marginTop: 2 }}
                        aria-hidden="true"
                      />
                    )}
                    {revealed && isSelected && !isCorrect && (
                      <XCircle
                        size={15}
                        strokeWidth={1.8}
                        style={{ color: 'var(--accent-danger)', marginTop: 2 }}
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {specimenChoice !== null ? (
              <div className="specimen-feedback">
                <div className="specimen-feedback-correct">
                  <strong>
                    {specimenChoice === specimenQuestion.correctIndex
                      ? 'Correct — '
                      : `Answer (${OPTION_LETTERS[specimenQuestion.correctIndex]}) — `}
                  </strong>
                  {specimenQuestion.correctExplanation}{' '}
                  <span style={{ color: 'var(--ink-muted)' }}>
                    [{specimenQuestion.sourceAnchor}]
                  </span>
                </div>

                {specimenSelectedTrap && (
                  <div className="specimen-feedback-trap">
                    <AlertTriangle
                      size={13}
                      strokeWidth={1.8}
                      style={{
                        color: 'var(--accent-danger)',
                        flexShrink: 0,
                        marginTop: 2,
                      }}
                      aria-hidden="true"
                    />
                    <span>
                      <strong>{specimenSelectedTrap.trapName}:</strong>{' '}
                      {specimenSelectedTrap.refutation}
                    </span>
                  </div>
                )}

                <div style={{ marginTop: 10 }}>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={onJumpToExam}
                  >
                    <span>Continue in Full 50-Q Exam</span>
                    <ArrowRight size={13} strokeWidth={1.8} aria-hidden="true" />
                  </button>
                </div>
              </div>
            ) : (
              <div
                style={{
                  marginTop: 10,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 10,
                  fontSize: '0.78rem',
                  color: 'var(--ink-muted)',
                }}
              >
                <span>
                  Select an option above to reveal primary-source justification
                  and distractor trap analysis.
                </span>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={onJumpToExam}
                  style={{ flexShrink: 0 }}
                >
                  <span>Full 50-Q Bank</span>
                  <ArrowRight size={12} strokeWidth={1.8} aria-hidden="true" />
                </button>
              </div>
            )}
          </article>
        </section>
      )}

      {/* Core Concepts & Technical Mechanics */}
      <section className="section-block" aria-labelledby="concepts-heading">
        <div className="section-head">
          <div>
            <h2 id="concepts-heading" className="section-title">
              Core Concepts &amp; Mechanics
            </h2>
            <p className="section-desc">
              Each concept states its canonical definition, operational
              mechanism, primary-source anchor, and recall cue.
            </p>
          </div>

          <div
            className="filter-row"
            role="group"
            aria-label="Filter concepts by tier"
          >
            <button
              type="button"
              className={`filter-pill ${selectedTier === 'All' ? 'is-active' : ''}`}
              onClick={() => setSelectedTier('All')}
            >
              All ({suite.coreConcepts.length})
            </button>
            {TIERS.map((tier) => {
              const count = suite.coreConcepts.filter(
                (c) => c.tier === tier,
              ).length;
              return (
                <button
                  key={tier}
                  type="button"
                  className={`filter-pill tabular ${selectedTier === tier ? 'is-active' : ''}`}
                  onClick={() => setSelectedTier(tier)}
                >
                  {tier} ({count})
                </button>
              );
            })}
          </div>
        </div>

        <div className="surface-stack">
          {filteredConcepts.map((concept) => (
            <article key={concept.id} className="surface-panel">
              <div className="concept-head">
                <h3 className="concept-title">{concept.name}</h3>
                <span className={getTierPillClass(concept.tier)}>
                  {concept.tier}
                </span>
              </div>

              <p className="concept-def">{concept.definition}</p>

              <div className="concept-meta-grid">
                <div>
                  <div className="field-label">Operational Mechanism</div>
                  <p className="field-value">{concept.mechanism}</p>
                </div>

                <div>
                  <div className="field-label">Recall Anchor</div>
                  <p className="field-value">{concept.recallAnchor}</p>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    fontSize: '0.8rem',
                    color: 'var(--accent-primary)',
                    fontWeight: 500,
                  }}
                >
                  <BookMarked size={13} strokeWidth={1.8} aria-hidden="true" />
                  <span>{concept.primarySource}</span>
                </div>
              </div>
            </article>
          ))}

          {filteredConcepts.length === 0 && (
            <div className="surface-panel">
              <p className="section-desc">
                No concepts tagged at the {selectedTier} tier in this suite.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
