import { AlertTriangle, BookOpen, RefreshCw } from 'lucide-react';
import type { SuiteMeta } from '../../types/philosophy';

export function SuiteLoadingView({ suiteMeta }: { suiteMeta: SuiteMeta }) {
  return (
    <div
      className="surface-panel"
      role="status"
      aria-live="polite"
      style={{ padding: '36px 28px' }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          marginBottom: 12,
        }}
      >
        <BookOpen
          size={20}
          strokeWidth={1.8}
          style={{ color: 'var(--accent-primary)' }}
          aria-hidden="true"
        />
        <h1 className="section-title">
          Loading Suite {suiteMeta.code}: {suiteMeta.title}
        </h1>
      </div>
      <p className="section-desc">
        Fetching primary-source conceptual architecture, formal argument
        reconstructions, and the {suiteMeta.questionCount}-question diagnostic
        bank ({suiteMeta.guideWords}).
      </p>
    </div>
  );
}

export function SuiteErrorView({
  suiteMeta,
  errorMessage,
  onRetry,
}: {
  suiteMeta: SuiteMeta;
  errorMessage: string;
  onRetry: () => void;
}) {
  return (
    <div
      className="surface-panel"
      role="alert"
      style={{
        padding: '32px 26px',
        borderColor: 'var(--accent-danger-border)',
        backgroundColor: 'var(--accent-danger-soft)',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          marginBottom: 10,
        }}
      >
        <AlertTriangle
          size={20}
          strokeWidth={1.8}
          style={{ color: 'var(--accent-danger)' }}
          aria-hidden="true"
        />
        <h1 className="section-title">
          Unable to load Suite {suiteMeta.code} ({suiteMeta.title})
        </h1>
      </div>

      <p
        className="measure"
        style={{
          fontSize: '0.9125rem',
          color: 'var(--ink-primary)',
          marginBottom: 16,
        }}
      >
        {errorMessage}
      </p>

      <button type="button" className="btn btn-primary" onClick={onRetry}>
        <RefreshCw size={14} strokeWidth={1.8} aria-hidden="true" />
        <span>Retry Loading Suite</span>
      </button>
    </div>
  );
}
