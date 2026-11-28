import { ArrowRight, CheckSquare } from 'lucide-react';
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

  return (
    <header className="suite-header">
      <div className="suite-header-top">
        <div>
          <h1 className="suite-header-title">{suite.title}</h1>
          <p className="suite-header-subtitle">{suite.subtitle}</p>
        </div>

        <div className="suite-meta-row">
          <span className="ledger-pill font-mono tabular">
            {answeredCount}/{suite.questions.length} answered
          </span>
          {accuracy !== null && (
            <span className="ledger-pill is-accent font-mono tabular">
              {correctCount}/{gradedCount} correct ({accuracy}%)
            </span>
          )}
          {activeTab !== 'exam' && (
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={onJumpToExam}
            >
              <CheckSquare size={14} strokeWidth={1.8} aria-hidden="true" />
              <span>Open {suite.questions.length}-Q Exam</span>
              <ArrowRight size={13} strokeWidth={1.8} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <p className="suite-header-summary">
        <RichText text={suite.summary} />
      </p>
    </header>
  );
}
