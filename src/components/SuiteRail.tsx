import { useMemo, useState } from 'react';
import { BookOpen, ExternalLink, Search, X } from 'lucide-react';
import type { SuiteMeta } from '../types/philosophy';
import {
  SUITE_GROUPS,
  getSuiteProgress,
  type ProgressMap,
  type ThemeId,
  type TypographySettings,
} from '../utils/storage';
import {
  CODEX_NETWORK,
  COMPANION_LIBRARIES,
  buildCodexHref,
  type CodexId,
} from '../data/codexNetwork';

interface SuiteRailProps {
  currentCodexId?: CodexId;
  catalog: SuiteMeta[];
  activeSuiteId: string;
  progressMap: ProgressMap;
  loadedScores: Record<string, { correct: number; graded: number }>;
  theme: ThemeId;
  typography?: TypographySettings;
  isOpen: boolean;
  onSelectSuite: (id: string) => void;
  onSelectTheme: (theme: ThemeId) => void;
  onClose: () => void;
}

const THEME_OPTIONS: {
  id: ThemeId;
  label: string;
  shortLabel: string;
  cloth: string;
  paper: string;
  accent: string;
}[] = [
  {
    id: 'titanium',
    label: 'Silver Titanium',
    shortLabel: 'Titanium',
    cloth: '#1D1D1F',
    paper: '#F5F5F7',
    accent: '#0071E3',
  },
  {
    id: 'obsidian',
    label: 'Obsidian Pro Dark',
    shortLabel: 'Obsidian',
    cloth: '#0B0B0D',
    paper: '#1C1C1F',
    accent: '#2997FF',
  },
  {
    id: 'vellum',
    label: 'Warm Vellum',
    shortLabel: 'Vellum',
    cloth: '#1C1917',
    paper: '#F6F3EC',
    accent: '#0A66C2',
  },
];

