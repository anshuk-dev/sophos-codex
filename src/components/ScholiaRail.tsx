import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  BookText,
  Compass,
  Feather,
  Library,
  X,
} from 'lucide-react';
import type { ExamQuestion, PhilosophySuite } from '../types/philosophy';
import {
  getSeverityPillClass,
  resolveSubfieldLabel,
  type SuiteProgress,
  type WorkspaceTab,
} from '../utils/storage';

interface ScholiaRailProps {
  suite: PhilosophySuite | null;
  activeTab: WorkspaceTab;
  progress: SuiteProgress;
  activeQuestion: ExamQuestion | null;
  isOpen: boolean;
  onClose: () => void;
  onJumpToQuestion: (questionId: string) => void;
}

export function ScholiaRail({
  suite,
  activeTab,
  progress,
  activeQuestion,
  isOpen,
  onClose,
  onJumpToQuestion,
}: ScholiaRailProps) {
  const [lexiconQuery, setLexiconQuery] = useState('');
  const [showAllSources, setShowAllSources] = useState(false);

  useEffect(() => {
    setShowAllSources(false);
    setLexiconQuery('');
  }, [suite?.id]);

  const filteredLexicon = useMemo(() => {
    if (!suite) return [];
    const q = lexiconQuery.trim().toLowerCase();
    if (!q) return suite.etymologyLexicon;
    return suite.etymologyLexicon.filter(
      (entry) =>
        entry.term.toLowerCase().includes(q) ||
        (entry.transliteration?.toLowerCase().includes(q) ?? false) ||
        entry.tradition.toLowerCase().includes(q) ||
        entry.meaning.toLowerCase().includes(q) ||
        (entry.contrastTerm?.toLowerCase().includes(q) ?? false) ||
        (entry.teachingCue?.toLowerCase().includes(q) ?? false) ||
        entry.source.toLowerCase().includes(q),
    );
  }, [suite, lexiconQuery]);

  const missedQuestions = useMemo(() => {
    if (!suite) return [];
    return suite.questions.filter((q) => {
      const ans = progress.answers[q.id];
      if (ans === undefined) return false;
      const isGraded = progress.examSubmitted || Boolean(progress.checkedIds[q.id]);
      return isGraded && ans !== q.correctIndex;
    });
  }, [suite, progress]);

  const activeQuestionGraded = activeQuestion
    ? progress.answers[activeQuestion.id] !== undefined &&
      (progress.examSubmitted || Boolean(progress.checkedIds[activeQuestion.id]))
    : false;

  const visibleSources = useMemo(() => {
    if (!suite) return [];
    return showAllSources
      ? suite.primarySources
      : suite.primarySources.slice(0, 3);
  }, [suite, showAllSources]);

  const featuredTrap = suite?.keyDistractors[0] ?? null;

  const activeQuestionSubfield = activeQuestion
    ? resolveSubfieldLabel(activeQuestion.subfield, suite?.subfields)
    : null;

  return (
    <aside
      className={`scholia-rail ${isOpen ? 'is-open' : ''}`}
      aria-label="Scholia and Technical Lexicon"
    >
      <div className="scholia-header">
        <div className="scholia-heading">
          <Feather size={15} strokeWidth={1.8} aria-hidden="true" />
          <span>Scholia &amp; Lexicon</span>
        </div>
        <button
          type="button"
          className="drawer-close-btn"
          onClick={onClose}
          aria-label="Close scholia rail"
        >
          <X size={16} strokeWidth={1.8} />
        </button>
      </div>

      {!suite ? (
        <div className="scholia-section">
          <p
            style={{
              fontSize: '0.84rem',
              color: 'var(--ink-muted)',
              lineHeight: 1.55,
            }}
          >
            Select or load a philosophical suite to inspect its primary sources,
            technical etymology, and live distractor marginalia.
          </p>
        </div>
      ) : (
        <>
          {/* Context-sensitive marginalia */}
          <section className="scholia-section" aria-label="Contextual Scholia">
            <h2 className="scholia-section-title">
              <Compass size={14} strokeWidth={1.8} aria-hidden="true" />
              <span>
                {activeTab === 'exam'
                  ? 'Active Question Marginalia'
                  : activeTab === 'operational'
                    ? 'Edge-Case Failure Notes'
                    : activeTab === 'patterns'
                      ? 'Trap Quick-Reference'
                      : activeTab === 'argue'
                        ? 'Seminar & Teaching Cues'
                        : 'Recall Anchors & Trap'}
              </span>
            </h2>

            {activeTab === 'exam' && activeQuestion ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div
                  style={{
                    fontSize: '0.8rem',
                    color: 'var(--ink-secondary)',
                    lineHeight: 1.5,
                  }}
                >
                  <strong className="font-mono tabular">
                    Q{String(activeQuestion.number).padStart(2, '0')}
                  </strong>{' '}
                  · {activeQuestion.tier}
                  {activeQuestionSubfield ? ` · ${activeQuestionSubfield}` : ''} ·{' '}
                  {activeQuestion.topic}
                </div>

                {activeQuestionGraded ? (
                  <div
                    style={{
                      padding: '10px 12px',
                      borderRadius: 8,
                      border: '1px solid var(--border-hairline)',
                      backgroundColor: 'var(--bg-surface)',
                      fontSize: '0.79rem',
                      lineHeight: 1.5,
                    }}
                  >
                    <div className="field-label">Source Anchor</div>
                    <p style={{ color: 'var(--ink-primary)', marginBottom: 8 }}>
                      {activeQuestion.sourceAnchor}
                    </p>
                    {progress.answers[activeQuestion.id] !==
                      activeQuestion.correctIndex && (
                      <>
                        <div
                          className="field-label"
                          style={{ color: 'var(--accent-danger)' }}
                        >
                          Triggered Trap
                        </div>
                        <p style={{ color: 'var(--ink-secondary)' }}>
                          {activeQuestion.distractorAnalysis[
                            progress.answers[activeQuestion.id]
                          ]?.trapName ?? 'Conceptual conflation'}
                        </p>
                      </>
                    )}
                  </div>
                ) : (
                  <p
                    style={{
                      fontSize: '0.79rem',
                      color: 'var(--ink-muted)',
                      lineHeight: 1.5,
                    }}
                  >
                    Source anchor and distractor trap diagnostics unlock once
                    this item is checked or the exam is submitted.
                  </p>
                )}

                {missedQuestions.length > 0 && (
                  <div style={{ marginTop: 4 }}>
                    <div className="field-label">
                      Missed Items ({missedQuestions.length})
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: 4,
                        marginTop: 6,
                        maxHeight: 130,
                        overflowY: 'auto',
                      }}
                    >
                      {missedQuestions.map((mq) => (
                        <button
                          key={mq.id}
                          type="button"
                          className="q-cell is-wrong"
                          style={{ width: 34, height: 26 }}
                          onClick={() => {
                            onJumpToQuestion(mq.id);
                            onClose();
                          }}
                          title={`Jump to missed Q${mq.number}`}
                        >
                          {mq.number}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : activeTab === 'operational' ? (
              <ul className="scholia-list">
                {suite.operationalAnalysis.steps.slice(0, 4).map((step, i) => (
                  <li key={i} className="scholia-source-item">
                    <div
                      style={{
                        fontWeight: 600,
                        color: 'var(--ink-primary)',
                        marginBottom: 2,
                      }}
                    >
                      {step.phase}
                    </div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--accent-danger)' }}>
                      Failure mode: {step.edgeCaseFailure}
                    </div>
                  </li>
                ))}
              </ul>
            ) : activeTab === 'patterns' ? (
              <ul className="scholia-list">
                {suite.keyDistractors.slice(0, 4).map((d) => (
                  <li key={d.id} className="scholia-source-item">
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 6,
                        marginBottom: 2,
                      }}
                    >
                      <span
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 5,
                          fontWeight: 600,
                          color: 'var(--ink-primary)',
                          minWidth: 0,
                        }}
                      >
                        <AlertCircle
                          size={12}
                          strokeWidth={1.8}
                          style={{ color: 'var(--accent-danger)', flexShrink: 0 }}
                          aria-hidden="true"
                        />
                        <span>{d.trapName}</span>
                      </span>
                      {d.severity && (
                        <span
                          className={getSeverityPillClass(d.severity)}
                          style={{ padding: '1px 7px', fontSize: '0.67rem' }}
                        >
                          {d.severity}
                        </span>
                      )}
                    </div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                      {d.confusedPair}
                    </div>
                  </li>
                ))}
              </ul>
            ) : activeTab === 'argue' ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {suite.teachingScripts && suite.teachingScripts.length > 0 ? (
                  <ul className="scholia-list">
                    {suite.teachingScripts.slice(0, 2).map((script) => (
                      <li key={script.id} className="scholia-source-item">
                        <div
                          style={{
                            fontWeight: 600,
                            color: 'var(--ink-primary)',
                            marginBottom: 2,
                          }}
                        >
                          {script.topic}
                        </div>
                        <div style={{ fontSize: '0.76rem', color: 'var(--accent-danger)' }}>
                          Audience trap: {script.commonAudienceTrap}
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <ul className="scholia-list">
                    {suite.wisdomOutline.slice(0, 2).map((anchor, idx) => (
                      <li key={idx} className="scholia-source-item">
                        {anchor}
                      </li>
                    ))}
                  </ul>
                )}

                {featuredTrap && (
                  <div className="scholia-trap-box">
                    <div className="scholia-trap-head">
                      <AlertCircle
                        size={12}
                        strokeWidth={1.8}
                        style={{ color: 'var(--accent-danger)', flexShrink: 0 }}
                        aria-hidden="true"
                      />
                      <span>{featuredTrap.trapName}</span>
                    </div>
                    <div className="scholia-trap-pair">
                      {featuredTrap.confusedPair}
                    </div>
                    <p className="scholia-trap-distinction">
                      {featuredTrap.exactDistinction}
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <ul className="scholia-list">
                  {suite.wisdomOutline.slice(0, 2).map((anchor, idx) => (
                    <li key={idx} className="scholia-source-item">
                      {anchor}
                    </li>
                  ))}
                </ul>

                {featuredTrap && (
                  <div className="scholia-trap-box">
                    <div className="scholia-trap-head">
                      <AlertCircle
                        size={12}
                        strokeWidth={1.8}
                        style={{ color: 'var(--accent-danger)', flexShrink: 0 }}
                        aria-hidden="true"
                      />
                      <span>{featuredTrap.trapName}</span>
                    </div>
                    <div className="scholia-trap-pair">
                      {featuredTrap.confusedPair}
                    </div>
                    <p className="scholia-trap-distinction">
                      {featuredTrap.exactDistinction}
                    </p>
                  </div>
                )}
              </div>
            )}
          </section>

          {/* Primary Sources (capped at 3 with expand toggle) */}
          <section className="scholia-section" aria-label="Primary Sources">
            <div className="scholia-section-head">
              <h2 className="scholia-section-title" style={{ marginBottom: 0 }}>
                <Library size={14} strokeWidth={1.8} aria-hidden="true" />
                <span>Primary Sources ({suite.primarySources.length})</span>
              </h2>
              {suite.primarySources.length > 3 && (
                <button
                  type="button"
                  className="scholia-inline-toggle"
                  onClick={() => setShowAllSources((prev) => !prev)}
                >
                  {showAllSources
                    ? 'Show fewer'
                    : `Show all (${suite.primarySources.length})`}
                </button>
              )}
            </div>

            <ul className="scholia-list">
              {visibleSources.map((src, i) => (
                <li key={i} className="scholia-source-item">
                  {src}
                </li>
              ))}
            </ul>
          </section>

          {/* Technical & Etymological Lexicon (above the 900px fold) */}
          <section className="scholia-section" aria-label="Etymology Lexicon">
            <div className="scholia-section-head">
              <h2 className="scholia-section-title" style={{ marginBottom: 0 }}>
                <BookText size={14} strokeWidth={1.8} aria-hidden="true" />
                <span>
                  Technical Lexicon (
                  {lexiconQuery.trim()
                    ? `${filteredLexicon.length}/${suite.etymologyLexicon.length}`
                    : suite.etymologyLexicon.length}
                  )
                </span>
              </h2>
              {lexiconQuery && (
                <button
                  type="button"
                  className="scholia-inline-toggle"
                  onClick={() => setLexiconQuery('')}
                >
                  Clear
                </button>
              )}
            </div>

            <input
              type="search"
              value={lexiconQuery}
              onChange={(e) => setLexiconQuery(e.target.value)}
              placeholder="Search terms, contrasts, cues..."
              aria-label="Filter lexicon terms"
              className="lexicon-search"
            />

            <div>
              {filteredLexicon.map((entry, idx) => (
                <div key={`${entry.term}-${idx}`} className="lexicon-entry">
                  <div className="lexicon-term-row">
                    <span className="lexicon-term">{entry.term}</span>
                    <span className="lexicon-tradition">{entry.tradition}</span>
                  </div>
                  {entry.transliteration && (
                    <div className="lexicon-translit">
                      {entry.transliteration}
                    </div>
                  )}
                  <div className="lexicon-meaning">{entry.meaning}</div>
                  {entry.contrastTerm && (
                    <div className="lexicon-extra">
                      <strong>Contrast:</strong> {entry.contrastTerm}
                    </div>
                  )}
                  {entry.teachingCue && (
                    <div className="lexicon-extra is-cue">
                      <strong>Teaching cue:</strong> {entry.teachingCue}
                    </div>
                  )}
                  <div className="lexicon-source">{entry.source}</div>
                </div>
              ))}

              {filteredLexicon.length === 0 && (
                <p style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                  No lexicon entries match "{lexiconQuery}".
                </p>
              )}
            </div>
          </section>
        </>
      )}
    </aside>
  );
}
