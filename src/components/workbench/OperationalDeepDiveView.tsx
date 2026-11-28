import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Bookmark,
  Cpu,
  GraduationCap,
  Lightbulb,
  Search,
  X,
} from 'lucide-react';
import type { OperationalProtocol, PhilosophySuite } from '../../types/philosophy';
import { resolveSubfieldLabel } from '../../utils/storage';

interface OperationalDeepDiveViewProps {
  suite: PhilosophySuite;
}

export function OperationalDeepDiveView({ suite }: OperationalDeepDiveViewProps) {
  const protocols = useMemo<OperationalProtocol[]>(
    () => [suite.operationalAnalysis, ...(suite.additionalProtocols ?? [])],
    [suite.operationalAnalysis, suite.additionalProtocols],
  );

  const [selectedProtocolIdx, setSelectedProtocolIdx] = useState<'all' | number>(
    'all',
  );
  const [wisdomQuery, setWisdomQuery] = useState('');

  useEffect(() => {
    setSelectedProtocolIdx('all');
    setWisdomQuery('');
  }, [suite.id]);

  const visibleProtocols = useMemo(() => {
    if (selectedProtocolIdx === 'all') {
      return protocols.map((protocol, idx) => ({ protocol, idx }));
    }
    const picked = protocols[selectedProtocolIdx];
    return picked ? [{ protocol: picked, idx: selectedProtocolIdx }] : [];
  }, [protocols, selectedProtocolIdx]);

  const filteredWisdom = useMemo(() => {
    const q = wisdomQuery.trim().toLowerCase();
    if (!q) return suite.wisdomOutline;
    return suite.wisdomOutline.filter((anchor) =>
      anchor.toLowerCase().includes(q),
    );
  }, [suite.wisdomOutline, wisdomQuery]);

  return (
    <div>
      {/* Operational Protocols Selector & Stack */}
      <section className="section-block" aria-labelledby="operational-heading">
        <div className="section-head">
          <div>
            <h2 id="operational-heading" className="section-title">
              Operational Diagnostic Protocols ({protocols.length})
            </h2>
            <p className="section-desc">
              Step-by-step analytical procedures, edge-case failure modes, worked
              diagnostic cases, and debate or seminar applications.
            </p>
          </div>
          <Cpu
            size={20}
            strokeWidth={1.7}
            style={{ color: 'var(--accent-primary)' }}
            aria-hidden="true"
          />
        </div>

        {protocols.length > 1 && (
          <div
            className="filter-row"
            role="group"
            aria-label="Select operational protocol"
            style={{ marginBottom: 16 }}
          >
            <button
              type="button"
              className={`filter-pill tabular ${selectedProtocolIdx === 'all' ? 'is-active' : ''}`}
              onClick={() => setSelectedProtocolIdx('all')}
            >
              All Protocols ({protocols.length})
            </button>
            {protocols.map((prot, idx) => (
              <button
                key={prot.id ?? idx}
                type="button"
                className={`filter-pill tabular ${selectedProtocolIdx === idx ? 'is-active' : ''}`}
                onClick={() => setSelectedProtocolIdx(idx)}
              >
                {String(idx + 1).padStart(2, '0')} · {prot.title}
              </button>
            ))}
          </div>
        )}

        <div className="surface-stack" style={{ gap: 22 }}>
          {visibleProtocols.map(({ protocol, idx }) => {
            const subfieldName = resolveSubfieldLabel(
              protocol.subfield,
              suite.subfields,
            );
            return (
              <div key={protocol.id ?? idx}>
                <article
                  className="surface-panel"
                  style={{ padding: 0, overflow: 'hidden' }}
                >
                  <div
                    style={{
                      padding: '18px 22px',
                      borderBottom: '1px solid var(--border-hairline)',
                    }}
                  >
                    <div className="concept-head" style={{ marginBottom: 6 }}>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'baseline',
                          gap: 10,
                          flexWrap: 'wrap',
                        }}
                      >
                        <span
                          className="font-mono tabular"
                          style={{
                            fontSize: '0.76rem',
                            fontWeight: 600,
                            color: 'var(--accent-primary)',
                          }}
                        >
                          Protocol {String(idx + 1).padStart(2, '0')}
                        </span>
                        <h3 className="concept-title">{protocol.title}</h3>
                      </div>
                      {subfieldName && (
                        <span className="ledger-pill is-accent">
                          {subfieldName}
                        </span>
                      )}
                    </div>
                    <p className="field-value" style={{ color: 'var(--ink-secondary)' }}>
                      {protocol.purpose}
                    </p>
                  </div>

                  {protocol.steps.map((step, stepIdx) => (
                    <div
                      key={stepIdx}
                      style={{
                        padding: '16px 22px',
                        borderBottom:
                          stepIdx < protocol.steps.length - 1
                            ? '1px solid var(--border-hairline)'
                            : 'none',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'baseline',
                          gap: 10,
                          marginBottom: 5,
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
                          Step {stepIdx + 1}
                        </span>
                        <h4
                          style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: '1.08rem',
                            fontWeight: 600,
                            color: 'var(--ink-primary)',
                          }}
                        >
                          {step.phase}
                        </h4>
                      </div>

                      <p
                        className="measure"
                        style={{
                          fontSize: '0.91rem',
                          color: 'var(--ink-primary)',
                          marginBottom: 8,
                        }}
                      >
                        {step.operation}
                      </p>

                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: 7,
                          fontSize: '0.82rem',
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
                </article>

                {/* Sibling Worked Diagnostic Case & Debate/Teaching Application */}
                <article
                  className="surface-panel"
                  style={{
                    marginTop: 10,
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
                    <h4 className="concept-title" style={{ fontSize: '1.08rem' }}>
                      Worked Diagnostic Case — Protocol{' '}
                      {String(idx + 1).padStart(2, '0')}
                    </h4>
                  </div>

                  <div
                    className="dialectic-split"
                    style={{ marginTop: 0, paddingTop: 0, borderTop: 'none' }}
                  >
                    <div>
                      <div className="field-label">Scenario</div>
                      <p
                        className="field-value"
                        style={{ color: 'var(--ink-primary)' }}
                      >
                        {protocol.workedCase.scenario}
                      </p>
                    </div>
                    <div>
                      <div
                        className="field-label"
                        style={{ color: 'var(--accent-valid)' }}
                      >
                        Operational Diagnosis
                      </div>
                      <p
                        className="field-value"
                        style={{ color: 'var(--ink-primary)' }}
                      >
                        {protocol.workedCase.diagnosis}
                      </p>
                    </div>
                  </div>

                  {protocol.applyInDebateOrTeaching && (
                    <div
                      style={{
                        marginTop: 14,
                        paddingTop: 12,
                        borderTop: '1px solid var(--border-hairline)',
                      }}
                    >
                      <div
                        className="field-label"
                        style={{
                          color: 'var(--accent-primary)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 5,
                        }}
                      >
                        <GraduationCap
                          size={13}
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                        <span>Apply in Debate or Teaching</span>
                      </div>
                      <p
                        className="field-value"
                        style={{ color: 'var(--ink-primary)' }}
                      >
                        {protocol.applyInDebateOrTeaching}
                      </p>
                    </div>
                  )}
                </article>
              </div>
            );
          })}
        </div>
      </section>

      {/* Outline of Wisdom & Recall Anchors */}
      <section className="section-block" aria-labelledby="wisdom-heading">
        <div className="section-head">
          <div>
            <h2 id="wisdom-heading" className="section-title">
              Outline of Wisdom &amp; Recall Anchors ({filteredWisdom.length}/
              {suite.wisdomOutline.length})
            </h2>
            <p className="section-desc">
              Compressed structural principles designed for durable recall under
              exam or dialectical pressure.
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
            placeholder={`Search ${suite.wisdomOutline.length} recall anchors...`}
            aria-label="Filter recall anchors"
            className="workbench-search-input"
          />
          {wisdomQuery && (
            <button
              type="button"
              className="workbench-search-clear"
              onClick={() => setWisdomQuery('')}
              aria-label="Clear recall filter"
            >
              <X size={13} strokeWidth={1.8} />
            </button>
          )}
        </div>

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
                  fontSize: '1.01rem',
                  lineHeight: 1.55,
                  color: 'var(--ink-primary)',
                }}
              >
                {item}
              </p>
            </div>
          ))}
          {filteredWisdom.length === 0 && (
            <div style={{ padding: '16px 20px' }}>
              <p className="section-desc">
                No wisdom anchors match "{wisdomQuery}".
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