export function SuiteRail({
  currentCodexId = 'sophos',
  catalog,
  activeSuiteId,
  progressMap,
  loadedScores,
  theme,
  typography,
  isOpen,
  onSelectSuite,
  onSelectTheme,
  onClose,
}: SuiteRailProps) {
  const [query, setQuery] = useState('');

  const filteredCatalog = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return catalog;
    return catalog.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.code.includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.guideWords.toLowerCase().includes(q),
    );
  }, [catalog, query]);

  const totalCatalogQuestions = useMemo(
    () => catalog.reduce((acc, s) => acc + s.questionCount, 0),
    [catalog],
  );

  const totalAnswered = useMemo(() => {
    return catalog.reduce((acc, s) => {
      const prog = getSuiteProgress(progressMap, s.id);
      return acc + Object.keys(prog.answers).length;
    }, 0);
  }, [catalog, progressMap]);

  const masteryPct =
    totalCatalogQuestions > 0
      ? Math.min(100, Math.round((totalAnswered / totalCatalogQuestions) * 100))
      : 0;

  return (
    <aside
      className={`suite-rail ${isOpen ? 'is-open' : ''}`}
      aria-label="Philosophy Suites Directory"
    >
      <div className="suite-rail-header">
        <div className="suite-brand">
          <div className="suite-brand-title">
            <BookOpen size={17} strokeWidth={1.9} aria-hidden="true" />
            <span>23 Domains</span>
          </div>
          <button
            type="button"
            className="drawer-close-btn"
            onClick={onClose}
            aria-label="Close domains library"
          >
            <X size={16} strokeWidth={1.8} />
          </button>
        </div>

        <div className="codex-rail-network" aria-label="Connected Codex Portals">
          {CODEX_NETWORK.map((entry) => {
            const isCurrent = entry.id === currentCodexId;
            const href = typography
              ? buildCodexHref(entry, theme, typography)
              : entry.url;
            return isCurrent ? (
              <span key={entry.id} className="codex-rail-pill is-active" title={entry.tagline}>
                {entry.shortName}
              </span>
            ) : (
              <a
                key={entry.id}
                href={href}
                className="codex-rail-pill"
                title={`Switch to ${entry.name} (${entry.coverage})`}
              >
                <span>{entry.shortName}</span>
                <ExternalLink size={10} strokeWidth={2} aria-hidden="true" />
              </a>
            );
          })}
        </div>

        <div className="codex-rail-companions" aria-label="Connected book & question libraries">
          {COMPANION_LIBRARIES.slice(0, 4).map((lib) => (
            <a
              key={lib.id}
              href={lib.url}
              target="_blank"
              rel="noreferrer"
              className="codex-rail-companion-link"
              title={`${lib.name} (${lib.access} · ${lib.coverage})`}
            >
              <span>{lib.shortName}</span>
              <ExternalLink size={10} strokeWidth={2} aria-hidden="true" />
            </a>
          ))}
        </div>

        <div className="suite-search-wrap">
          <Search
            size={14}
            strokeWidth={1.8}
            className="suite-search-icon"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search suites, subfields, thinkers..."
            aria-label="Filter philosophical suites"
            className="suite-search-input"
          />
          {query && (
            <button
              type="button"
              className="suite-search-clear"
              onClick={() => setQuery('')}
              aria-label="Clear suite filter"
            >
              <X size={13} strokeWidth={1.8} />
            </button>
          )}
        </div>
      </div>

      <nav className="suite-rail-list rail-scroll" aria-label="Grouped suites">
        {SUITE_GROUPS.map((group) => {
          const items = filteredCatalog.filter((s) => s.group === group);
          if (items.length === 0) return null;
          return (
            <div key={group} className="suite-group">
              <div className="suite-group-label">{group}</div>
              {items.map((suite) => {
                const isActive = suite.id === activeSuiteId;
                const prog = getSuiteProgress(progressMap, suite.id);
                const answered = Object.keys(prog.answers).length;
                const scoreInfo = loadedScores[suite.id];
                const graded = scoreInfo?.graded ?? prog.cachedGradedCount ?? 0;
                const correct =
                  scoreInfo?.correct ?? prog.cachedCorrectCount ?? 0;
                const pct =
                  graded > 0 ? Math.round((correct / graded) * 100) : null;

                return (
                  <button
                    key={suite.id}
                    type="button"
                    className={`suite-item ${isActive ? 'is-active' : ''}`}
                    onClick={() => {
                      onSelectSuite(suite.id);
                      onClose();
                    }}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <span className="suite-item-main">
                      <span className="suite-item-code">{suite.code}</span>
                      <span className="suite-item-title">{suite.title}</span>
                    </span>
                    <span className="suite-item-meta">
                      {pct !== null && <span>{pct}% ·</span>}
                      <span>
                        {answered}/{suite.questionCount}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          );
        })}

        {filteredCatalog.length === 0 && (
          <p
            style={{
              padding: '16px 10px',
              fontSize: '0.8125rem',
              color: 'var(--rail-ink-muted)',
            }}
          >
            No suites match "{query}".
          </p>
        )}
      </nav>

      <div className="suite-rail-footer">
        <div className="codex-mastery-summary">
          <span>Codex Progress</span>
          <span className="font-mono tabular" style={{ fontWeight: 600 }}>
            {totalAnswered}/{totalCatalogQuestions}
          </span>
        </div>
        <div className="codex-progress-track" aria-hidden="true">
          <div
            className="codex-progress-fill"
            style={{ width: `${masteryPct}%` }}
          />
        </div>

        <span className="theme-switcher-label">Appearance</span>
        <div
          className="theme-switcher"
          role="group"
          aria-label="Color mood theme"
        >
          {THEME_OPTIONS.map((opt) => {
            const active = theme === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                className={`theme-btn ${active ? 'is-active' : ''}`}
                onClick={() => onSelectTheme(opt.id)}
                title={opt.label}
                aria-pressed={active}
              >
                <span className="theme-swatch-row" aria-hidden="true">
                  <span
                    className="theme-swatch"
                    style={{ backgroundColor: opt.paper }}
                  />
                  <span
                    className="theme-swatch"
                    style={{ backgroundColor: opt.cloth }}
                  />
                  <span
                    className="theme-swatch"
                    style={{ backgroundColor: opt.accent }}
                  />
                </span>
                <span>{opt.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
