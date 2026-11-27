---
name: Sophos Codex — Philosophy Mastery Studio
description: Primary-source philosophical workbench pairing persistent scholia and etymology with distractor-diagnostic 50-question mastery exams across three scholarly reading moods.
colors:
  primary: "#204B8D"
  primary-hover: "#17396D"
  primary-soft: "#E9EFF8"
  primary-border: "#B5C8E4"
  valid: "#236B48"
  valid-soft: "#E8F4EE"
  valid-border: "#ABD4BE"
  danger: "#A62B38"
  danger-soft: "#FAECEE"
  danger-border: "#E5B4BA"
  warn: "#855213"
  warn-soft: "#F9F2E6"
  warn-border: "#DFC79F"
  rag-paper: "#F7F6F9"
  rag-surface: "#FFFFFF"
  rag-subtle: "#EFEBF3"
  rag-tint: "#F1EFF5"
  rag-hover: "#EAE4F0"
  ink-primary: "#1D141E"
  ink-secondary: "#48384A"
  ink-muted: "#625064"
  border-hairline: "#DCD5E3"
  border-strong: "#C4B8CF"
  plum-buckram: "#3A1829"
  plum-surface: "#482034"
  plum-hover: "#53263D"
  plum-border: "#592C43"
  plum-ink: "#F8F3F6"
  plum-ink-secondary: "#DEC9D5"
  plum-ink-muted: "#CBB1C0"
  plum-active-ink: "#2E1120"
  plum-active-muted: "#5B3C4D"
  clarendon-ground: "#F7F8FA"
  clarendon-subtle: "#ECEFF4"
  clarendon-tint: "#EEF2F7"
  clarendon-hover: "#E3E8F0"
  clarendon-ink-primary: "#101A28"
  clarendon-ink-secondary: "#344459"
  clarendon-ink-muted: "#506178"
  clarendon-border-hairline: "#D5DCE6"
  clarendon-border-strong: "#B6C2D4"
  clarendon-rail-bg: "#10233F"
  clarendon-rail-surface: "#172F52"
  clarendon-rail-hover: "#1E3B66"
  clarendon-rail-border: "#254575"
  clarendon-rail-ink: "#F4F7FB"
  clarendon-rail-ink-secondary: "#C5D4E8"
  clarendon-rail-ink-muted: "#AEC1DC"
  clarendon-rail-active-muted: "#455B7A"
  clarendon-primary: "#1B4B8C"
  clarendon-primary-hover: "#13386B"
  clarendon-primary-soft: "#E8EFF9"
  clarendon-primary-border: "#B3C8E6"
  clarendon-valid: "#1C6B54"
  clarendon-valid-soft: "#E6F4EF"
  clarendon-valid-border: "#A8D4C6"
  clarendon-danger: "#B83B2A"
  clarendon-danger-soft: "#FBEDE9"
  clarendon-danger-border: "#E8B8B1"
  clarendon-warn: "#8A5712"
  clarendon-warn-soft: "#FBF3E5"
  clarendon-warn-border: "#E3C99F"
  lexicon-ground: "#F5F0E6"
  lexicon-surface: "#FCF9F2"
  lexicon-subtle: "#EAE2D3"
  lexicon-tint: "#EFE8DA"
  lexicon-hover: "#E3DAC7"
  lexicon-ink-primary: "#211C16"
  lexicon-ink-secondary: "#4C4337"
  lexicon-ink-muted: "#64594B"
  lexicon-border-hairline: "#D8CEBC"
  lexicon-border-strong: "#BEB19B"
  lexicon-rail-bg: "#2A2520"
  lexicon-rail-surface: "#36302A"
  lexicon-rail-hover: "#423B33"
  lexicon-rail-border: "#4A4239"
  lexicon-rail-ink-secondary: "#D4CBB9"
  lexicon-rail-ink-muted: "#BEB3A0"
  lexicon-rail-active-muted: "#5C5246"
  lexicon-primary: "#1F4F82"
  lexicon-primary-hover: "#163B63"
  lexicon-primary-soft: "#E8EFF6"
  lexicon-primary-border: "#B2C7DE"
  lexicon-valid: "#256645"
  lexicon-valid-soft: "#E7F3EC"
  lexicon-valid-border: "#ACD2BE"
  lexicon-danger: "#B93A2B"
  lexicon-danger-soft: "#FAEDE9"
  lexicon-danger-border: "#E8B8B2"
  lexicon-warn: "#875415"
  lexicon-warn-soft: "#F9F0E2"
  lexicon-warn-border: "#DFC39A"
