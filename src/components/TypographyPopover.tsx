import { useEffect, useRef, useState } from 'react';
import { RotateCcw, Type, X } from 'lucide-react';
import {
  DEFAULT_TYPOGRAPHY,
  READING_FONT_VALUES,
  READING_LEADING_VALUES,
  READING_MEASURE_VALUES,
  READING_SIZE_VALUES,
  type ReadingFontId,
  type ReadingLeadingId,
  type ReadingMeasureId,
  type ReadingSizeId,
  type TypographySettings,
} from '../utils/storage';
import { RichText } from './RichText';

interface TypographyPopoverProps {
  settings: TypographySettings;
  onChange: (next: TypographySettings) => void;
}

const FONT_OPTIONS: { id: ReadingFontId; label: string; sample: string }[] = [
  { id: 'newsreader', label: 'Newsreader', sample: 'Editorial Serif' },
  { id: 'garamond', label: 'Garamond', sample: 'Classical Book' },
  { id: 'spectral', label: 'Spectral', sample: 'Sharp Serif' },
  { id: 'sans', label: 'Jakarta Sans', sample: 'Modern Sans' },
];

const SIZE_OPTIONS: { id: ReadingSizeId; label: string; pct: string }[] = [
  { id: 'compact', label: 'S', pct: '93%' },
  { id: 'standard', label: 'M', pct: '100%' },
  { id: 'comfortable', label: 'L', pct: '109%' },
  { id: 'large', label: 'XL', pct: '118%' },
];

const LEADING_OPTIONS: { id: ReadingLeadingId; label: string }[] = [
  { id: 'snug', label: 'Snug' },
  { id: 'balanced', label: 'Balanced' },
  { id: 'airy', label: 'Airy' },
];

const MEASURE_OPTIONS: { id: ReadingMeasureId; label: string }[] = [
  { id: 'focused', label: 'Focused' },
  { id: 'standard', label: 'Standard' },
  { id: 'wide', label: 'Wide' },
];

export function TypographyPopover({
  settings,
  onChange,
}: TypographyPopoverProps) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    window.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKey);
      window.removeEventListener('mousedown', handleClickOutside);
    };
  }, [open]);

  const isModified =
    settings.font !== DEFAULT_TYPOGRAPHY.font ||
    settings.size !== DEFAULT_TYPOGRAPHY.size ||
    settings.leading !== DEFAULT_TYPOGRAPHY.leading ||
    settings.measure !== DEFAULT_TYPOGRAPHY.measure;

  return (
    <div ref={wrapRef} className="typo-wrap">
      <button
        type="button"
        className={`topbar-typo-btn ${open || isModified ? 'is-active' : ''}`}
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label="Typography controls"
        title="Customize reading typeface, size, spacing, and width"
      >
        <Type size={13} strokeWidth={1.9} aria-hidden="true" />
        <span>Aa</span>
      </button>

      {open && (
        <div
          className="typo-popover"
          role="dialog"
          aria-label="Reading Typography Controls"
        >
          <div className="typo-popover-head">
            <span className="typo-popover-title">Reading Typography</span>
            <div className="typo-popover-actions">
              {isModified && (
                <button
                  type="button"
                  className="typo-reset-btn"
                  onClick={() => onChange(DEFAULT_TYPOGRAPHY)}
                >
                  <RotateCcw size={11} strokeWidth={1.8} aria-hidden="true" />
                  <span>Reset</span>
                </button>
              )}
              <button
                type="button"
                className="typo-close-btn"
                onClick={() => setOpen(false)}
                aria-label="Close typography controls"
              >
                <X size={14} strokeWidth={1.8} />
              </button>
            </div>
          </div>

          <div className="typo-group">
            <div className="typo-group-label">Typeface</div>
            <div
              className="typo-font-grid"
              role="group"
              aria-label="Reading typeface"
            >
              {FONT_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`typo-font-btn ${settings.font === opt.id ? 'is-active' : ''}`}
                  onClick={() => onChange({ ...settings, font: opt.id })}
                  style={{ fontFamily: READING_FONT_VALUES[opt.id] }}
                >
                  <span className="typo-font-name">{opt.label}</span>
                  <span className="typo-font-hint">{opt.sample}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="typo-group">
            <div className="typo-group-head">
              <span className="typo-group-label">Text Size</span>
              <span className="typo-group-val font-mono tabular">
                {Math.round(Number(READING_SIZE_VALUES[settings.size]) * 100)}%
              </span>
            </div>
            <div
              className="typo-segmented"
              role="group"
              aria-label="Reading text size"
            >
              {SIZE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`typo-seg-btn tabular ${settings.size === opt.id ? 'is-active' : ''}`}
                  onClick={() => onChange({ ...settings, size: opt.id })}
                  title={`${opt.pct} reading scale`}
                >
                  <span>{opt.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="typo-split">
            <div className="typo-group">
              <div className="typo-group-head">
                <span className="typo-group-label">Line Rhythm</span>
                <span className="typo-group-val font-mono tabular">
                  {READING_LEADING_VALUES[settings.leading]}
                </span>
              </div>
              <div
                className="typo-segmented"
                role="group"
                aria-label="Line spacing"
              >
                {LEADING_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`typo-seg-btn ${settings.leading === opt.id ? 'is-active' : ''}`}
                    onClick={() => onChange({ ...settings, leading: opt.id })}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="typo-group">
              <div className="typo-group-head">
                <span className="typo-group-label">Measure</span>
                <span className="typo-group-val font-mono tabular">
                  {READING_MEASURE_VALUES[settings.measure]}
                </span>
              </div>
              <div
                className="typo-segmented"
                role="group"
                aria-label="Reading column width"
              >
                {MEASURE_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`typo-seg-btn ${settings.measure === opt.id ? 'is-active' : ''}`}
                    onClick={() => onChange({ ...settings, measure: opt.id })}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="typo-preview-box">
            <div className="typo-group-label" style={{ marginBottom: 4 }}>
              Live Specimen
            </div>
            <p className="typo-preview-text">
              <RichText text="Quine’s *criterion of commitment* states: **To be** is to be the value of a bound variable `∃x Fx`." />
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
