import { useEffect, useMemo, useState } from 'react';
import { ArrowDownRight, BookMarked, Link2, Scale } from 'lucide-react';
import type { CoreConcept, PhilosophySuite } from '../../types/philosophy';
import {
  buildSubfieldOptions,
  matchesSubfield,
  resolveSubfieldLabel,
} from '../../utils/storage';

interface ChainsArgumentsViewProps {
  suite: PhilosophySuite;
  onJumpToConcept: (conceptId: string) => void;
}

export function ChainsArgumentsView({
  suite,
  onJumpToConcept,
}: ChainsArgumentsViewProps) {
  const [selectedSubfield, setSelectedSubfield] = useState('All');

  useEffect(() => {
    setSelectedSubfield('All');
  }, [suite.id]);

  const subfieldOptions = useMemo(() => buildSubfieldOptions(suite), [suite]);

  const conceptMap = useMemo(() => {
    const map = new Map<string, CoreConcept>();
    for (const c of suite.coreConcepts) {
      map.set(c.id, c);
    }
    return map;
  }, [suite.coreConcepts]);

  const filteredChains = useMemo(() => {
    if (selectedSubfield === 'All') return suite.conceptualChains;
    return suite.conceptualChains.filter((chain) =>
      matchesSubfield(selectedSubfield, chain.subfield, suite.subfields),
    );
  }, [suite.conceptualChains, selectedSubfield, suite.subfields]);

  const filteredArguments = useMemo(() => {
    if (selectedSubfield === 'All') return suite.argumentReconstructions;
    return suite.argumentReconstructions.filter((arg) =>
      matchesSubfield(selectedSubfield, arg.subfield, suite.subfields),
    );
  }, [suite.argumentReconstructions, selectedSubfield, suite.subfields]);

  return (
    <div>
      {subfieldOptions.length > 0 && (
        <div
          className="workbench-filter-bar"
          style={{ marginBottom: 18 }}
          role="region"
          aria-label="Filter chains and arguments by subfield"
        >
          <div className="filter-row" role="group" aria-label="Subfield filter">
            <button
              type="button"
              className={`filter-pill ${selectedSubfield === 'All' ? 'is-active' : ''}`}
              onClick={() => setSelectedSubfield('All')}
            >
              All Subfields
            </button>
            {subfieldOptions.map((sf) => (
              <button
                key={sf.id}
                type="button"
                className={`filter-pill ${selectedSubfield === sf.id ? 'is-active' : ''}`}
                onClick={() => setSelectedSubfield(sf.id)}
              >
                {sf.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Conceptual & Historical Chains */}
      <section className="section-block" aria-labelledby="chains-heading">
        <div className="section-head">
          <div>
            <h2 id="chains-heading" className="section-title">
              Conceptual &amp; Historical Chains ({filteredChains.length})
            </h2>
            <p className="section-desc">
              Trace how each philosophical thesis motivates the next move,
              rupture, or synthesis across primary texts.
            </p>
          </div>
        </div>

        <div className="surface-stack">
          {filteredChains.map((chain) => {
            const subfieldName = resolveSubfieldLabel(
              chain.subfield,
              suite.subfields,
            );
            return (
              <article key={chain.id} className="surface-panel">
                <div className="concept-head" style={{ marginBottom: 6 }}>
                  <h3 className="concept-title">{chain.title}</h3>
                  {subfieldName && (
                    <span className="ledger-pill is-accent">{subfieldName}</span>
                  )}
                </div>

                <p
                  className="measure"
                  style={{
                    fontSize: '0.9rem',
                    color: 'var(--ink-secondary)',
                  }}
                >
                  {chain.arcSummary}
                </p>

                <div className="chain-timeline">
                  {chain.steps.map((step) => (
                    <div key={step.stepNumber} className="chain-step">
                      <span className="chain-step-num">{step.stepNumber}</span>
                      <div className="chain-step-content">
                        <div className="chain-step-header">
                          <span className="chain-step-label">{step.label}</span>
                          <span className="chain-step-thinker">
                            {step.thinkerOrText}
                          </span>
                        </div>
                        <p
                          className="field-value"
                          style={{ color: 'var(--ink-primary)' }}
                        >
                          {step.claim}
                        </p>
                        <div className="chain-transition">
                          <ArrowDownRight
                            size={14}
                            strokeWidth={1.8}
                            style={{
                              color: 'var(--accent-primary)',
                              flexShrink: 0,
                              marginTop: 2,
                            }}
                            aria-hidden="true"
                          />
                          <span>{step.transitionWhy}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {(chain.synthesisTakeaway ||
                  (chain.linkedConceptIds?.length ?? 0) > 0) && (
                  <div className="concept-meta-grid" style={{ marginTop: 16 }}>
                    {chain.synthesisTakeaway && (
                      <div>
                        <div
                          className="field-label"
                          style={{ color: 'var(--accent-primary)' }}
                        >
                          Synthesis Takeaway
                        </div>
                        <p
                          className="field-value"
                          style={{ color: 'var(--ink-primary)' }}
                        >
                          {chain.synthesisTakeaway}
                        </p>
                      </div>
                    )}

                    {chain.linkedConceptIds &&
                      chain.linkedConceptIds.length > 0 && (
                        <div>
                          <div className="field-label">Linked Concepts</div>
                          <div className="filter-row" style={{ marginTop: 4 }}>
                            {chain.linkedConceptIds.map((cid) => {
                              const target = conceptMap.get(cid);
                              if (!target) return null;
                              return (
                                <button
                                  key={cid}
                                  type="button"
                                  className="concept-link-pill"
                                  onClick={() => onJumpToConcept(cid)}
                                >
                                  <Link2
                                    size={11}
                                    strokeWidth={1.8}
                                    aria-hidden="true"
                                  />
                                  <span>{target.name}</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                  </div>
                )}
              </article>
            );
          })}

          {filteredChains.length === 0 && (
            <div className="surface-panel">
              <p className="section-desc">
                No conceptual chains match the selected subfield filter.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Formal Argument Reconstructions */}
      <section className="section-block" aria-labelledby="arguments-heading">
        <div className="section-head">
          <div>
            <h2 id="arguments-heading" className="section-title">
              Formal Argument Reconstructions ({filteredArguments.length})
            </h2>
            <p className="section-desc">
              Explicit premise-to-conclusion inference structures paired with
              bridge rules, steelman versions, objections, and seminar debate
              moves.
            </p>
          </div>
        </div>

        <div className="surface-stack">
          {filteredArguments.map((arg) => {
            const subfieldName = resolveSubfieldLabel(
              arg.subfield,
              suite.subfields,
            );
            return (
              <article key={arg.id} className="surface-panel">
                <div className="concept-head">
                  <div>
                    <h3 className="concept-title">{arg.title}</h3>
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        gap: 10,
                        marginTop: 4,
                        fontSize: '0.8125rem',
                        color: 'var(--ink-secondary)',
                      }}
                    >
                      <span style={{ fontWeight: 600 }}>{arg.proponent}</span>
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 5,
                          color: 'var(--accent-primary)',
                        }}
                      >
                        <BookMarked size={13} strokeWidth={1.8} aria-hidden="true" />
                        <span>{arg.sourceWork}</span>
                      </span>
                    </div>
                  </div>
                  <div className="suite-meta-row">
                    {subfieldName && (
                      <span className="ledger-pill">{subfieldName}</span>
                    )}
                    <Scale
                      size={18}
                      strokeWidth={1.7}
                      style={{ color: 'var(--ink-muted)', flexShrink: 0 }}
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <ol className="premises-list">
                  {arg.premises.map((premise, idx) => (
                    <li key={idx} className="premise-row">
                      <span className="premise-code">P{idx + 1}</span>
                      <span className="measure">{premise}</span>
                    </li>
                  ))}
                </ol>

                {arg.bridgeRule && (
                  <div className="bridge-rule-row">
                    <span className="premise-code">Bridge</span>
                    <span className="measure">{arg.bridgeRule}</span>
                  </div>
                )}

                <div className="conclusion-row">
                  <span
                    className="premise-code"
                    style={{ color: 'var(--accent-primary)' }}
                  >
                    C
                  </span>
                  <span className="measure">{arg.conclusion}</span>
                </div>

                {arg.steelmanVersion && (
                  <div style={{ marginTop: 14 }}>
                    <div className="field-label">Steelman Version</div>
                    <p
                      className="field-value"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      {arg.steelmanVersion}
                    </p>
                  </div>
                )}

                <div className="dialectic-split">
                  <div>
                    <div
                      className="field-label"
                      style={{ color: 'var(--accent-danger)' }}
                    >
                      Classic Objection
                    </div>
                    <p className="field-value">{arg.classicObjection}</p>
                  </div>
                  <div>
                    <div
                      className="field-label"
                      style={{ color: 'var(--accent-valid)' }}
                    >
                      Counter-Reply
                    </div>
                    <p className="field-value">{arg.counterReply}</p>
                  </div>
                </div>

                {(arg.seminarDebateMove || arg.teachingAnalogy) && (
                  <div className="dialectic-split">
                    {arg.seminarDebateMove && (
                      <div>
                        <div
                          className="field-label"
                          style={{ color: 'var(--accent-primary)' }}
                        >
                          Seminar Debate Move
                        </div>
                        <p className="field-value">{arg.seminarDebateMove}</p>
                      </div>
                    )}
                    {arg.teachingAnalogy && (
                      <div>
                        <div className="field-label">Teaching Analogy</div>
                        <p className="field-value">{arg.teachingAnalogy}</p>
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}

          {filteredArguments.length === 0 && (
            <div className="surface-panel">
              <p className="section-desc">
                No formal arguments match the selected subfield filter.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
