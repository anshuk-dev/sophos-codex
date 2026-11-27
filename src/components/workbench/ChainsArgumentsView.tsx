import { ArrowDownRight, BookMarked, Scale } from 'lucide-react';
import type { PhilosophySuite } from '../../types/philosophy';

interface ChainsArgumentsViewProps {
  suite: PhilosophySuite;
}

export function ChainsArgumentsView({ suite }: ChainsArgumentsViewProps) {
  return (
    <div>
      {/* Conceptual & Historical Chains */}
      <section className="section-block" aria-labelledby="chains-heading">
        <div className="section-head">
          <div>
            <h2 id="chains-heading" className="section-title">
              Conceptual &amp; Historical Chains
            </h2>
            <p className="section-desc">
              Trace how each philosophical thesis motivates the next move,
              rupture, or synthesis across primary texts.
            </p>
          </div>
        </div>

        <div className="surface-stack">
          {suite.conceptualChains.map((chain) => (
            <article key={chain.id} className="surface-panel">
              <h3 className="concept-title">{chain.title}</h3>
              <p
                className="measure"
                style={{
                  marginTop: 6,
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
                      <p className="field-value" style={{ color: 'var(--ink-primary)' }}>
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
            </article>
          ))}
        </div>
      </section>

      {/* Formal Argument Reconstructions */}
      <section className="section-block" aria-labelledby="arguments-heading">
        <div className="section-head">
          <div>
            <h2 id="arguments-heading" className="section-title">
              Formal Argument Reconstructions
            </h2>
            <p className="section-desc">
              Explicit premise-to-conclusion inference structures paired with
              canonical objections and counter-replies.
            </p>
          </div>
        </div>

        <div className="surface-stack">
          {suite.argumentReconstructions.map((arg) => (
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
                <Scale
                  size={18}
                  strokeWidth={1.7}
                  style={{ color: 'var(--ink-muted)', flexShrink: 0 }}
                  aria-hidden="true"
                />
              </div>

              <ol className="premises-list">
                {arg.premises.map((premise, idx) => (
                  <li key={idx} className="premise-row">
                    <span className="premise-code">P{idx + 1}</span>
                    <span className="measure">{premise}</span>
                  </li>
                ))}
              </ol>

              <div className="conclusion-row">
                <span className="premise-code" style={{ color: 'var(--accent-primary)' }}>
                  C
                </span>
                <span className="measure">{arg.conclusion}</span>
              </div>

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
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