typography:
  display:
    fontFamily: "'Newsreader', 'EB Garamond', Georgia, serif"
    fontSize: "clamp(1.65rem, 2.3vw, 2rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "'Newsreader', 'EB Garamond', Georgia, serif"
    fontSize: "1.45rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  title:
    fontFamily: "'Newsreader', 'EB Garamond', Georgia, serif"
    fontSize: "1.18rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  body:
    fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "normal"
  label:
    fontFamily: "'JetBrains Mono', 'IBM Plex Mono', ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0.04em"
rounded:
  xs: "4px"
  sm: "6px"
  nav: "7px"
  md: "8px"
  option: "10px"
  lg: "12px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "14px"
  lg: "20px"
  xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.rag-surface}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "8px 14px"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.rag-surface}"
  button-secondary:
    backgroundColor: "{colors.rag-surface}"
    textColor: "{colors.ink-primary}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "8px 14px"
  button-secondary-hover:
    backgroundColor: "{colors.rag-subtle}"
  button-danger:
    backgroundColor: "{colors.danger-soft}"
    textColor: "{colors.danger}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "8px 14px"
  button-danger-hover:
    backgroundColor: "{colors.danger}"
    textColor: "{colors.rag-surface}"
  filter-pill:
    backgroundColor: "{colors.rag-surface}"
    textColor: "{colors.ink-secondary}"
    rounded: "{rounded.pill}"
    padding: "5px 12px"
  filter-pill-active:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.rag-surface}"
  card-surface:
    backgroundColor: "{colors.rag-surface}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.lg}"
    padding: "20px 22px"
  input-rail:
    backgroundColor: "{colors.plum-surface}"
    textColor: "{colors.plum-ink}"
    rounded: "{rounded.md}"
    padding: "7px 30px 7px 32px"
  input-lexicon:
    backgroundColor: "{colors.rag-surface}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.md}"
    padding: "5px 9px"
  topbar-tab:
    backgroundColor: "{colors.rag-surface}"
    textColor: "{colors.ink-secondary}"
    padding: "0 5px"
    height: "56px"
  topbar-tab-active:
    textColor: "{colors.primary}"
  q-cell:
    backgroundColor: "{colors.rag-paper}"
    textColor: "{colors.ink-secondary}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    height: "30px"
  q-cell-correct:
    backgroundColor: "{colors.valid-soft}"
    textColor: "{colors.valid}"
  q-cell-wrong:
    backgroundColor: "{colors.danger-soft}"
    textColor: "{colors.danger}"
  option-btn:
    backgroundColor: "{colors.rag-paper}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.option}"
    padding: "12px 14px"
  trap-callout:
    backgroundColor: "{colors.danger-soft}"
    textColor: "{colors.danger}"
    rounded: "{rounded.md}"
    padding: "9px 11px"
---

# Design System: Sophos Codex — Philosophy Mastery Studio

## Overview

**Creative North Star: "The Bodleian Marginalia Ledger"**

Sophos Codex is a scholarly reading and diagnostic examination workbench built to resemble a bound Oxford reference codex laid open beside live marginalia. A dark cloth-bound directory rail anchors 23 philosophical suites on the left, a bright rag-paper editorial column carries argument reconstructions and 50-question exams at the center, and a recessed-tint scholia rail keeps primary citations, etymologies, and distractor traps continuously visible on the right.

Density is calibrated for sustained study rather than marketing display: text stays constrained to a 65ch–68ch reading measure, tabular numerals align mastery ratios and 50-cell exam matrices without layout shift, and semantic color serves strictly as an analytical rubric (cobalt for selection and primary action, moss or verdigris for valid proofs, crimson or vermilion for distractor traps, amber for advanced caution). The system supports three persistent light-ground reading moods—Bodleian Evening (default), Clarendon Analytic, and Lexicon Daylight—switching surface, ink, rail cloth, and accent registers via `data-theme` without altering spatial geometry.

