import type { KeyboardEvent } from 'react';
import {
  AlertTriangle,
  CheckSquare,
  Cpu,
  GitBranch,
  GraduationCap,
  Layers,
  Menu,
  PanelRight,
} from 'lucide-react';
import type { SuiteMeta } from '../types/philosophy';
import type { TypographySettings, WorkspaceTab } from '../utils/storage';
import { TypographyPopover } from './TypographyPopover';

interface TopBarProps {
  suiteMeta: SuiteMeta;
  questionTotal: number;
  activeTab: WorkspaceTab;
  answeredCount: number;
  typography: TypographySettings;
  onChangeTypography: (next: TypographySettings) => void;
  onSelectTab: (tab: WorkspaceTab) => void;
  onOpenSuiteRail: () => void;
  onOpenScholiaRail: () => void;
}

const TABS: {
  id: WorkspaceTab;
  label: string;
  Icon: typeof Layers;
}[] = [
  { id: 'concepts', label: 'Concepts & Ladder', Icon: Layers },
  { id: 'chains', label: 'Chains & Args', Icon: GitBranch },
  { id: 'operational', label: 'Deep-Dive', Icon: Cpu },
  { id: 'patterns', label: 'Patterns & Traps', Icon: AlertTriangle },
  { id: 'argue', label: 'Argue & Teach', Icon: GraduationCap },
  { id: 'exam', label: 'Exam', Icon: CheckSquare },
];

export function TopBar({
  suiteMeta,
  questionTotal,
  activeTab,
  answeredCount,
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
      <button
        type="button"
        className="topbar-icon-btn topbar-menu-toggle"
        onClick={onOpenSuiteRail}
        aria-label="Open suites directory"
      >
        <Menu size={16} strokeWidth={1.8} />
      </button>

      <div
        className="topbar-tabs"
        role="tablist"
        aria-label="Workbench sections"
        onKeyDown={handleKeyDown}
      >
        {TABS.map(({ id, label, Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={isActive}
              tabIndex={isActive ? 0 : -1}
              className={`topbar-tab ${isActive ? 'is-active' : ''}`}
              onClick={() => onSelectTab(id)}
            >
              <Icon size={13} strokeWidth={1.8} aria-hidden="true" />
              <span>{label}</span>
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
        <span
          className="topbar-guide-badge tabular"
          title={`${suiteMeta.title} — ${suiteMeta.guideWords}`}
        >
          {suiteMeta.code} · {suiteMeta.guideWords}
        </span>

        <TypographyPopover
          settings={typography}
          onChange={onChangeTypography}
        />

        <button
          type="button"
          className="topbar-icon-btn topbar-scholia-toggle"
          onClick={onOpenScholiaRail}
          aria-label="Open scholia and lexicon panel"
        >
          <PanelRight size={16} strokeWidth={1.8} />
        </button>
      </div>
    </header>
  );
}
