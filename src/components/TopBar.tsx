import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckSquare,
  ChevronDown,
  Compass,
  Cpu,
  ExternalLink,
  Feather,
  GitBranch,
  GraduationCap,
  Layers,
} from 'lucide-react';
import type { SuiteMeta } from '../types/philosophy';
import type {
  ThemeId,
  TypographySettings,
  UxArchitectureId,
  WorkspaceTab,
} from '../utils/storage';
import {
  CODEX_NETWORK,
  COMPANION_LIBRARIES,
  buildCodexHref,
  type CodexId,
} from '../data/codexNetwork';
import { TypographyPopover } from './TypographyPopover';

interface TopBarProps {
  currentCodexId?: CodexId;
  suiteMeta: SuiteMeta;
  questionTotal: number;
  activeTab: WorkspaceTab;
  answeredCount: number;
  sourceCount: number;
  theme: ThemeId;
  onSelectTheme: (theme: ThemeId) => void;
  ux?: UxArchitectureId;
  onSelectUx?: (ux: UxArchitectureId) => void;
  typography: TypographySettings;
  onChangeTypography: (next: TypographySettings) => void;
  onSelectTab: (tab: WorkspaceTab) => void;
  onOpenSuiteRail: () => void;
  onOpenScholiaRail: () => void;
}

const TABS: {
  id: WorkspaceTab;
  label: string;
  shortLabel: string;
  Icon: typeof Layers;
}[] = [
  { id: 'concepts', label: 'Concepts & Ladder', shortLabel: 'Concepts', Icon: Layers },
  { id: 'chains', label: 'Chains & Args', shortLabel: 'Chains', Icon: GitBranch },
  { id: 'operational', label: 'Deep-Dive', shortLabel: 'Deep-Dive', Icon: Cpu },
  { id: 'patterns', label: 'Patterns & Traps', shortLabel: 'Patterns', Icon: AlertTriangle },
  { id: 'argue', label: 'Argue & Teach', shortLabel: 'Teach', Icon: GraduationCap },
  { id: 'exam', label: 'Exam', shortLabel: 'Exam', Icon: CheckSquare },
];