**Key Characteristics:**
- Tri-pane ledger architecture: sticky buckram navigation rail (272px), bounded rag-paper workbench (max-width 960px), and sticky recessed scholia rail (320px).
- Three switchable scholarly mood themes (`bodleian`, `clarendon`, `lexicon`) persisted in local storage via `data-theme` on the document root.
- Editorial serif authority (`Newsreader`) paired with clean UI sans (`Plus Jakarta Sans`) and tabular monospace (`JetBrains Mono`).
- Flat hairline-divided surfaces (1px borders, 12px outer panel radius) that strictly avoid nested card boxes or thick decorative left borders.
- Diagnostic semantic rubrics separating neutral rag paper from cobalt interaction, moss verification, crimson distractor warnings, and amber advanced tags.

## Colors

The palette pairs high-contrast cloth-bound navigation rails with crisp archival paper grounds and restrained rubric accents across three selectable reading moods.

### Primary (Bodleian Evening Default)
- **Cobalt Rubric** (`#204B8D`): Primary interactive actions, active topbar tab underline, active filter pills, primary-source links, and selected option borders.
- **Cobalt Rubric Deep** (`#17396D`): Hover state for primary buttons (`--accent-primary-hover`).
- **Cobalt Soft Wash** (`#E9EFF8`) & **Cobalt Border** (`#B5C8E4`): Selected question matrix cells, selected answer rows, formal conclusion callout, and Intermediate tier pills.

### Semantic Status & Tier Rubrics (Bodleian Evening)
- **Moss Valid** (`#236B48`), **Soft** (`#E8F4EE`), **Border** (`#ABD4BE`): Correct exam grades, valid argument badges, and Basic tier pills.
- **Crimson Distractor** (`#A62B38`), **Soft** (`#FAECEE`), **Border** (`#E5B4BA`): Wrong answers, edge-case failure notes, distractor trap callouts, Expert tier pills, and destructive reset confirmation.
- **Amber Caution** (`#855213`), **Soft** (`#F9F2E6`), **Border** (`#DFC79F`): Advanced tier pills and warning badges.

### Neutral Paper & Plum Buckram Rail (Bodleian Evening)
- **Rag Paper Ground** (`#F7F6F9`): Main canvas ground, resting exam matrix cells, option rows, and active suite item background inside the rail (`--rail-active-bg`).
- **Pure Rag Surface** (`#FFFFFF`): Elevated flat panels, top sticky bar, progression grid, filter pills, and secondary buttons.
- **Subtle Rag** (`#EFEBF3`), **Recessed Scholia Tint** (`#F1EFF5`), **Hover Rag** (`#EAE4F0`): Right scholia rail background, exam timer well, guide-word badge, and hover surfaces.
- **Primary Ink** (`#1D141E`), **Secondary Ink** (`#48384A`), **Muted Ink** (`#625064`): Body copy, headings, labels, and citations.
- **Hairline Border** (`#DCD5E3`) & **Strong Border** (`#C4B8CF`): Structural 1px dividers, panel strokes, and option letter badges.
- **Plum Buckram Cloth** (`#3A1829`): Left directory rail background (`--rail-bg`) and footer anchor.
- **Plum Surface** (`#482034`), **Plum Hover** (`#53263D`), **Plum Border** (`#592C43`): Suite search input, mood-switcher buttons, and rail dividers.
- **Plum Rail Inks**: Primary `#F8F3F6`, Secondary `#DEC9D5`, Muted `#CBB1C0`, Active Text `#2E1120`, Active Meta `#5B3C4D`, Scrollbar Track `#321423`, Scrollbar Thumb `#693650`.

### Mood Theme Variants (`clarendon` & `lexicon`)

