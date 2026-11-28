import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  BookMarked,
  Bookmark,
  CheckCircle2,
  ChevronDown,
  Compass,
  Cpu,
  GraduationCap,
  Lightbulb,
  Link2,
  Search,
  X,
  XCircle,
} from 'lucide-react';
import { SUITE_CATALOG } from '../../data/registry';
import { RichText } from '../RichText';
import type {
  CoreConcept,
  DifficultyTier,
  PhilosophySuite,
} from '../../types/philosophy';
import {
  TIERS,
  buildSubfieldOptions,
  getTierPillClass,
  matchesSubfield,
  resolveSubfieldLabel,
} from '../../utils/storage';

interface ConceptsLadderViewProps {
  suite: PhilosophySuite;
  focusConceptTarget?: { id: string; nonce: number } | null;
  onPracticeTier: (tier: DifficultyTier) => void;
  onJumpToExam: () => void;
  onJumpToSuite: (suiteId: string) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export function ConceptsLadderView({
  suite,
  focusConceptTarget = null,
  onPracticeTier,
  onJumpToExam,
  onJumpToSuite,
}: ConceptsLadderViewProps) {
  const [selectedTier, setSelectedTier] = useState<'All' | DifficultyTier>('All');
  const [selectedSubfield, setSelectedSubfield] = useState<string>('All');
  const [conceptQuery, setConceptQuery] = useState('');
  const [dossierOpen, setDossierOpen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1100 : true,
  );
  const [inspectedSubfieldId, setInspectedSubfieldId] = useState<string | null>(
    null,
  );
  const [highlightedConceptId, setHighlightedConceptId] = useState<
    string | null
  >(null);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [expandAllConcepts, setExpandAllConcepts] = useState(false);
  const [specimenChoice, setSpecimenChoice] = useState<number | null>(null);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1100) {
        setDossierOpen(true);
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    setSpecimenChoice(null);
    setSelectedTier('All');
    setSelectedSubfield('All');
    setConceptQuery('');
    setExpandedIds({});
    setExpandAllConcepts(false);
    setDossierOpen(
      typeof window !== 'undefined' ? window.innerWidth >= 1100 : true,
    );
    setInspectedSubfieldId(suite.subfields?.[0]?.id ?? null);
    setHighlightedConceptId(null);
  }, [suite.id, suite.subfields]);

  const subfieldOptions = useMemo(() => buildSubfieldOptions(suite), [suite]);
  const hasAtlas = (suite.subfields?.length ?? 0) > 0;

  const conceptMap = useMemo(() => {
    const map = new Map<string, CoreConcept>();
    for (const c of suite.coreConcepts) {
      map.set(c.id, c);
    }
    return map;
  }, [suite.coreConcepts]);

  const suiteMetaMap = useMemo(() => {
    const map = new Map<string, { code: string; title: string }>();
    for (const meta of SUITE_CATALOG) {
      map.set(meta.id, { code: meta.code, title: meta.title });
    }
    return map;
  }, []);

  const specimenQuestion = useMemo(() => {
    return (
      suite.questions.find((q) => q.tier === 'Expert') ??
      suite.questions[suite.questions.length - 1] ??
      null
    );
  }, [suite.questions]);

  const conceptsInSubfield = useMemo(() => {
    if (selectedSubfield === 'All') return suite.coreConcepts;
    return suite.coreConcepts.filter((c) =>
      matchesSubfield(selectedSubfield, c.subfield, suite.subfields),
    );
  }, [suite.coreConcepts, selectedSubfield, suite.subfields]);

  const filteredConcepts = useMemo(() => {
    const q = conceptQuery.trim().toLowerCase();
    return conceptsInSubfield.filter((c) => {
      if (selectedTier !== 'All' && c.tier !== selectedTier) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.definition.toLowerCase().includes(q) ||
        c.mechanism.toLowerCase().includes(q) ||
        (c.intuitiveAnalogy?.toLowerCase().includes(q) ?? false) ||
        (c.nuanceAndEdgeCases?.toLowerCase().includes(q) ?? false) ||
        (c.argueAndTeachPlaybook?.toLowerCase().includes(q) ?? false) ||
        c.primarySource.toLowerCase().includes(q) ||
        c.recallAnchor.toLowerCase().includes(q) ||
        (c.subfield?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [conceptsInSubfield, selectedTier, conceptQuery]);

  const scrollAndHighlightConcept = (conceptId: string) => {
    const isCurrentlyVisible = filteredConcepts.some((c) => c.id === conceptId);
    if (!isCurrentlyVisible) {
      setSelectedSubfield('All');
      setSelectedTier('All');
      setConceptQuery('');
    }
    setExpandedIds((prev) => ({ ...prev, [conceptId]: true }));
    setHighlightedConceptId(conceptId);
    window.setTimeout(() => {
      const el = document.getElementById(`concept-${conceptId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 60);
  };

  useEffect(() => {
    if (!focusConceptTarget) return;
    if (conceptMap.has(focusConceptTarget.id)) {
      scrollAndHighlightConcept(focusConceptTarget.id);
    }
  }, [focusConceptTarget, conceptMap]);

  useEffect(() => {
    if (!highlightedConceptId) return;
    const timer = window.setTimeout(() => {
      setHighlightedConceptId(null);
    }, 3200);
    return () => window.clearTimeout(timer);
  }, [highlightedConceptId]);

  const activeSubfieldOverview = useMemo(() => {
    if (!suite.subfields || suite.subfields.length === 0) return null;
    if (selectedSubfield !== 'All') {
      return (
        suite.subfields.find((sf) => sf.id === selectedSubfield) ??
        suite.subfields[0]
      );
    }
    if (inspectedSubfieldId) {
      return (
        suite.subfields.find((sf) => sf.id === inspectedSubfieldId) ??
        suite.subfields[0]
      );
    }
    return suite.subfields[0];
  }, [suite.subfields, selectedSubfield, inspectedSubfieldId]);

  const specimenSelectedTrap =
    specimenQuestion &&
    specimenChoice !== null &&
    specimenChoice !== specimenQuestion.correctIndex
      ? specimenQuestion.distractorAnalysis[specimenChoice]
      : specimenQuestion
        ? Object.values(specimenQuestion.distractorAnalysis)[0]
        : undefined;

  const hasActiveFilters =
    selectedSubfield !== 'All' ||
    selectedTier !== 'All' ||
    conceptQuery.trim().length > 0;

  return (
    <div>
      {/* 4-Column Apple Bento Progression Grid */}
      <section className="section-block" aria-labelledby="ladder-heading">
        <div className="section-head" style={{ marginBottom: 10 }}>
          <div>
            <h2
              id="ladder-heading"
              className="section-title"
              style={{ fontSize: '1.18rem' }}
            >
              Basic-to-Expert Progression
            </h2>
          </div>
        </div>

        <div className="ladder-list">
          {suite.progressionLadder.map((stage) => {
            const isSpotlight = stage.tier === 'Expert';
            return (
              <div
                key={stage.tier}
                className={`ladder-row ${isSpotlight ? 'is-spotlight' : ''}`}
              >
                <div className="ladder-tier-col">
                  <span className={getTierPillClass(stage.tier)}>
                    {stage.tier}
                  </span>
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() => onPracticeTier(stage.tier)}
                    title={`Drill ${stage.tier} exam questions`}
                  >
                    <span>Drill {stage.tier}</span>
                    <ArrowRight size={12} strokeWidth={1.8} aria-hidden="true" />
                  </button>
                </div>

                <div className="ladder-body">
                  <div className="ladder-focus">
                    <RichText text={stage.focus} />
                  </div>
                  <p className="ladder-competency">
                    <RichText text={stage.competency} />
                  </p>
                  <p className="ladder-check">
                    <strong>Diagnostic:</strong>{' '}
                    <RichText text={stage.diagnosticCheck} />
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Live Diagnostic Specimen */}
      {specimenQuestion && (
        <section
          className="section-block"
          aria-labelledby="specimen-heading"
          style={{ marginTop: 12 }}
        >
          <article className="surface-panel specimen-panel">
            <div className="concept-head" style={{ marginBottom: 6 }}>
              <h2
                id="specimen-heading"
                className="section-title"
                style={{ fontSize: '1.08rem' }}
              >
                Live Diagnostic Specimen
              </h2>
              <div className="suite-meta-row">
                <span className={getTierPillClass(specimenQuestion.tier)}>
                  {specimenQuestion.tier}
                </span>
                <span className="ledger-pill font-mono tabular">
                  Q{String(specimenQuestion.number).padStart(2, '0')} ·{' '}
                  {specimenQuestion.topic}
                </span>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={onJumpToExam}
                >
                  <span>Full {suite.questions.length}-Q Bank</span>
                  <ArrowRight size={12} strokeWidth={1.8} aria-hidden="true" />
                </button>
              </div>
            </div>

            <p className="specimen-stem">
              <RichText text={specimenQuestion.stem} />
            </p>

            <div
              className="specimen-options"
              role="radiogroup"
              aria-label="Diagnostic specimen options"
            >
              {specimenQuestion.options.map((opt, idx) => {
                const isSelected = specimenChoice === idx;
                const isCorrect = idx === specimenQuestion.correctIndex;
                const revealed = specimenChoice !== null;

                let cls = '';
                if (revealed) {
                  if (isCorrect) cls = 'is-correct';
                  else if (isSelected) cls = 'is-wrong';
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    className={`option-btn specimen-option ${cls}`}
                    onClick={() => setSpecimenChoice(idx)}
                  >
                    <span className="option-letter">
                      {OPTION_LETTERS[idx]}
                    </span>
                    <span>
                      <RichText text={opt} />
                    </span>
                    {revealed && isCorrect && (
                      <CheckCircle2
                        size={15}
                        strokeWidth={1.8}
                        style={{ color: 'var(--accent-valid)', marginTop: 2 }}
                        aria-hidden="true"
                      />
                    )}
                    {revealed && isSelected && !isCorrect && (
                      <XCircle
                        size={15}
                        strokeWidth={1.8}
                        style={{ color: 'var(--accent-danger)', marginTop: 2 }}
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {specimenChoice !== null && (
              <div className="specimen-feedback">
                <div className="specimen-feedback-correct">
                  <strong>
                    {specimenChoice === specimenQuestion.correctIndex
                      ? 'Correct — '
                      : `Answer (${OPTION_LETTERS[specimenQuestion.correctIndex]}) — `}
                  </strong>
                  <RichText text={specimenQuestion.correctExplanation} />{' '}
                  <span style={{ color: 'var(--ink-muted)' }}>
                    [{specimenQuestion.sourceAnchor}]
                  </span>
                </div>

                {specimenSelectedTrap && (
                  <div className="specimen-feedback-trap">
                    <AlertTriangle
                      size={13}
                      strokeWidth={1.8}
                      style={{
                        color: 'var(--accent-danger)',
                        flexShrink: 0,
                        marginTop: 2,
                      }}
                      aria-hidden="true"
                    />
                    <span>
                      <strong>{specimenSelectedTrap.trapName}:</strong>{' '}
                      <RichText text={specimenSelectedTrap.refutation} />
                    </span>
                  </div>
                )}

                <div style={{ marginTop: 10 }}>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={onJumpToExam}
                  >
                    <span>
                      Continue in Full {suite.questions.length}-Q Exam
                    </span>
                    <ArrowRight size={13} strokeWidth={1.8} aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </article>
        </section>
      )}

      {/* Core Concepts & Subfield Atlas */}
      <section className="section-block" aria-labelledby="concepts-heading">
        <div className="section-head">
          <div>
            <h2 id="concepts-heading" className="section-title">
              Core Concepts &amp; Subfield Atlas ({suite.coreConcepts.length})
            </h2>
            <p className="section-desc">
              Explore subfields, canonical definitions, intuitive analogies,
              operational mechanisms, edge-case nuances, and seminar playbooks.
            </p>
          </div>
        </div>

        {/* Concept Search + Tier Filter Bar */}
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
              value={conceptQuery}
              onChange={(e) => setConceptQuery(e.target.value)}
              placeholder={`Search ${suite.coreConcepts.length} concepts, analogies, nuances, or sources...`}
              aria-label="Search concepts"
              className="workbench-search-input"
            />
            {conceptQuery && (
              <button
                type="button"
                className="workbench-search-clear"
                onClick={() => setConceptQuery('')}
                aria-label="Clear concept search"
              >
                <X size={13} strokeWidth={1.8} />
              </button>
            )}
          </div>

          <div
            className="filter-row"
            role="group"
            aria-label="Filter concepts by tier"
          >
            <button
              type="button"
              className={`filter-pill tabular ${selectedTier === 'All' ? 'is-active' : ''}`}
              onClick={() => setSelectedTier('All')}
            >
              All Tiers ({conceptsInSubfield.length})
            </button>
            {TIERS.map((tier) => {
              const count = conceptsInSubfield.filter(
                (c) => c.tier === tier,
              ).length;
              return (
                <button
                  key={tier}
                  type="button"
                  className={`filter-pill tabular ${selectedTier === tier ? 'is-active' : ''}`}
                  onClick={() => setSelectedTier(tier)}
                >
                  {tier} ({count})
                </button>
              );
            })}
          </div>
        </div>

        <div
          className={
            hasAtlas ? 'concepts-atlas-layout' : 'concepts-single-layout'
          }
        >
          {/* Unified Subfield Atlas Menu/Column (2-col on >= 1100px, pill strip on < 1100px) */}
          {hasAtlas && suite.subfields && (
            <aside
              className="subfield-atlas surface-panel"
              aria-label="Subfield Atlas"
            >
              <div className="atlas-desktop-head">
                <div className="atlas-title-row">
                  <Compass
                    size={15}
                    strokeWidth={1.8}
                    style={{ color: 'var(--accent-primary)' }}
                    aria-hidden="true"
                  />
                  <h3 className="atlas-heading">Subfield Atlas</h3>
                </div>
                <span className="ledger-pill font-mono tabular">
                  {suite.subfields.length}
                </span>
              </div>

              <div
                className="atlas-nav-list"
                role="group"
                aria-label="Filter concepts by subfield"
              >
                <button
                  type="button"
                  className={`atlas-nav-item ${selectedSubfield === 'All' ? 'is-active' : ''}`}
                  onClick={() => setSelectedSubfield('All')}
                >
                  <span className="atlas-nav-title">All Subfields</span>
                  <span className="atlas-nav-count tabular">
                    {suite.coreConcepts.length}
                  </span>
                </button>

                {(subfieldOptions.length > 0
                  ? suite.subfields
                  : []
                ).map((sf) => {
                  const count = suite.coreConcepts.filter((c) =>
                    matchesSubfield(sf.id, c.subfield, suite.subfields),
                  ).length;
                  const active = selectedSubfield === sf.id;
                  return (
                    <button
                      key={sf.id}
                      type="button"
                      data-subfield={sf.id}
                      className={`atlas-nav-item ${active ? 'is-active' : ''}`}
                      onClick={() => {
                        setSelectedSubfield(sf.id);
                        setInspectedSubfieldId(sf.id);
                        setDossierOpen(true);
                      }}
                    >
                      <span className="atlas-nav-main">
                        <span className="atlas-nav-title">{sf.name}</span>
                        <span className="atlas-nav-summary">{sf.summary}</span>
                      </span>
                      <span className="atlas-nav-count tabular">{count}</span>
                    </button>
                  );
                })}
              </div>

              {activeSubfieldOverview && (
                <details
                  className="atlas-dossier-details"
                  open={dossierOpen}
                  onToggle={(e) =>
                    setDossierOpen((e.currentTarget as HTMLDetailsElement).open)
                  }
                >
                  <summary className="atlas-dossier-summary">
                    <span>
                      {selectedSubfield === 'All'
                        ? `Subfield Preview: ${activeSubfieldOverview.name}`
                        : `${activeSubfieldOverview.name} Dossier`}
                    </span>
                    <ChevronDown
                      size={14}
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="atlas-dossier">
                    <div
                      className="field-label"
                      style={{ color: 'var(--accent-primary)' }}
                    >
                      {selectedSubfield === 'All'
                        ? `Subfield Preview · ${activeSubfieldOverview.name}`
                        : activeSubfieldOverview.name}
                    </div>
                    <p className="atlas-dossier-text">
                      <RichText text={activeSubfieldOverview.summary} />
                    </p>
                    <div className="atlas-dossier-field">
                      <div className="field-label">Core Tension</div>
                      <p className="atlas-dossier-text">
                        <RichText text={activeSubfieldOverview.coreTension} />
                      </p>
                    </div>
                    <div className="atlas-dossier-field">
                      <div className="field-label">Why Often Overlooked</div>
                      <p className="atlas-dossier-text">
                        <RichText
                          text={activeSubfieldOverview.whyOftenOverlooked}
                        />
                      </p>
                    </div>
                  </div>
                </details>
              )}
            </aside>
          )}

          {/* Concepts Content Column */}
          <div className="concepts-content-col">
            <div className="concepts-status-bar">
              <span className="font-mono tabular">
                Showing {filteredConcepts.length} of {suite.coreConcepts.length}{' '}
                concepts
              </span>
              <div className="suite-meta-row">
                <button
                  type="button"
                  className="scholia-inline-toggle"
                  onClick={() => {
                    const next = !expandAllConcepts;
                    setExpandAllConcepts(next);
                    if (!next) setExpandedIds({});
                  }}
                >
                  {expandAllConcepts ? 'Collapse Deep Analysis' : 'Expand All Analysis'}
                </button>
                {hasActiveFilters && (
                  <button
                    type="button"
                    className="scholia-inline-toggle"
                    onClick={() => {
                      setSelectedSubfield('All');
                      setSelectedTier('All');
                      setConceptQuery('');
                    }}
                  >
                    Clear filters
                  </button>
                )}
              </div>
            </div>

            <div className="surface-stack">
              {filteredConcepts.map((concept, idx) => {
                const subfieldName = resolveSubfieldLabel(
                  concept.subfield,
                  suite.subfields,
                );
                const isHighlighted = highlightedConceptId === concept.id;
                const isExpanded =
                  expandAllConcepts || (expandedIds[concept.id] ?? idx === 0);

                return (
                  <article
                    key={concept.id}
                    id={`concept-${concept.id}`}
                    className={`surface-panel ${isHighlighted ? 'is-linked-highlight' : ''}`}
                  >
                    <div className="concept-head">
                      <h3 className="concept-title">{concept.name}</h3>
                      <div className="suite-meta-row">
                        {subfieldName && (
                          <span className="ledger-pill">{subfieldName}</span>
                        )}
                        <span className={getTierPillClass(concept.tier)}>
                          {concept.tier}
                        </span>
                      </div>
                    </div>

                    <p className="concept-def">
                      <RichText text={concept.definition} />
                    </p>

                    <div className="concept-summary-strip">
                      <div className="concept-anchor-inline">
                        <Bookmark
                          size={13}
                          strokeWidth={1.8}
                          style={{ color: 'var(--accent-primary)', flexShrink: 0 }}
                          aria-hidden="true"
                        />
                        <span>
                          <strong>Recall:</strong>{' '}
                          <RichText text={concept.recallAnchor} />
                        </span>
                      </div>

                      <div className="source-citation-row">
                        <BookMarked
                          size={13}
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                        <span>
                          <RichText text={concept.primarySource} />
                        </span>
                      </div>
                    </div>

                    <div className="concept-disclosure-bar">
                      <button
                        type="button"
                        className="concept-disclosure-btn"
                        aria-expanded={isExpanded}
                        onClick={() =>
                          setExpandedIds((prev) => ({
                            ...prev,
                            [concept.id]: !isExpanded,
                          }))
                        }
                      >
                        <span>
                          {isExpanded
                            ? 'Hide Deep Analysis'
                            : 'Inspect Deep Analysis · Mechanism, Analogy & Playbook'}
                        </span>
                        <ChevronDown
                          size={14}
                          strokeWidth={1.8}
                          className={isExpanded ? 'is-rotated' : ''}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    {isExpanded && (
                      <div className="concept-meta-grid">
                        {concept.intuitiveAnalogy && (
                          <div className="concept-slot is-analogy">
                            <div className="field-label">
                              <Lightbulb
                                size={12}
                                strokeWidth={1.8}
                                aria-hidden="true"
                              />
                              <span>Intuitive Analogy</span>
                            </div>
                            <p className="field-value">
                              <RichText text={concept.intuitiveAnalogy} />
                            </p>
                          </div>
                        )}

                        <div className="concept-slot">
                          <div className="field-label">
                            <Cpu size={12} strokeWidth={1.8} aria-hidden="true" />
                            <span>Operational Mechanism</span>
                          </div>
                          <p className="field-value">
                            <RichText text={concept.mechanism} />
                          </p>
                        </div>

                        {concept.nuanceAndEdgeCases && (
                          <div className="concept-slot is-nuance">
                            <div className="field-label">
                              <AlertCircle
                                size={12}
                                strokeWidth={1.8}
                                aria-hidden="true"
                              />
                              <span>Nuance &amp; Edge Cases</span>
                            </div>
                            <p className="field-value">
                              <RichText text={concept.nuanceAndEdgeCases} />
                            </p>
                          </div>
                        )}

                        {concept.argueAndTeachPlaybook && (
                          <div className="concept-slot is-playbook">
                            <div className="field-label">
                              <GraduationCap
                                size={12}
                                strokeWidth={1.8}
                                aria-hidden="true"
                              />
                              <span>Argue &amp; Teach Playbook</span>
                            </div>
                            <p
                              className="field-value"
                              style={{ color: 'var(--ink-primary)' }}
                            >
                              <RichText text={concept.argueAndTeachPlaybook} />
                            </p>
                          </div>
                        )}
                      </div>
                    )}

                    {((concept.linkedConceptIds?.length ?? 0) > 0 ||
                      (concept.linkedSuiteIds?.length ?? 0) > 0) && (
                      <div className="concept-links-footer" style={{ marginTop: 12 }}>
                        {concept.linkedConceptIds &&
                          concept.linkedConceptIds.length > 0 && (
                            <div className="concept-link-group">
                              <span className="field-label">
                                Linked Concepts
                              </span>
                              <div className="filter-row">
                                {concept.linkedConceptIds.map((targetId) => {
                                  const target = conceptMap.get(targetId);
                                  if (!target) return null;
                                  return (
                                    <button
                                      key={targetId}
                                      type="button"
                                      className="concept-link-pill"
                                      onClick={() =>
                                        scrollAndHighlightConcept(targetId)
                                      }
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

                        {concept.linkedSuiteIds &&
                          concept.linkedSuiteIds.length > 0 && (
                            <div className="concept-link-group">
                              <span className="field-label">
                                Cross-Suite Jumps
                              </span>
                              <div className="filter-row">
                                {concept.linkedSuiteIds.map((suiteId) => {
                                  const meta = suiteMetaMap.get(suiteId);
                                  if (!meta) return null;
                                  return (
                                    <button
                                      key={suiteId}
                                      type="button"
                                      className="suite-jump-pill"
                                      onClick={() => onJumpToSuite(suiteId)}
                                    >
                                      <span className="font-mono tabular">
                                        {meta.code}
                                      </span>
                                      <span>{meta.title}</span>
                                      <ArrowUpRight
                                        size={11}
                                        strokeWidth={1.8}
                                        aria-hidden="true"
                                      />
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

              {filteredConcepts.length === 0 && (
                <div className="surface-panel">
                  <p className="section-desc">
                    No concepts match the active subfield, tier, or search
                    filter.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