export function TopBar({
  currentCodexId = 'sophos',
  suiteMeta,
  questionTotal,
  activeTab,
  answeredCount,
  sourceCount,
  theme,
  onSelectTheme,
  ux,
  onSelectUx,
  typography,
  onChangeTypography,
  onSelectTab,
  onOpenSuiteRail,
  onOpenScholiaRail,
}: TopBarProps) {
  const [networkOpen, setNetworkOpen] = useState(false);
  const networkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!networkOpen) return;
    const handleKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') setNetworkOpen(false);
    };
    const handleOutside = (e: MouseEvent) => {
      if (networkRef.current && !networkRef.current.contains(e.target as Node)) {
        setNetworkOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    window.addEventListener('mousedown', handleOutside);
    return () => {
      window.removeEventListener('keydown', handleKey);
      window.removeEventListener('mousedown', handleOutside);
    };
  }, [networkOpen]);

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const idx = TABS.findIndex((t) => t.id === activeTab);
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      onSelectTab(TABS[(idx + 1) % TABS.length].id);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      onSelectTab(TABS[(idx - 1 + TABS.length) % TABS.length].id);
    }
  };

  return (
    <header className="topbar">
      <div className="topbar-inner">
        <div className="topbar-left">
          <button
            type="button"
            className="topbar-brand-btn"
            onClick={onOpenSuiteRail}
            aria-label="Open domains library (Cmd+K)"
            title="Switch philosophical domain (⌘K)"
          >
            <BookOpen size={15} strokeWidth={1.9} aria-hidden="true" />
            <span className="topbar-brand-name">Sophos Codex</span>
          </button>

          <button
            type="button"
            className="topbar-domain-pill"
            onClick={onOpenSuiteRail}
            aria-label={`Current domain ${suiteMeta.title}, open domain switcher`}
            title={`${suiteMeta.guideWords} · Press ⌘K to switch domain`}
          >
            <span className="font-mono tabular topbar-domain-code">
              {suiteMeta.code}
            </span>
            <span className="topbar-domain-title">{suiteMeta.title}</span>
            <ChevronDown size={13} strokeWidth={1.9} aria-hidden="true" />
          </button>
        </div>

        <div
          className="topbar-tabs"
          role="tablist"
          aria-label="Workbench sections"
          onKeyDown={handleKeyDown}
        >
          {TABS.map(({ id, label, shortLabel, Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={label}
                tabIndex={isActive ? 0 : -1}
                className={`topbar-tab ${isActive ? 'is-active' : ''}`}
                onClick={() => onSelectTab(id)}
              >
                <Icon size={13} strokeWidth={1.8} aria-hidden="true" />
                <span className="topbar-tab-full">{label}</span>
                <span className="topbar-tab-short">{shortLabel}</span>
                {id === 'exam' && (
                  <span className="font-mono tabular topbar-exam-count">
                    {answeredCount}/{questionTotal}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="topbar-right">
          <div ref={networkRef} className="typo-wrap">
            <button
              type="button"
              className={`topbar-network-btn ${networkOpen ? 'is-active' : ''}`}
              onClick={() => setNetworkOpen((prev) => !prev)}
              aria-expanded={networkOpen}
              aria-haspopup="menu"
              aria-label="Switch connected Codex portal"
              title="Connected Codex Studios & Libraries"
            >
              <Compass size={13} strokeWidth={1.9} aria-hidden="true" />
              <span className="topbar-network-label">Codexes</span>
            </button>

            {networkOpen && (
              <div
                className="codex-network-popover"
                role="menu"
                aria-label="Connected Codex Studios"
              >
                <div className="codex-network-head">
                  <span className="codex-network-title">Connected Codex Ecosystem</span>
                  <span className="codex-network-sub">4 Studios · 16,900 Qs + Master Booklist</span>
                </div>
                <div className="codex-network-group-label">Interactive Mastery &amp; Booklist Studios</div>
                <div className="codex-network-list">
                  {CODEX_NETWORK.map((entry) => {
                    const isCurrent = entry.id === currentCodexId;
                    const href = buildCodexHref(entry, theme, typography, ux);
                    return isCurrent ? (
                      <div
                        key={entry.id}
                        className="codex-network-item is-current"
                        role="menuitem"
                      >
                        <div className="codex-network-item-top">
                          <span className="codex-network-item-name">{entry.name}</span>
                          <span className="codex-network-badge">Active</span>
                        </div>
                        <div className="codex-network-item-meta">{entry.coverage}</div>
                        <div className="codex-network-item-desc">{entry.tagline}</div>
                      </div>
                    ) : (
                      <a
                        key={entry.id}
                        href={href}
                        className="codex-network-item"
                        role="menuitem"
                        onClick={() => setNetworkOpen(false)}
                      >
                        <div className="codex-network-item-top">
                          <span className="codex-network-item-name">{entry.name}</span>
                          <ExternalLink size={12} strokeWidth={1.9} aria-hidden="true" />
                        </div>
                        <div className="codex-network-item-meta">{entry.coverage}</div>
                        <div className="codex-network-item-desc">{entry.tagline}</div>
                      </a>
                    );
                  })}
                </div>

                <div className="codex-network-group-label">Neuroscience, Primary Books &amp; Q-Banks</div>
                <div className="codex-network-list">
                  {COMPANION_LIBRARIES.map((lib) => (
                    <a
                      key={lib.id}
                      href={lib.url}
                      target="_blank"
                      rel="noreferrer"
                      className="codex-network-item"
                      role="menuitem"
                      onClick={() => setNetworkOpen(false)}
                    >
                      <div className="codex-network-item-top">
                        <span className="codex-network-item-name">{lib.name}</span>
                        <span className="codex-network-item-meta">{lib.access} ↗</span>
                      </div>
                      <div className="codex-network-item-desc">{lib.tagline}</div>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <TypographyPopover
            settings={typography}
            onChange={onChangeTypography}
            theme={theme}
            onSelectTheme={onSelectTheme}
            ux={ux}
            onSelectUx={onSelectUx}
          />

          <button
            type="button"
            className="topbar-scholia-pill"
            onClick={onOpenScholiaRail}
            aria-label="Open scholia and lexicon drawer"
            title="Primary sources, technical glossary & conceptual trap marginalia"
          >
            <Feather size={13} strokeWidth={1.9} aria-hidden="true" />
            <span className="topbar-scholia-label">Scholia</span>
            {sourceCount > 0 && (
              <span className="font-mono tabular topbar-scholia-count">
                {sourceCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
