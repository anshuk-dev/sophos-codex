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
import { RichText } from '../RichText';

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
  const [protocolQuery, setProtocolQuery] = useState('');
  const [wisdomQuery, setWisdomQuery] = useState('');

  useEffect(() => {
    setSelectedProtocolIdx('all');
    setProtocolQuery('');
    setWisdomQuery('');
  }, [suite.id]);

  const visibleProtocols = useMemo(() => {
    const q = protocolQuery.trim().toLowerCase();
    const base =
      selectedProtocolIdx === 'all'
        ? protocols.map((protocol, idx) => ({ protocol, idx }))
        : protocols[selectedProtocolIdx]
          ? [{ protocol: protocols[selectedProtocolIdx], idx: selectedProtocolIdx }]
          : [];
    if (!q) return base;
    return base.filter(
      ({ protocol }) =>
        protocol.title.toLowerCase().includes(q) ||
        protocol.purpose.toLowerCase().includes(q) ||
        protocol.workedCase.scenario.toLowerCase().includes(q) ||
        protocol.workedCase.diagnosis.toLowerCase().includes(q) ||
        protocol.steps.some(
          (s) =>
            s.phase.toLowerCase().includes(q) ||
            s.operation.toLowerCase().includes(q) ||
            s.edgeCaseFailure.toLowerCase().includes(q),
        ),
    );
  }, [protocols, selectedProtocolIdx, protocolQuery]);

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
              value={protocolQuery}
              onChange={(e) => setProtocolQuery(e.target.value)}
              placeholder={`Search across ${protocols.length} operational protocols, edge-case failures, and worked cases...`}
              aria-label="Search operational protocols"
              className="workbench-search-input"
            />
            {protocolQuery && (
              <button
                type="button"
                className="workbench-search-clear"
                onClick={() => setProtocolQuery('')}
                aria-label="Clear protocol search"
              >
                <X size={13} strokeWidth={1.8} />
              </button>
            )}
          </div>

          {protocols.length > 1 && (
            <div
              className="filter-row"
              role="group"
              aria-label="Select operational protocol"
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
        </div>

        <div className="surface-stack" style={{ gap: 22 }}>
          {visibleProtocols.map(({ protocol, idx }) => {
            const subfieldName = resolveSubfieldLabel(
              protocol.subfield,
              suite.subfields,
            );
            return (
              <div key={protocol.id ?? idx}>
                <article className="surface-panel protocol-panel">
                  <div className="protocol-header">
                    <div className="concept-head" style={{ marginBottom: 6 }}>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'baseline',
                          gap: 10,
                          flexWrap: 'wrap',
                        }}
                      >
                        <span className="font-mono tabular protocol-code">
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
                    <p
                      className="field-value"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      <RichText text={protocol.purpose} />
                    </p>
                  </div>

                  {protocol.steps.map((step, stepIdx) => (
                    <div key={stepIdx} className="protocol-step-row">
                      <div className="protocol-step-head">
                        <span className="font-mono tabular protocol-step-badge">
                          Step {stepIdx + 1}
                        </span>
                        <h4 className="protocol-step-title">{step.phase}</h4>
                      </div>

                      <p className="protocol-operation">
                        <RichText text={step.operation} />
                      </p>

                      <div className="protocol-failure-note">
                        <AlertCircle
                          size={14}
                          strokeWidth={1.8}
                          style={{ flexShrink: 0, marginTop: 2 }}
                          aria-hidden="true"
                        />
                        <span>
                          <strong>Edge-case failure:</strong>{' '}
                          <RichText text={step.edgeCaseFailure} />
                        </span>
                      </div>
                    </div>
                  ))}
                </article>

                {/* Sibling Worked Diagnostic Case & Debate/Teaching Application */}
                <article className="surface-panel worked-case-panel">
                  <div className="worked-case-head">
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
                    <div className="concept-slot">
                      <div className="field-label">Scenario</div>
                      <p
                        className="field-value"
                        style={{ color: 'var(--ink-primary)' }}
                      >
                        <RichText text={protocol.workedCase.scenario} />
                      </p>
                    </div>
                    <div className="concept-slot is-valid">
                      <div className="field-label">Operational Diagnosis</div>
                      <p
                        className="field-value"
                        style={{ color: 'var(--ink-primary)' }}
                      >
                        <RichText text={protocol.workedCase.diagnosis} />
                      </p>
                    </div>
                  </div>

                  {protocol.applyInDebateOrTeaching && (
                    <div className="apply-teaching-band">
                      <div className="concept-slot is-playbook">
                        <div className="field-label">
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
                          <RichText text={protocol.applyInDebateOrTeaching} />
                        </p>
                      </div>
                    </div>
                  )}
                </article>
              </div>
            );
          })}

          {visibleProtocols.length === 0 && (
            <div className="surface-panel">
              <p className="section-desc">
                No protocols match "{protocolQuery}".
              </p>
            </div>
          )}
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

        <div className="surface-panel wisdom-ledger">
          {filteredWisdom.map((item, idx) => (
            <div key={idx} className="wisdom-row">
              <span className="font-mono tabular wisdom-index">
                <Bookmark size={12} strokeWidth={1.8} aria-hidden="true" />
                {String(idx + 1).padStart(2, '0')}
              </span>
              <p className="wisdom-anchor-text">
                <RichText text={item} />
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
