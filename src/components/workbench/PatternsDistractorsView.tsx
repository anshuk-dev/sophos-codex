import {
  AlertTriangle,
  ArrowUpRight,
  GitMerge,
  Link2,
} from 'lucide-react';
import type { PhilosophySuite } from '../../types/philosophy';

interface PatternsDistractorsViewProps {
  suite: PhilosophySuite;
  onJumpToSuite: (suiteId: string) => void;
}

export function PatternsDistractorsView({
  suite,
  onJumpToSuite,
}: PatternsDistractorsViewProps) {
  const { connectionsAndPatterns, keyDistractors } = suite;

  return (
    <div>
      {/* Recurring Structural Patterns */}
      <section className="section-block" aria-labelledby="patterns-heading">
        <div className="section-head">
          <div>
            <h2 id="patterns-heading" className="section-title">
              Recurring Structural Patterns
            </h2>
            <p className="section-desc">
              Invariant philosophical architectures that reappear across epochs,
              schools, and technical debates.
            </p>
          </div>
          <GitMerge
            size={18}
            strokeWidth={1.8}
            style={{ color: 'var(--accent-primary)' }}
            aria-hidden="true"
          />
        </div>

        <div className="surface-grid-2">
          {connectionsAndPatterns.recurringPatterns.map((pat, idx) => (
            <article key={idx} className="surface-panel">
              <h3
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.12rem',
                  fontWeight: 600,
                  marginBottom: 8,
                  color: 'var(--ink-primary)',
                }}
              >
                {pat.name}
              </h3>
              <p className="field-value">{pat.mechanics}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Cross-Suite Connections (Clickable Jump Links) */}
      <section className="section-block" aria-labelledby="cross-heading">
        <div className="section-head">
          <div>
            <h2 id="cross-heading" className="section-title">
              Cross-Suite Bridges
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

        <div className="surface-stack">
          {connectionsAndPatterns.crossConnections.map((conn, idx) => (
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
            </button>
          ))}
        </div>
      </section>

      {/* Key Distractor Matrix */}
      <section className="section-block" aria-labelledby="distractors-heading">
        <div className="section-head">
          <div>
            <h2 id="distractors-heading" className="section-title">
              Key Distractor Matrix
            </h2>
            <p className="section-desc">
              High-frequency conceptual traps, false equivalences, and
              misattributions that tempt well-read learners.
            </p>
          </div>
          <AlertTriangle
            size={18}
            strokeWidth={1.8}
            style={{ color: 'var(--accent-danger)' }}
            aria-hidden="true"
          />
        </div>

        <div className="surface-stack">
          {keyDistractors.map((trap) => (
            <article key={trap.id} className="surface-panel">
              <div className="concept-head">
                <h3 className="concept-title">{trap.trapName}</h3>
                <span className="ledger-pill is-danger">
                  {trap.confusedPair}
                </span>
              </div>

              <div className="dialectic-split" style={{ marginTop: 10 }}>
                <div>
                  <div
                    className="field-label"
                    style={{ color: 'var(--accent-danger)' }}
                  >
                    Why Smart Learners Fall For It
                  </div>
                  <p className="field-value">{trap.whySmartLearnersFallForIt}</p>
                </div>

                <div>
                  <div
                    className="field-label"
                    style={{ color: 'var(--accent-valid)' }}
                  >
                    Exact Distinction
                  </div>
                  <p className="field-value" style={{ color: 'var(--ink-primary)' }}>
                    {trap.exactDistinction}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
