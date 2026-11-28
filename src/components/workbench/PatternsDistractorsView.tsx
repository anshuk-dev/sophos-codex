import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  GitMerge,
  Link2,
  Search,
  X,
} from 'lucide-react';
import type { CoreConcept, PhilosophySuite } from '../../types/philosophy';
import {
  buildSubfieldOptions,
  getSeverityPillClass,
  matchesSubfield,
  resolveSubfieldLabel,
} from '../../utils/storage';

interface PatternsDistractorsViewProps {
  suite: PhilosophySuite;
  onJumpToSuite: (suiteId: string) => void;
  onJumpToConcept: (conceptId: string) => void;
}

type SeverityFilter = 'All' | 'Classic' | 'Subtle' | 'Lethal';

const SEVERITIES: SeverityFilter[] = ['All', 'Classic', 'Subtle', 'Lethal'];

export function PatternsDistractorsView({
  suite,
  onJumpToSuite,
  onJumpToConcept,
}: PatternsDistractorsViewProps) {
  const { connectionsAndPatterns, keyDistractors } = suite;
  const [query, setQuery] = useState('');
  const [selectedSubfield, setSelectedSubfield] = useState('All');
  const [severityFilter, setSeverityFilter] = useState<SeverityFilter>('All');

  useEffect(() => {
    setQuery('');
    setSelectedSubfield('All');
    setSeverityFilter('All');
  }, [suite.id]);

  const subfieldOptions = useMemo(() => buildSubfieldOptions(suite), [suite]);

  const conceptMap = useMemo(() => {
    const map = new Map<string, CoreConcept>();
    for (const c of suite.coreConcepts) {
      map.set(c.id, c);
    }
    return map;
  }, [suite.coreConcepts]);

  const filteredPatterns = useMemo(() => {
    const q = query.trim().toLowerCase();
    return connectionsAndPatterns.recurringPatterns.filter((pat) => {
      if (
        selectedSubfield !== 'All' &&
        !matchesSubfield(selectedSubfield, pat.subfield, suite.subfields)
      ) {
        return false;
      }
      if (!q) return true;
      return (
        pat.name.toLowerCase().includes(q) ||
        pat.mechanics.toLowerCase().includes(q) ||
        (pat.recognitionCue?.toLowerCase().includes(q) ?? false) ||
        (pat.teachingHook?.toLowerCase().includes(q) ?? false) ||
        (pat.canonicalExamples?.some((ex) => ex.toLowerCase().includes(q)) ??
          false)
      );
    });
  }, [
    connectionsAndPatterns.recurringPatterns,
    query,
    selectedSubfield,
    suite.subfields,
  ]);

  const filteredCrossConnections = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return connectionsAndPatterns.crossConnections;
    return connectionsAndPatterns.crossConnections.filter(
      (conn) =>
        conn.targetSuiteTitle.toLowerCase().includes(q) ||
        conn.bridgeConcept.toLowerCase().includes(q) ||
        conn.structuralParallel.toLowerCase().includes(q) ||
        (conn.keyContrast?.toLowerCase().includes(q) ?? false) ||
        (conn.teachingBridge?.toLowerCase().includes(q) ?? false),
    );
  }, [connectionsAndPatterns.crossConnections, query]);

  const filteredDistractors = useMemo(() => {
    const q = query.trim().toLowerCase();
    return keyDistractors.filter((trap) => {
      if (
        selectedSubfield !== 'All' &&
        !matchesSubfield(selectedSubfield, trap.subfield, suite.subfields)
      ) {
        return false;
      }
      if (severityFilter !== 'All') {
        const sev = trap.severity ?? 'Classic';
        if (sev !== severityFilter) return false;
      }
      if (!q) return true;
      return (
        trap.trapName.toLowerCase().includes(q) ||
        trap.confusedPair.toLowerCase().includes(q) ||
        trap.whySmartLearnersFallForIt.toLowerCase().includes(q) ||
        trap.exactDistinction.toLowerCase().includes(q) ||
        (trap.primarySourceDisproof?.toLowerCase().includes(q) ?? false) ||
        (trap.quickDiagnosticTest?.toLowerCase().includes(q) ?? false) ||
        (trap.argueToExposeIt?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [keyDistractors, query, selectedSubfield, severityFilter, suite.subfields]);

  const severityCounts = useMemo(() => {
    const counts: Record<'Classic' | 'Subtle' | 'Lethal', number> = {
      Classic: 0,
      Subtle: 0,
      Lethal: 0,
    };
    for (const d of keyDistractors) {
      const sev = d.severity ?? 'Classic';
      counts[sev] += 1;
    }
    return counts;
  }, [keyDistractors]);

  return (
    <div>
      {/* Unified Search, Subfield & Severity Filter Bar */}
      <section
        className="exam-toolbar"
        aria-label="Filter patterns, cross-bridges, and distractors"
        style={{ marginBottom: 22 }}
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
            placeholder="Search patterns, examples, cross-bridges, or distractor traps..."
            aria-label="Search patterns and distractors"
            className="workbench-search-input"
          />
          {query && (
            <button
              type="button"
              className="workbench-search-clear"
              onClick={() => setQuery('')}
              aria-label="Clear patterns search"
            >
              <X size={13} strokeWidth={1.8} />
            </button>
          )}
        </div>

        {subfieldOptions.length > 0 && (
          <div
            className="filter-row"
            role="group"
            aria-label="Filter by subfield"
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

        <div className="exam-toolbar-row">
          <div
            className="filter-row"
            role="group"
            aria-label="Filter distractors by severity"
          >
            {SEVERITIES.map((sev) => (
              <button
                key={sev}
                type="button"
                className={`filter-pill tabular ${severityFilter === sev ? 'is-active' : ''}`}
                onClick={() => setSeverityFilter(sev)}
              >
                {sev === 'All'
                  ? `All Severities (${keyDistractors.length})`
                  : `${sev} (${severityCounts[sev]})`}
              </button>
            ))}
          </div>

          <div className="exam-telemetry tabular">
            <span>
              <strong>Patterns:</strong> {filteredPatterns.length}/
              {connectionsAndPatterns.recurringPatterns.length}
            </span>
            <span>
              <strong>Bridges:</strong> {filteredCrossConnections.length}/
              {connectionsAndPatterns.crossConnections.length}
            </span>
            <span>
              <strong>Traps:</strong> {filteredDistractors.length}/
              {keyDistractors.length}
            </span>
          </div>
        </div>
      </section>

      {/* Recurring Structural Patterns */}
      <section className="section-block" aria-labelledby="patterns-heading">
        <div className="section-head">
          <div>
            <h2 id="patterns-heading" className="section-title">
              Recurring Structural Patterns ({filteredPatterns.length})
            </h2>
            <p className="section-desc">
              Invariant philosophical architectures, canonical examples,
              recognition cues, and teaching hooks across schools.
            </p>
          </div>
          <GitMerge
            size={18}
            strokeWidth={1.8}
            style={{ color: 'var(--accent-primary)' }}
            aria-hidden="true"
          />
        </div>

        {filteredPatterns.length === 0 ? (
          <div className="surface-panel">
            <p className="section-desc">
              No structural patterns match the current subfield or search
              filter.
            </p>
          </div>
        ) : (
          <div className="surface-grid-2">
            {filteredPatterns.map((pat, idx) => {
              const subfieldName = resolveSubfieldLabel(
                pat.subfield,
                suite.subfields,
              );
              return (
                <article key={idx} className="surface-panel">
                  <div className="concept-head" style={{ marginBottom: 8 }}>
                    <h3
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '1.12rem',
                        fontWeight: 600,
                        color: 'var(--ink-primary)',
                      }}
                    >
                      {pat.name}
                    </h3>
                    {subfieldName && (
                      <span className="ledger-pill">{subfieldName}</span>
                    )}
                  </div>

                  <p className="field-value" style={{ color: 'var(--ink-primary)' }}>
                    {pat.mechanics}
                  </p>

                  {(pat.canonicalExamples?.length ||
                    pat.recognitionCue ||
                    pat.teachingHook ||
                    pat.linkedConceptIds?.length) && (
                    <div className="concept-meta-grid" style={{ marginTop: 12 }}>
                      {pat.canonicalExamples &&
                        pat.canonicalExamples.length > 0 && (
                          <div>
                            <div className="field-label">Canonical Examples</div>
                            <ul className="compact-bullet-list">
                              {pat.canonicalExamples.map((ex, i) => (
                                <li key={i}>{ex}</li>
                              ))}
                            </ul>
                          </div>
                        )}

                      {pat.recognitionCue && (
                        <div>
                          <div className="field-label">Recognition Cue</div>
                          <p className="field-value">{pat.recognitionCue}</p>
                        </div>
                      )}

                      {pat.teachingHook && (
                        <div>
                          <div
                            className="field-label"
                            style={{ color: 'var(--accent-primary)' }}
                          >
                            Teaching Hook
                          </div>
                          <p className="field-value">{pat.teachingHook}</p>
                        </div>
                      )}

                      {pat.linkedConceptIds &&
                        pat.linkedConceptIds.length > 0 && (
                          <div className="filter-row">
                            {pat.linkedConceptIds.map((cid) => {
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
                        )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Cross-Suite Connections (Clickable Jump Links) */}
      <section className="section-block" aria-labelledby="cross-heading">
        <div className="section-head">
          <div>
            <h2 id="cross-heading" className="section-title">
              Cross-Suite Bridges ({filteredCrossConnections.length})
            </h2>
            <p className="section-desc">
              Select any bridge below to jump directly to the linked domain in
              the Codex.
            </p>
          </div>
          <Link2
            size={18}
            strokeWidth={1.8}
            style={{ color: 'var(--accent-primary)' }}
            aria-hidden="true"
          />
        </div>

        {filteredCrossConnections.length === 0 ? (
          <div className="surface-panel">
            <p className="section-desc">
              No cross-suite bridges match "{query}".
            </p>
          </div>
        ) : (
          <div className="surface-stack">
            {filteredCrossConnections.map((conn, idx) => (
              <button
                key={`${conn.targetSuiteId}-${idx}`}
                type="button"
                className="cross-link-btn"
                onClick={() => onJumpToSuite(conn.targetSuiteId)}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 12,
                    marginBottom: 6,
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.12rem',
                      fontWeight: 600,
                      color: 'var(--accent-primary)',
                    }}
                  >
                    {conn.targetSuiteTitle}
                  </span>
                  <span
                    className="ledger-pill is-accent"
                    style={{ flexShrink: 0 }}
                  >
                    <span>Open Suite</span>
                    <ArrowUpRight size={13} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                </div>

                <div
                  style={{
                    fontSize: '0.84rem',
                    fontWeight: 600,
                    color: 'var(--ink-primary)',
                    marginBottom: 4,
                  }}
                >
                  Bridge concept: {conn.bridgeConcept}
                </div>
                <p className="field-value">{conn.structuralParallel}</p>

                {(conn.keyContrast || conn.teachingBridge) && (
                  <div className="dialectic-split" style={{ marginTop: 10 }}>
                    {conn.keyContrast && (
                      <div>
                        <div className="field-label">Key Contrast</div>
                        <p className="field-value">{conn.keyContrast}</p>
                      </div>
                    )}
                    {conn.teachingBridge && (
                      <div>
                        <div
                          className="field-label"
                          style={{ color: 'var(--accent-primary)' }}
                        >
                          Teaching Bridge
                        </div>
                        <p className="field-value">{conn.teachingBridge}</p>
                      </div>
                    )}
                  </div>
                )}
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Key Distractor Matrix */}
      <section className="section-block" aria-labelledby="distractors-heading">
        <div className="section-head">
          <div>
            <h2 id="distractors-heading" className="section-title">
              Key Distractor Matrix ({filteredDistractors.length})
            </h2>
            <p className="section-desc">
              High-frequency conceptual traps, primary-source disproofs, and
              diagnostic tests that expose false equivalences.
            </p>
          </div>
          <AlertTriangle
            size={18}
            strokeWidth={1.8}
            style={{ color: 'var(--accent-danger)' }}
            aria-hidden="true"
          />
        </div>

        {filteredDistractors.length === 0 ? (
          <div className="surface-panel">
            <p className="section-desc">
              No distractor traps match the active subfield, severity, or search
              filter.
            </p>
          </div>
        ) : (
          <div className="surface-stack">
            {filteredDistractors.map((trap) => {
              const subfieldName = resolveSubfieldLabel(
                trap.subfield,
                suite.subfields,
              );
              return (
                <article key={trap.id} className="surface-panel">
                  <div className="concept-head">
                    <h3 className="concept-title">{trap.trapName}</h3>
                    <div className="suite-meta-row">
                      {trap.severity && (
                        <span className={getSeverityPillClass(trap.severity)}>
                          {trap.severity}
                        </span>
                      )}
                      {subfieldName && (
                        <span className="ledger-pill">{subfieldName}</span>
                      )}
                      <span className="ledger-pill is-danger">
                        {trap.confusedPair}
                      </span>
                    </div>
                  </div>

                  <div className="dialectic-split" style={{ marginTop: 10 }}>
                    <div>
                      <div
                        className="field-label"
                        style={{ color: 'var(--accent-danger)' }}
                      >
                        Why Smart Learners Fall For It
                      </div>
                      <p className="field-value">
                        {trap.whySmartLearnersFallForIt}
                      </p>
                    </div>

                    <div>
                      <div
                        className="field-label"
                        style={{ color: 'var(--accent-valid)' }}
                      >
                        Exact Distinction
                      </div>
                      <p
                        className="field-value"
                        style={{ color: 'var(--ink-primary)' }}
                      >
                        {trap.exactDistinction}
                      </p>
                    </div>
                  </div>

                  {(trap.primarySourceDisproof ||
                    trap.quickDiagnosticTest ||
                    trap.argueToExposeIt) && (
                    <div className="concept-meta-grid" style={{ marginTop: 12 }}>
                      {trap.primarySourceDisproof && (
                        <div>
                          <div className="field-label">
                            Primary-Source Disproof
                          </div>
                          <p className="field-value">
                            {trap.primarySourceDisproof}
                          </p>
                        </div>
                      )}

                      {(trap.quickDiagnosticTest || trap.argueToExposeIt) && (
                        <div className="dialectic-split" style={{ marginTop: 0 }}>
                          {trap.quickDiagnosticTest && (
                            <div>
                              <div className="field-label">
                                Quick Diagnostic Test
                              </div>
                              <p className="field-value">
                                {trap.quickDiagnosticTest}
                              </p>
                            </div>
                          )}
                          {trap.argueToExposeIt && (
                            <div>
                              <div
                                className="field-label"
                                style={{ color: 'var(--accent-primary)' }}
                              >
                                Argue to Expose It
                              </div>
                              <p className="field-value">
                                {trap.argueToExposeIt}
                              </p>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