| Role | Bodleian (`bodleian`, Default) | Clarendon (`clarendon`) | Lexicon (`lexicon`) |
| --- | --- | --- | --- |
| Ground / Surface | `#F7F6F9` / `#FFFFFF` | `#F7F8FA` / `#FFFFFF` | `#F5F0E6` / `#FCF9F2` |
| Subtle / Tint / Hover | `#EFEBF3` / `#F1EFF5` / `#EAE4F0` | `#ECEFF4` / `#EEF2F7` / `#E3E8F0` | `#EAE2D3` / `#EFE8DA` / `#E3DAC7` |
| Ink Primary / Secondary / Muted | `#1D141E` / `#48384A` / `#625064` | `#101A28` / `#344459` / `#506178` | `#211C16` / `#4C4337` / `#64594B` |
| Borders (Hairline / Strong) | `#DCD5E3` / `#C4B8CF` | `#D5DCE6` / `#B6C2D4` | `#D8CEBC` / `#BEB19B` |
| Left Rail (Bg / Surface / Hover / Border) | `#3A1829` / `#482034` / `#53263D` / `#592C43` | `#10233F` / `#172F52` / `#1E3B66` / `#254575` | `#2A2520` / `#36302A` / `#423B33` / `#4A4239` |
| Rail Inks (Primary / Secondary / Muted) | `#F8F3F6` / `#DEC9D5` / `#CBB1C0` | `#F4F7FB` / `#C5D4E8` / `#AEC1DC` | `#F5F0E6` / `#D4CBB9` / `#BEB3A0` |
| Rail Active Ink / Muted | `#2E1120` / `#5B3C4D` | `#10233F` / `#455B7A` | `#2A2520` / `#5C5246` |
| Accent Primary / Hover | `#204B8D` / `#17396D` | `#1B4B8C` / `#13386B` | `#1F4F82` / `#163B63` |
| Accent Primary Soft / Border | `#E9EFF8` / `#B5C8E4` | `#E8EFF9` / `#B3C8E6` | `#E8EFF6` / `#B2C7DE` |
| Valid (Base / Soft / Border) | `#236B48` / `#E8F4EE` / `#ABD4BE` | `#1C6B54` / `#E6F4EF` / `#A8D4C6` | `#256645` / `#E7F3EC` / `#ACD2BE` |
| Danger (Base / Soft / Border) | `#A62B38` / `#FAECEE` / `#E5B4BA` | `#B83B2A` / `#FBEDE9` / `#E8B8B1` | `#B93A2B` / `#FAEDE9` / `#E8B8B2` |
| Warn (Base / Soft / Border) | `#855213` / `#F9F2E6` / `#DFC79F` | `#8A5712` / `#FBF3E5` / `#E3C99F` | `#875415` / `#F9F0E2` / `#DFC39A` |
| Scrollbar Thumb / Hover | `#C3B7CF` / `#9F8FB0` | `#BAC5D6` / `#96A5BD` | `#C3B7A2` / `#A4967E` |
| Rail Scrollbar Track / Thumb | `#321423` / `#693650` | `#0C1B31` / `#2D5082` | `#211D19` / `#594F44` |

Note on Clarendon swatch indicator: the mood switcher chip in the left rail displays Clarendon's vermilion swatch (`#B83B2A`) alongside Prussian cloth (`#10233F`) and chalk ground (`#F7F8FA`), while `--accent-primary` remains Prussian Cobalt (`#1B4B8C`).

### Named Rules
**The Semantic Rubric Rule.** Reserve `--accent-valid`, `--accent-danger`, and `--accent-warn` strictly for logical validity, distractor traps, edge-case failures, and difficulty tiers—never for decorative highlights.
**The Cloth-and-Paper Contrast Rule.** Keep the left navigation rail dark buckram (`#3A1829` / `#10233F` / `#2A2520`) and the reading workbench high-key paper (`#F7F6F9` / `#F7F8FA` / `#F5F0E6`), flipping active rail items cleanly onto `--rail-active-bg`.

## Typography

**Display Font:** `Newsreader` (fallback: `'EB Garamond', Georgia, serif`)
**Body Font:** `Plus Jakarta Sans` (fallback: `-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`)
**Label/Mono Font:** `JetBrains Mono` (fallback: `'IBM Plex Mono', ui-monospace, monospace`)

**Character:** Classical scholarly serif authority for suite titles, conceptual stems, lexicon headwords, and exam prompts paired with crisp humanist sans mechanics and tabular monospace indices that prevent jitter when scores or timers tick.

### Hierarchy
- **Display** (`600`, `clamp(1.65rem, 2.3vw, 2rem)`, `line-height: 1.1`, `letter-spacing: -0.025em`): Suite header titles (`<h1>`) at the top of the central workbench.
- **Headline** (`600`, `1.45rem`, `line-height: 1.25`, `letter-spacing: -0.02em`): Major section headings (`<h2>`, scaling down to `1.22rem` on the compact progression ladder and `1.12rem` on the live specimen).
- **Title** (`600`, `1.18rem`–`1.25rem`, `line-height: 1.3`, `letter-spacing: -0.01em`): Concept card titles, chain headers, worked case headings, and brand wordmark (`1.25rem`).
- **Body** (`400`–`500`, `0.9375rem` / `15px` prose and `0.8125rem`–`0.9125rem` UI copy, `line-height: 1.5`–`1.6`): Concept definitions, operational mechanics, exam options, and summaries (`Newsreader` `0.92rem`–`1.15rem` for stems and summaries). Constrained to `65ch`–`68ch` reading measure.
- **Label** (`600`, `0.6875rem`–`0.75rem`, `letter-spacing: 0.03em`–`0.06em`, uppercase on group and field labels): Rail group headings, field metadata labels (`Operational Mechanism`, `Recall Anchor`), tabular suite codes (`01`–`23`), mastery counters (`0/50`), and exam matrix cell numerals.

