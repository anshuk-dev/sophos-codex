import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookMarked,
  Bookmark,
  GraduationCap,
  Scale,
  Search,
  X,
} from 'lucide-react';
import type { PhilosophySuite } from '../../types/philosophy';
import {
  buildSubfieldOptions,
  matchesSubfield,
  resolveSubfieldLabel,
} from '../../utils/storage';

interface ArgueTeachViewProps {
  suite: PhilosophySuite;
}

export function ArgueTeachView({ suite }: ArgueTeachViewProps) {
  const [selectedSubfield, setSelectedSubfield] = useState('All');
  const [scriptQuery, setScriptQuery] = useState('');
  const [wisdomQuery, setWisdomQuery] = useState('');

  useEffect(() => {
    setSelectedSubfield('All');
    setScriptQuery('');
    setWisdomQuery('');
  }, [suite.id]);

  const subfieldOptions = useMemo(() => buildSubfieldOptions(suite), [suite]);
  const scripts = suite.teachingScripts ?? [];

  const filteredScripts = useMemo(() => {
    const q = scriptQuery.trim().toLowerCase();
    return scripts.filter((script) => {
      if (
        selectedSubfield !== 'All' &&
        !matchesSubfield(selectedSubfield, script.subfield, suite.subfields)
      ) {
        return false;
      }
      if (!q) return true;
      return (
        script.topic.toLowerCase().includes(q) ||
        script.subfield.toLowerCase().includes(q) ||
        script.noviceExplanation.toLowerCase().includes(q) ||
        script.expertDefense.toLowerCase().includes(q) ||
        script.memorableAnalogy.toLowerCase().includes(q) ||
        script.commonAudienceTrap.toLowerCase().includes(q) ||
        script.socraticSequence.some((step) => step.toLowerCase().includes(q))
      );
    });
  }, [scripts, selectedSubfield, suite.subfields, scriptQuery]);

  const filteredWisdom = useMemo(() => {
    const q = wisdomQuery.trim().toLowerCase();
    if (!q) return suite.wisdomOutline;
    return suite.wisdomOutline.filter((anchor) =>
      anchor.toLowerCase().includes(q),
    );
  }, [suite.wisdomOutline, wisdomQuery]);

  const filteredArguments = useMemo(() => {
    const q = scriptQuery.trim().toLowerCase();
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
        arg.conclusion.toLowerCase().includes(q) ||
        (arg.seminarDebateMove?.toLowerCase().includes(q) ?? false) ||
        (arg.teachingAnalogy?.toLowerCase().includes(q) ?? false) ||
        (arg.steelmanVersion?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [suite.argumentReconstructions, selectedSubfield, suite.subfields, scriptQuery]);

  return (
    <div>
      {/* Argue & Teach Scripts */}
      <section className="section-block" aria-labelledby="argue-heading">
        <div className="section-head">
          <div>
            <h2 id="argue-heading" className="section-title">
              Argue &amp; Teach Playbooks
            </h2>
            <p className="section-desc">
              Field-ready 60-second novice explanations, rigorous seminar
              defenses, 3-step Socratic questioning sequences, and audience
              traps.
            </p>
          </div>
          <GraduationCap
            size={19}
            strokeWidth={1.8}
            style={{ color: 'var(--accent-primary)' }}
            aria-hidden="true"
          />
        </div>

        <div className="workbench-filter-bar">
          <div className="workbench-search-wrap">
            <Search
              size={14}
              strokeWidth={1.8}
              className="workbench-search-icon"
              aria-hidden="true"
            />
            <input
              type="search"
              value={scriptQuery}
              onChange={(e) => setScriptQuery(e.target.value)}
              placeholder="Search teaching playbooks, analogies, or seminar moves..."
              aria-label="Search Argue and Teach playbooks"
              className="workbench-search-input"
            />
            {scriptQuery && (
              <button
                type="button"
                className="workbench-search-clear"
                onClick={() => setScriptQuery('')}
                aria-label="Clear teaching search"
              >
                <X size={13} strokeWidth={1.8} />
              </button>
            )}
          </div>

          {subfieldOptions.length > 0 && (
            <div
              className="filter-row"
              role="group"
              aria-label="Filter Argue and Teach by subfield"
            >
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

        {scripts.length === 0 ? (
          <div className="surface-panel">
            <p className="section-desc">
              No standalone teaching scripts are bundled in this base suite
              module yet. Use the Wisdom Recall Anchors and Seminar Debate Moves
              below.
            </p>
          </div>
        ) : filteredScripts.length === 0 ? (
          <div className="surface-panel">
            <p className="section-desc">
              No teaching playbooks match the current subfield or search filter.
            </p>
          </div>
        ) : (
          <div className="surface-stack">
            {filteredScripts.map((script) => {
              const subfieldName = resolveSubfieldLabel(
                script.subfield,
                suite.subfields,
              );
              return (
                <article key={script.id} className="surface-panel">
                  <div className="concept-head">
                    <h3 className="concept-title">{script.topic}</h3>
                    {subfieldName && (
                      <span className="ledger-pill is-accent">
                        {subfieldName}
                      </span>
                    )}
                  </div>

                  <div className="dialectic-split" style={{ marginTop: 8 }}>
                    <div>
                      <div className="field-label">60s Novice Explanation</div>
                      <p className="field-value" style={{ color: 'var(--ink-primary)' }}>
                        {script.noviceExplanation}
                      </p>
                    </div>
                    <div>
                      <div
                        className="field-label"
                        style={{ color: 'var(--accent-primary)' }}
                      >
                        Expert Defense
                      </div>
                      <p className="field-value" style={{ color: 'var(--ink-primary)' }}>
                        {script.expertDefense}
                      </p>
                    </div>
                  </div>

                  <div className="concept-meta-grid" style={{ marginTop: 14 }}>
                    <div>
                      <div className="field-label">
                        3-Step Socratic Question Sequence
                      </div>
                      <ol className="socratic-steps">
                        {script.socraticSequence.map((question, idx) => (
                          <li key={idx} className="socratic-step-item">
                            <span className="socratic-step-num font-mono tabular">
                              {idx + 1}
                            </span>
                            <span className="measure">{question}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div className="dialectic-split" style={{ marginTop: 0 }}>
                      <div>
                        <div className="field-label">Memorable Analogy</div>
                        <p className="field-value">{script.memorableAnalogy}</p>
                      </div>
                      <div>
                        <div
                          className="field-label"
                          style={{
                            color: 'var(--accent-danger)',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 5,
                          }}
                        >
                          <AlertTriangle
                            size={12}
                            strokeWidth={1.8}
                            aria-hidden="true"
                          />
                          <span>Audience Trap</span>
                        </div>
                        <p className="field-value">
                          {script.commonAudienceTrap}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Seminar Debate Moves Quick-Reference */}
      <section className="section-block" aria-labelledby="debate-moves-heading">
        <div className="section-head">
          <div>
            <h2 id="debate-moves-heading" className="section-title">
              Seminar Debate Moves &amp; Teaching Analogies
            </h2>
            <p className="section-desc">
              Rapid dialectic moves drawn from formal argument reconstructions:
              how to steelman, counter, and illustrate live objections.
            </p>
          </div>
          <Scale
            size={18}
            strokeWidth={1.8}
            style={{ color: 'var(--accent-primary)' }}
            aria-hidden="true"
          />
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
                  {subfieldName && (
                    <span className="ledger-pill">{subfieldName}</span>
                  )}
                </div>

                <div className="conclusion-row" style={{ marginBottom: 12 }}>
                  <span
                    className="premise-code"
                    style={{ color: 'var(--accent-primary)' }}
                  >
                    Thesis
                  </span>
                  <span className="measure">{arg.conclusion}</span>
                </div>

                <div className="concept-meta-grid">
                  {arg.seminarDebateMove && (
                    <div>
                      <div
                        className="field-label"
                        style={{ color: 'var(--accent-primary)' }}
                      >
                        Seminar Debate Move
                      </div>
                      <p
                        className="field-value"
                        style={{ color: 'var(--ink-primary)' }}
                      >
                        {arg.seminarDebateMove}
                      </p>
                    </div>
                  )}

                  {arg.teachingAnalogy && (
                    <div>
                      <div className="field-label">Teaching Analogy</div>
                      <p className="field-value">{arg.teachingAnalogy}</p>
                    </div>
                  )}

                  {arg.steelmanVersion && (
                    <div>
                      <div className="field-label">Steelman Formulation</div>
                      <p className="field-value">{arg.steelmanVersion}</p>
                    </div>
                  )}

                  <div className="dialectic-split" style={{ marginTop: 2 }}>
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
                </div>
              </article>
            );
          })}

          {filteredArguments.length === 0 && (
            <div className="surface-panel">
              <p className="section-desc">
                No argument debate moves match the current subfield or search
                filter.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Searchable Wisdom & Recall Anchors */}
      <section className="section-block" aria-labelledby="argue-wisdom-heading">
        <div className="section-head">
          <div>
            <h2 id="argue-wisdom-heading" className="section-title">
              Searchable Recall Anchors ({filteredWisdom.length}/
              {suite.wisdomOutline.length})
            </h2>
            <p className="section-desc">
              High-compression philosophical principles for rapid seminar
              retrieval and viva defense.
            </p>
          </div>
        </div>

        <div className="workbench-search-wrap" style={{ marginBottom: 12 }}>
          <Search
            size={14}
            strokeWidth={1.8}
            className="workbench-search-icon"
            aria-hidden="true"
          />
          <input
            type="search"
            value={wisdomQuery}
            onChange={(e) => setWisdomQuery(e.target.value)}
            placeholder={`Search all ${suite.wisdomOutline.length} recall anchors...`}
            aria-label="Search recall anchors"
            className="workbench-search-input"
          />
          {wisdomQuery && (
            <button
              type="button"
              className="workbench-search-clear"
              onClick={() => setWisdomQuery('')}
              aria-label="Clear recall anchor search"
            >
              <X size={13} strokeWidth={1.8} />
            </button>
          )}
        </div>

        {filteredWisdom.length === 0 ? (
          <div className="surface-panel">
            <p className="section-desc">
              No recall anchors match "{wisdomQuery}".
            </p>
          </div>
        ) : (
          <div className="surface-panel" style={{ padding: 0, overflow: 'hidden' }}>
            {filteredWisdom.map((item, idx) => (
              <div
                key={idx}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '42px minmax(0, 1fr)',
                  gap: 12,
                  alignItems: 'baseline',
                  padding: '13px 20px',
                  borderBottom:
                    idx < filteredWisdom.length - 1
                      ? '1px solid var(--border-hairline)'
                      : 'none',
                }}
              >
                <span
                  className="font-mono tabular"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    color: 'var(--accent-primary)',
                  }}
                >
                  <Bookmark size={12} strokeWidth={1.8} aria-hidden="true" />
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <p
                  className="font-serif measure"
                  style={{
                    fontSize: '1rem',
                    lineHeight: 1.55,
                    color: 'var(--ink-primary)',
                  }}
                >
                  {item}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
