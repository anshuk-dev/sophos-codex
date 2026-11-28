import type { KeyboardEvent } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckSquare,
  ChevronDown,
  Cpu,
  Feather,
  GitBranch,
  GraduationCap,
  Layers,
} from 'lucide-react';
import type { SuiteMeta } from '../types/philosophy';
import type { TypographySettings, WorkspaceTab } from '../utils/storage';
import { TypographyPopover } from './TypographyPopover';

interface TopBarProps {
  suiteMeta: SuiteMeta;
  questionTotal: number;
  activeTab: WorkspaceTab;
  answeredCount: number;
  sourceCount: number;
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
  suiteMeta,
  questionTotal,
  activeTab,
  answeredCount,
  sourceCount,
  typography,
  onChangeTypography,
  onSelectTab,
  onOpenSuiteRail,
  onOpenScholiaRail,
}: TopBarProps) {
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
          <TypographyPopover
            settings={typography}
            onChange={onChangeTypography}
          />

          <button
            type="button"
            className="topbar-scholia-pill"
            onClick={onOpenScholiaRail}
            aria-label="Open scholia and lexicon drawer"
            title="Primary sources, Greek/Sanskrit etymology & trap marginalia"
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