### Named Rules
**The Tabular Numerals Rule.** Every live counter, score ratio, suite code, timer (`MM:SS`), and matrix index applies `font-variant-numeric: tabular-nums` in `JetBrains Mono` so updating counts never shifts adjacent labels.
**The Reading Measure Rule.** Constrain long-form definitions, exam stems, and feedback explanations to `65ch`–`68ch` (`66ch` on exam stems and field values, `68ch` on prose measure and suite summaries).

## Layout

Sophos Codex uses a fixed-edge three-column CSS Grid shell at desktop widths (`>= 1280px`):
- **Left Directory Rail:** `272px` wide, sticky (`height: 100vh`, `top: 0`), vertically scrolling suite directory with sticky header search and sticky footer progress/mood controls.
- **Center Workbench Column:** Flexible `minmax(0, 1fr)` column holding the sticky `56px` top mode bar and centered reading workbench (`max-width: 960px`, padding `14px 28px 44px`).
- **Right Scholia Rail:** `320px` wide, sticky (`height: 100vh`, `top: 0`), scrolling contextual marginalia, primary sources, and technical lexicon.

### Responsive Breakpoints & Spacing Rhythm
- **`min-width: 1024px`:** Topbar tabs sit in a single horizontal row (`font-size: 0.705rem`, `padding: 0 5px`) with tab SVG icons hidden to keep all 5 modes plus the guide-word chip on one 56px line.
- **`max-width: 1279px`:** Shell collapses to 2 columns (`272px minmax(0, 1fr)`). Right scholia rail converts into a fixed off-canvas drawer (`width: min(340px, 90vw)`) revealed via the topbar scholia toggle button.
- **`max-width: 1023px`:** Shell collapses to 1 column (`minmax(0, 1fr)`). Left directory rail converts into a fixed off-canvas drawer (`width: min(296px, 88vw)`) backed by a translucent scrim (`rgba(16, 12, 18, 0.45)`). Topbar wraps tabs onto a second bordered row (`padding: 9px 8px`, `font-size: 0.78rem`) with icons visible. Workbench padding adjusts to `18px 16px 40px`, 2-column grids stack to 1 column, and the 4-tier mastery breakdown shifts from 4 columns to 2.
- **`max-width: 899px`:** The 2x2 progression ladder grid and 2x2 specimen option grid collapse to single-column stacks.
- **`max-width: 640px`:** The topbar guide-word badge truncates at `240px` and the tab strip gains a right-edge horizontal fade mask (`padding-right: 28px`).
- **Spacing Rhythm:** `4px` (tight swatch and matrix gaps), `8px` (button, pill, and option stack gaps), `14px` (vertical card stacks, 2-column grids, and workbench top padding), `20px` (standard card padding `20px 22px` and exam toolbar margin), and `32px` (section block top separation).

## Elevation & Depth

Surfaces are **flat by default**. Depth is communicated through surface value shifts (`--bg-ground` -> `--bg-tint` -> `--bg-surface`) and crisp `1px solid` hairline dividers rather than drop shadows.

### Shadow Vocabulary
- **Card Surface (token defined, rest-flat):** `--shadow-card` (`0 2px 8px rgba(38, 17, 29, 0.05)` Bodleian; `rgba(16, 35, 63, 0.05)` Clarendon; `rgba(42, 37, 32, 0.05)` Lexicon) — defined as a minimal single-layer ambient token for paper cards; standard content panels render flat with `1px solid var(--border-hairline)`.
- **Off-Canvas Drawer (`box-shadow: var(--shadow-drawer)`):** `0 12px 32px rgba(28, 12, 22, 0.22)` (Bodleian), `rgba(10, 22, 42, 0.24)` (Clarendon), `rgba(28, 24, 20, 0.24)` (Lexicon) — applied only when the suite or scholia rail slides over content at `<= 1279px` / `<= 1023px`.
- **Active Current Cell Ring (`box-shadow: 0 0 0 1px var(--accent-primary)`):** Applied to the currently active cell in the 50-cell exam matrix so it stands out without shifting cell dimensions.

