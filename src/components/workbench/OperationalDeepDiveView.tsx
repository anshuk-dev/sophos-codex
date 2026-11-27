import { AlertCircle, Bookmark, Cpu, Lightbulb } from 'lucide-react';
import type { PhilosophySuite } from '../../types/philosophy';

interface OperationalDeepDiveViewProps {
  suite: PhilosophySuite;
}

export function OperationalDeepDiveView({ suite }: OperationalDeepDiveViewProps) {
  const { operationalAnalysis, wisdomOutline } = suite;

  return (
    <div>
      {/* Operational Protocol */}
      <section className="section-block" aria-labelledby="operational-heading">
        <div className="section-head">
          <div>
            <h2 id="operational-heading" className="section-title">
              {operationalAnalysis.title}
            </h2>
            <p className="section-desc">{operationalAnalysis.purpose}</p>
          </div>
          <Cpu
            size={20}
            strokeWidth={1.7}
            style={{ color: 'var(--accent-primary)' }}
            aria-hidden="true"
          />
        </div>

        <div className="surface-panel" style={{ padding: 0, overflow: 'hidden' }}>
          {operationalAnalysis.steps.map((step, index) => (
            <div
              key={index}
              style={{
                padding: '18px 22px',
                borderBottom:
                  index < operationalAnalysis.steps.length - 1
                    ? '1px solid var(--border-hairline)'
                    : 'none',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: 10,
                  marginBottom: 6,
                }}
              >
                <span
                  className="font-mono tabular"
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    color: 'var(--accent-primary)',
                  }}
                >
                  Step {index + 1}
                </span>
                <h3
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.12rem',
                    fontWeight: 600,
                    color: 'var(--ink-primary)',
                  }}
                >
                  {step.phase}
                </h3>
              </div>

              <p
                className="measure"
                style={{
                  fontSize: '0.92rem',
                  color: 'var(--ink-primary)',
                  marginBottom: 10,
                }}
              >
                {step.operation}
              </p>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 7,
                  fontSize: '0.825rem',
                  color: 'var(--accent-danger)',
                  maxWidth: '66ch',
                }}
              >
                <AlertCircle
                  size={14}
                  strokeWidth={1.8}
                  style={{ flexShrink: 0, marginTop: 3 }}
                  aria-hidden="true"
                />
                <span>
                  <strong>Edge-case failure:</strong> {step.edgeCaseFailure}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Worked Case */}
        <article
          className="surface-panel"
          style={{
            marginTop: 16,
            backgroundColor: 'var(--bg-tint)',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              marginBottom: 12,
            }}
          >
            <Lightbulb
              size={17}
              strokeWidth={1.8}
              style={{ color: 'var(--accent-primary)' }}
              aria-hidden="true"
            />
            <h3 className="concept-title">Worked Diagnostic Case</h3>
          </div>

          <div className="dialectic-split" style={{ marginTop: 0, paddingTop: 0, borderTop: 'none' }}>
            <div>
              <div className="field-label">Scenario</div>
              <p className="field-value" style={{ color: 'var(--ink-primary)' }}>
                {operationalAnalysis.workedCase.scenario}
              </p>
            </div>
            <div>
              <div
                className="field-label"
                style={{ color: 'var(--accent-valid)' }}
              >
                Operational Diagnosis
              </div>
              <p className="field-value" style={{ color: 'var(--ink-primary)' }}>
                {operationalAnalysis.workedCase.diagnosis}
              </p>
            </div>
          </div>
        </article>
      </section>

      {/* Outline of Wisdom & Recall Anchors */}
      <section className="section-block" aria-labelledby="wisdom-heading">
        <div className="section-head">
          <div>
            <h2 id="wisdom-heading" className="section-title">
              Outline of Wisdom &amp; Recall Anchors
            </h2>
            <p className="section-desc">
              Compressed structural principles designed for durable recall under
              exam or dialectical pressure.
            </p>
          </div>
        </div>

        <div className="surface-panel" style={{ padding: 0, overflow: 'hidden' }}>
          {wisdomOutline.map((item, idx) => (
            <div
              key={idx}
              style={{
                display: 'grid',
                gridTemplateColumns: '38px minmax(0, 1fr)',
                gap: 12,
                alignItems: 'baseline',
                padding: '14px 20px',
                borderBottom:
                  idx < wisdomOutline.length - 1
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
                  fontSize: '1.02rem',
                  lineHeight: 1.55,
                  color: 'var(--ink-primary)',
                }}
              >
                {item}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
