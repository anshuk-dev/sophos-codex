import { ArrowDown, ArrowRight, CheckSquare } from 'lucide-react';
import type { PhilosophySuite } from '../../types/philosophy';
import type { WorkspaceTab } from '../../utils/storage';
import { RichText } from '../RichText';

interface SuiteHeaderProps {
  suite: PhilosophySuite;
  answeredCount: number;
  gradedCount: number;
  correctCount: number;
  activeTab: WorkspaceTab;
  onJumpToExam: () => void;
}

export function SuiteHeader({
  suite,
  answeredCount,
  gradedCount,
  correctCount,
  activeTab,
  onJumpToExam,
}: SuiteHeaderProps) {
  const accuracy =
    gradedCount > 0 ? Math.round((correctCount / gradedCount) * 100) : null;

  const scrollToAtlas = () => {
    const el = document.getElementById('concepts-heading');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="suite-header">
      <h1 className="suite-header-title">{suite.title}</h1>
      <p className="suite-header-subtitle">{suite.subtitle}</p>
      <p className="suite-header-summary">
        <RichText text={suite.summary} />
      </p>

      <div className="suite-hero-meta font-mono tabular">
        <span>{suite.code} · {suite.guideWords}</span>
        <span>
          {answeredCount}/{suite.questions.length} Answered
        </span>
        <span>{suite.coreConcepts.length} Concepts</span>
        {accuracy !== null && (
          <span style={{ color: 'var(--accent-primary)' }}>
            {correctCount}/{gradedCount} Correct ({accuracy}%)
          </span>
        )}
      </div>

      {activeTab !== 'exam' && (
        <div className="suite-hero-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={onJumpToExam}
          >
            <CheckSquare size={14} strokeWidth={1.9} aria-hidden="true" />
            <span>Open {suite.questions.length}-Q Exam</span>
            <ArrowRight size={13} strokeWidth={1.9} aria-hidden="true" />
          </button>

          {activeTab === 'concepts' && (
            <button
              type="button"
              className="btn btn-ghost-surface"
              onClick={scrollToAtlas}
            >
              <span>Explore Subfield Atlas</span>
              <ArrowDown size={13} strokeWidth={1.9} aria-hidden="true" />
            </button>
          )}
        </div>
      )}
    </header>
  );
}