### Named Rules
**The Flat-By-Default Rule.** Content cards, option rows, and navigation bars rely on `1px solid` borders and tonal paper contrast rather than elevated drop shadows; reserve heavy elevation (`--shadow-drawer`) strictly for responsive off-canvas drawers.

## Shapes

Sophos Codex uses restrained, bookish rectilinear geometry with softly rounded corners stepped strictly by container scale:
- **4px:** Clear-search micro buttons inside the suite directory filter.
- **6px:** Compact tabular matrix cells and exam option letter badges.
- **7px:** Rail directory items, mood switcher tiles, lexicon search field, drawer close buttons, and specimen trap callouts.
- **8px:** Standard action buttons, rail search input, exam timer well, formal conclusion block, and scholia trap boxes.
- **10px:** Interactive exam option rows, explanation callouts, and distractor analysis tables.
- **12px:** Primary content panels, 2x2 progression ladder frame, exam toolbar, 50-cell question matrix, question cards, tier mastery strip, and cross-suite bridge buttons.
- **999px:** Status ledger pills, filter chips, guide-word badge, chain step circles, and scrollbar thumbs.
- **50% Circle:** Mood theme color swatch dots (`8px × 8px`).

**Structural Hairlines:** Dividers inside cards, distractor tables, and the 2x2 progression ladder use `1px solid var(--border-hairline)`, with hidden overflow on multi-cell grids so inner cell hairlines clip cleanly to the `12px` outer radius.

### Named Rules
**The No-Nested-Card Rule.** Never nest bordered surface panels inside other panels or apply thick left-edge accent bars (`> 1px`); separate internal fields with `1px solid var(--border-hairline)` horizontal rules or recessed `--bg-ground` / `--bg-tint` regions.

## Components

### Buttons
Compact tactile controls (`font-weight: 600`, `140ms ease` background and border transitions, `2px solid var(--focus-ring)` focus-visible outline).
- **Shape:** Moderately rounded (`8px` radius).
- **Primary:** `--accent-primary` background (`#204B8D`), `#FFFFFF` text, `--accent-primary` 1px border, `8px 14px` padding (`5px 10px` for compact tier/exam buttons).
- **Hover / Focus:** Transitions to `--accent-primary-hover` (`#17396D`); disabled state drops to `opacity: 0.45` with `not-allowed` cursor.
- **Secondary / Default:** `--bg-surface` (`#FFFFFF`) background, `--ink-primary` text, `1px solid var(--border-hairline)` stroke; hovers to `--bg-subtle` (`#EFEBF3`).
- **Danger:** `--accent-danger-soft` (`#FAECEE`) background, `--accent-danger` (`#A62B38`) text, `--accent-danger-border` stroke; hovers to solid `--accent-danger` fill with `#FFFFFF` text.

### Chips & Pills
Dual-family pill system separating interactive filters from read-only status rubrics.
- **Filter Pills:** Full pill (`999px` radius), `5px 12px` padding, `0.78rem` medium weight, `--bg-surface` fill with hairline border; hovers to `--bg-subtle`; active selection flips to solid `--accent-primary` fill with `#FFFFFF` text.
- **Ledger & Tier Pills:** Full pill (`999px` radius), `4px 10px` padding, `0.75rem` font size across five semantic variants: neutral (`--bg-surface`), Intermediate (`--accent-primary-soft`), Basic / Correct (`--accent-valid-soft`), Advanced (`--accent-warn-soft`), and Expert / Wrong (`--accent-danger-soft`).
- **Guide-Word Badge:** Full pill (`999px`), `2px 7px` padding, `--bg-subtle` fill, uppercase `JetBrains Mono` (`0.63rem`, `0.03em` tracking).

