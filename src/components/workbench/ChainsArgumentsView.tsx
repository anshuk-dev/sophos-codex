import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDownRight,
  BookMarked,
  Link2,
  Scale,
  Search,
  X,
} from 'lucide-react';
import type { CoreConcept, PhilosophySuite } from '../../types/philosophy';
import {
  buildSubfieldOptions,
  matchesSubfield,
  resolveSubfieldLabel,
} from '../../utils/storage';
import { RichText } from '../RichText';

interface ChainsArgumentsViewProps {
  suite: PhilosophySuite;
  onJumpToConcept: (conceptId: string) => void;
}

export function ChainsArgumentsView({
  suite,
  onJumpToConcept,
}: ChainsArgumentsViewProps) {
  const [selectedSubfield, setSelectedSubfield] = useState('All');
  const [query, setQuery] = useState('');

  useEffect(() => {
    setSelectedSubfield('All');
    setQuery('');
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
    const q = query.trim().toLowerCase();
    return suite.conceptualChains.filter((chain) => {
      if (
        selectedSubfield !== 'All' &&
        !matchesSubfield(selectedSubfield, chain.subfield, suite.subfields)
      ) {
        return false;
      }
      if (!q) return true;
      return (
        chain.title.toLowerCase().includes(q) ||
        chain.arcSummary.toLowerCase().includes(q) ||
        (chain.synthesisTakeaway?.toLowerCase().includes(q) ?? false) ||
        chain.steps.some(
          (s) =>
            s.label.toLowerCase().includes(q) ||
            s.thinkerOrText.toLowerCase().includes(q) ||
            s.claim.toLowerCase().includes(q) ||
            s.transitionWhy.toLowerCase().includes(q),
        )
      );
    });
  }, [suite.conceptualChains, selectedSubfield, suite.subfields, query]);

  const filteredArguments = useMemo(() => {
    const q = query.trim().toLowerCase();
    return suite.argumentReconstructions.filter((arg) => {
      if (
        selectedSubfield !== 'All' &&
        !matchesSubfield(selectedSubfield, arg.subfield, suite.subfields)
      ) {
        return false;
      }
      if (!q) return true;
      return (
        arg.title.toLowerCase().includes(q) ||
        arg.proponent.toLowerCase().includes(q) ||
        arg.sourceWork.toLowerCase().includes(q) ||
        arg.conclusion.toLowerCase().includes(q) ||
        arg.classicObjection.toLowerCase().includes(q) ||
        arg.counterReply.toLowerCase().includes(q) ||
        (arg.bridgeRule?.toLowerCase().includes(q) ?? false) ||
        (arg.steelmanVersion?.toLowerCase().includes(q) ?? false) ||
        arg.premises.some((p) => p.toLowerCase().includes(q))
      );
    });
  }, [suite.argumentReconstructions, selectedSubfield, suite.subfields, query]);

  return (
    <div>
      <div
        className="workbench-filter-bar"
        style={{ marginBottom: 18 }}
        role="region"
        aria-label="Search and filter chains and arguments"
      >
        <div className="workbench-search-wrap">
          <Search
            size={14}
            strokeWidth={1.8}
            className="workbench-search-icon"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search chains, thinkers, formal premises, objections, or steelmen..."
            aria-label="Search chains and formal arguments"
            className="workbench-search-input"
          />
          {query && (
            <button
              type="button"
              className="workbench-search-clear"
              onClick={() => setQuery('')}
              aria-label="Clear chains search"
            >
              <X size={13} strokeWidth={1.8} />
            </button>
          )}
        </div>

        {subfieldOptions.length > 0 && (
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
        )}
      </div>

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
                    fontSize: 'calc(0.9rem * var(--reading-scale, 1))',
                    color: 'var(--ink-secondary)',
                  }}
                >
                  <RichText text={chain.arcSummary} />
                </p>

                <div className="chain-timeline">
                  {chain.steps.map((step) => (
                    <div key={step.stepNumber} className="chain-step">
                      <span className="chain-step-num">{step.stepNumber}</span>
                      <div className="chain-step-content">
                        <div className="chain-step-header">
                          <span className="chain-step-label">
                            <RichText text={step.label} />
                          </span>
                          <span className="chain-step-thinker">
                            {step.thinkerOrText}
                          </span>
                        </div>
                        <p
                          className="field-value"
                          style={{ color: 'var(--ink-primary)' }}
                        >
                          <RichText text={step.claim} />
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
                          <span>
                            <RichText text={step.transitionWhy} />
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {(chain.synthesisTakeaway ||
                  (chain.linkedConceptIds?.length ?? 0) > 0) && (
                  <div className="concept-meta-grid" style={{ marginTop: 16 }}>
                    {chain.synthesisTakeaway && (
                      <div className="concept-slot is-playbook">
                        <div className="field-label">Synthesis Takeaway</div>
                        <p
                          className="field-value"
                          style={{ color: 'var(--ink-primary)' }}
                        >
                          <RichText text={chain.synthesisTakeaway} />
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
                    <div className="source-meta-line">
                      <span className="source-meta-proponent">
                        {arg.proponent}
                      </span>
                      <span className="source-meta-work">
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
                      <span className="measure">
                        <RichText text={premise} />
                      </span>
                    </li>
                  ))}
                </ol>

                {arg.bridgeRule && (
                  <div className="bridge-rule-row">
                    <span className="premise-code">Bridge</span>
                    <span className="measure">
                      <RichText text={arg.bridgeRule} />
                    </span>
                  </div>
                )}

                <div className="conclusion-row">
                  <span
                    className="premise-code"
                    style={{ color: 'var(--accent-primary)' }}
                  >
                    C
                  </span>
                  <span className="measure">
                    <RichText text={arg.conclusion} />
                  </span>
                </div>

                {arg.steelmanVersion && (
                  <div className="concept-slot is-analogy" style={{ marginTop: 14 }}>
                    <div className="field-label">Steelman Version</div>
                    <p
                      className="field-value"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      <RichText text={arg.steelmanVersion} />
                    </p>
                  </div>
                )}

                <div className="dialectic-split">
                  <div className="concept-slot is-danger">
                    <div className="field-label">Classic Objection</div>
                    <p className="field-value">
                      <RichText text={arg.classicObjection} />
                    </p>
                  </div>
                  <div className="concept-slot is-valid">
                    <div className="field-label">Counter-Reply</div>
                    <p className="field-value">
                      <RichText text={arg.counterReply} />
                    </p>
                  </div>
                </div>

                {(arg.seminarDebateMove || arg.teachingAnalogy) && (
                  <div className="dialectic-split">
                    {arg.seminarDebateMove && (
                      <div className="concept-slot is-playbook">
                        <div className="field-label">Seminar Debate Move</div>
                        <p
                          className="field-value"
                          style={{ color: 'var(--ink-primary)' }}
                        >
                          <RichText text={arg.seminarDebateMove} />
                        </p>
                      </div>
                    )}
                    {arg.teachingAnalogy && (
                      <div className="concept-slot">
                        <div className="field-label">Teaching Analogy</div>
                        <p className="field-value">
                          <RichText text={arg.teachingAnalogy} />
                        </p>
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