### Cards / Containers
Flat archival paper panels with hairline borders and clean internal dividers.
- **Corner Style:** `12px` radius (`overflow: hidden` when hosting edge-to-edge divided rows).
- **Background:** `--bg-surface` (`#FFFFFF` in Bodleian/Clarendon, `#FCF9F2` in Lexicon); worked cases use recessed `--bg-tint` (`#F1EFF5`).
- **Shadow Strategy:** Flat by default (refer to Elevation & Depth).
- **Border:** `1px solid var(--border-hairline)`.
- **Internal Padding:** `20px 22px` for standard panels, `12px 15px` for live diagnostic specimens, `22px 24px` for exam question panels, and `16px 20px` for the exam toolbar.

### Inputs / Fields
- **Rail Filter Input:** `8px` radius, `--rail-surface` (`#482034`) fill, `1px solid var(--rail-border)` border, `--rail-ink` text, `--rail-ink-muted` placeholder, `7px 30px 7px 32px` padding accommodating leading search icon and trailing clear button; focuses with `2px solid var(--rail-ink)` outline.
- **Lexicon Filter Input:** `7px` radius, `--bg-surface` fill, `1px solid var(--border-hairline)` border, `5px 9px` padding, `0.76rem` text.

### Navigation
- **Top Mode Bar:** Sticky `56px` white surface bar with `1px` bottom hairline. Tabs use `0.7rem`–`0.705rem` medium text on desktop (icons hidden at `>= 1024px`), `2px solid transparent` bottom indicator shifting to `--accent-primary` (`600` weight) when active, and keyboard arrow navigation (`ArrowLeft` / `ArrowRight`). Mobile (`<= 1023px`) adds `34px × 34px` (`8px` radius) drawer toggle buttons and wraps tabs onto a full-width second row.
- **Suite Directory Rail:** Sticky `272px` dark buckram rail with bottom fade mask on the scroll list (`calc(100% - 18px)` to transparent), uppercase `0.6875rem` group headers, `7px`-radius directory items (`5px 9px` padding) flipping onto `--rail-active-bg` when active, and a 3-column reading mood switcher at the base.

### Signature Components
- **50-Cell Split-Flap Question Matrix:** Auto-fill CSS Grid (`minmax(34px, 1fr)`, `4px` gap) rendering 50 `30px`-tall `6px`-radius cells in tabular `JetBrains Mono` (`0.72rem`). States: resting (`--bg-ground`), current (`--accent-primary` border + `1px` box-shadow ring), answered (`--accent-primary-soft`), correct (`--accent-valid-soft`), and wrong (`--accent-danger-soft`).
- **2x2 Progression Ladder:** `12px`-radius 2-column grid divided internally by `1px solid var(--border-hairline)` hairlines (collapses to 1 column at `<= 899px`), pairing each difficulty tier pill with a compact drill button and diagnostic check.
- **Exam Option Row & Distractor Ledger:** `10px`-radius option buttons (`28px` badge column + text + status icon) with selected, correct, and wrong states, paired with a flat `10px`-radius divided distractor table highlighting the chosen trap row in `--accent-danger-soft`.

## Do's and Don'ts

### Do:
- **Do** route all colors through the CSS custom properties in `src/styles/themes.css` so `bodleian`, `clarendon`, and `lexicon` mood switches remain seamless and high-contrast.
- **Do** apply tabular numerals (`font-variant-numeric: tabular-nums`) and `JetBrains Mono` to all suite codes, mastery ratios, exam timers, and 50-cell matrix indices.
- **Do** constrain reading stems, concept definitions, and scholia prose to `65ch`–`68ch` for sustained study legibility.
- **Do** separate adjacent concepts, progression stages, and distractor analyses using `1px solid var(--border-hairline)` dividers rather than stacked card shadows.
- **Do** preserve keyboard accessibility (`ArrowLeft`/`ArrowRight` on topbar tabs, `1`–`4` and `ArrowLeft`/`ArrowRight` in Single Focus exam mode, `Escape` to dismiss responsive drawers) and visible `2px solid var(--focus-ring)` outlines.

### Don't:
- **Don't** nest bordered surface panels inside other panels or introduce `border-left` accent stripes wider than `1px`.
- **Don't** invent new accent hues outside the four semantic rubrics (`primary`, `valid`, `danger`, `warn`) or use semantic danger/valid colors for neutral branding.
- **Don't** drop reading ground contrast into dark-mode cards inside the central workbench; only the left buckram directory rail is dark-ground.
- **Don't** omit `prefers-reduced-motion` support (`0.01ms` transition/animation override) when introducing drawer or button state transitions.
