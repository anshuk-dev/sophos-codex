---
name: Sophos Codex — Philosophy Mastery Studio
description: Primary-source philosophical workbench pairing persistent scholia and etymology with Subfield Atlas navigation, Argue & Teach studio playbooks, and distractor-diagnostic 250-question 5-set mastery exams (5,750 total questions across 23 suites) in three scholarly reading moods.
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
    fontSize: "clamp(1.52rem, 2.2vw, 1.85rem)"
    fontWeight: 600
    lineHeight: 1.08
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
  input-workbench:
    backgroundColor: "{colors.rag-surface}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.md}"
    padding: "8px 34px 8px 34px"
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
  atlas-nav-item:
    backgroundColor: "{colors.rag-paper}"
    textColor: "{colors.ink-secondary}"
    rounded: "{rounded.nav}"
    padding: "7px 9px"
  atlas-nav-item-active:
    backgroundColor: "{colors.primary-soft}"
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

Sophos Codex is a scholarly reading, seminar argumentation, and diagnostic examination workbench built to resemble a bound Oxford reference codex laid open beside live marginalia. A dark cloth-bound directory rail anchors 23 philosophical suites on the left, a bright rag-paper editorial column carries six workbench modes—`Concepts & Ladder`, `Chains & Args`, `Deep-Dive`, `Patterns & Traps`, `Argue & Teach`, and `Exam <answered>/250`—at the center, and a recessed-tint scholia rail keeps primary citations, etymologies, and distractor traps continuously visible on the right.

Density is calibrated for sustained study across 5,750 total questions (250 questions per suite arranged into five 50-question sets `Set I`–`Set V` plus `All 250`): prose stays constrained to a 65ch–68ch reading measure (74ch on compact specimen stems, 78ch on compact suite summaries), tabular numerals align mastery ratios (`0/250`, `0/5750`) and 50-cell set matrices without layout shift, and semantic color serves strictly as an analytical rubric (cobalt for selection and primary action, moss or verdigris for valid proofs, crimson or vermilion for distractor traps and lethal severities, amber for advanced caution and subtle severities). The system supports three persistent light-ground reading moods—Bodleian Evening (default), Clarendon Analytic, and Lexicon Daylight—switching surface, ink, rail cloth, and accent registers via `data-theme` without altering spatial geometry.

**Key Characteristics:**
- Tri-pane ledger architecture: sticky buckram navigation rail (272px), bounded rag-paper workbench (max-width 980px), and sticky recessed scholia rail (320px).
- Six top-bar workbench modes (`Concepts & Ladder`, `Chains & Args`, `Deep-Dive`, `Patterns & Traps`, `Argue & Teach`, `Exam <answered>/250`) plus a Subfield Atlas that shifts from a compact pill strip to a sticky 216px–248px index column at `>= 1100px`.
- 250-question 5-set exam bank per suite (`Set I`–`Set V` + `All 250`) totaling 5,750 questions across 23 suites, with set-scoped tier/status counts and Continuous Ledger batch loading.
- Three switchable scholarly mood themes (`bodleian`, `clarendon`, `lexicon`) persisted in local storage via `data-theme` on the document root.
- Editorial serif authority (`Newsreader`) paired with clean UI sans (`Plus Jakarta Sans`) and tabular monospace (`JetBrains Mono`) on flat hairline-divided surfaces (1px borders, 12px outer panel radius).

## Colors

The palette pairs high-contrast cloth-bound navigation rails with crisp archival paper grounds and restrained rubric accents across three selectable reading moods.

### Primary (Bodleian Evening Default)
- **Cobalt Rubric** (`#204B8D`): Primary interactive actions, active topbar tab underline, active filter pills, primary-source links, Socratic step badges, cross-suite jump pills, and selected option borders.
- **Cobalt Rubric Deep** (`#17396D`): Hover state for primary buttons (`--accent-primary-hover`).
- **Cobalt Soft Wash** (`#E9EFF8`) & **Cobalt Border** (`#B5C8E4`): Selected question matrix cells, selected answer rows, formal conclusion callout, active Subfield Atlas items, linked-concept highlight wash (`.is-linked-highlight`), Classic distractor severity pills, and Intermediate tier pills.

### Semantic Status & Tier Rubrics (Bodleian Evening)
- **Moss Valid** (`#236B48`), **Soft** (`#E8F4EE`), **Border** (`#ABD4BE`): Correct exam grades, valid argument counter-replies, `How to Explain & Remember` teaching takeaway dividers, and Basic tier pills.
- **Crimson Distractor** (`#A62B38`), **Soft** (`#FAECEE`), **Border** (`#E5B4BA`): Wrong answers, edge-case failure notes, distractor trap callouts, Audience Trap labels, Expert tier pills, Lethal distractor severity pills, and destructive reset confirmation.
- **Amber Caution** (`#855213`), **Soft** (`#F9F2E6`), **Border** (`#DFC79F`): Advanced tier pills, Subtle distractor severity pills, and warning badges.

### Neutral Paper & Plum Buckram Rail (Bodleian Evening)
- **Rag Paper Ground** (`#F7F6F9`): Main canvas ground, resting exam matrix cells, option rows, concept link pills, and active suite item background inside the rail (`--rail-active-bg`).
- **Pure Rag Surface** (`#FFFFFF`): Elevated flat panels, top sticky bar, progression grid, filter pills, workbench search inputs, and secondary buttons.
- **Subtle Rag** (`#EFEBF3`), **Recessed Scholia Tint** (`#F1EFF5`), **Hover Rag** (`#EAE4F0`): Right scholia rail background, exam timer well, guide-word badge, bridge-rule rows, worked diagnostic cases, and hover surfaces.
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

Note on Clarendon swatch indicator: the mood switcher chip in the left rail displays Clarendon's vermilion swatch (`#B83B2A`) alongside Prussian cloth (`#10233F`) and chalk ground (`#F7F8FA`), while `--accent-primary` remains Prussian Cobalt (`#1B4B8C`). Active mood buttons shift swatch dot strokes from `rgba(255, 255, 255, 0.45)` to `rgba(29, 20, 30, 0.34)` so light paper dots stay visible against `--rail-active-bg`.

### Named Rules
**The Semantic Rubric Rule.** Reserve `--accent-valid`, `--accent-danger`, and `--accent-warn` strictly for logical validity, distractor traps, edge-case failures, distractor severities, and difficulty tiers—never for decorative highlights.
**The Cloth-and-Paper Contrast Rule.** Keep the left navigation rail dark buckram (`#3A1829` / `#10233F` / `#2A2520`) and the reading workbench high-key paper (`#F7F6F9` / `#F7F8FA` / `#F5F0E6`), flipping active rail items cleanly onto `--rail-active-bg`.

## Typography

**Display Font:** `Newsreader` (fallback: `'EB Garamond', Georgia, serif`)
**Body Font:** `Plus Jakarta Sans` (fallback: `-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`)
**Label/Mono Font:** `JetBrains Mono` (fallback: `'IBM Plex Mono', ui-monospace, monospace`)

**Character:** Classical scholarly serif authority for suite titles, conceptual stems, lexicon headwords, and exam prompts paired with crisp humanist sans mechanics and tabular monospace indices that prevent jitter when set counters, total progress (`0/5750`), or timers tick.

### Hierarchy
- **Display** (`600`, `clamp(1.52rem, 2.2vw, 1.85rem)`, `line-height: 1.08`, `letter-spacing: -0.025em`): Suite header titles (`<h1>`) at the top of the central workbench.
- **Headline** (`600`, `1.45rem`, `line-height: 1.25`, `letter-spacing: -0.02em`): Major section headings (`<h2>`, scaling to `1.2rem` on the compact progression ladder and `1.1rem` on the live diagnostic specimen).
- **Title** (`600`, `1.18rem`–`1.25rem`, `line-height: 1.3`, `letter-spacing: -0.01em`): Concept card titles, chain headers, teaching script headings, worked case titles (`1.08rem`), and brand wordmark (`1.25rem`).
- **Body** (`400`–`500`, `0.9375rem` / `15px` prose and `0.78rem`–`0.9125rem` UI copy, `line-height: 1.45`–`1.6`): Concept definitions, operational mechanics, Socratic steps (`0.875rem`), exam options (`0.9125rem`), compact ladder rows (`0.78rem`–`0.9rem`), and summaries (`Newsreader` `0.85rem` in suite header, `0.9rem` on specimen stem, `1.15rem` on exam stem).
- **Label** (`600`, `0.625rem`–`0.75rem`, `letter-spacing: 0.03em`–`0.06em`, uppercase on group, guide-word, and field labels): Rail group headings, field metadata labels (`Intuitive Analogy`, `Operational Mechanism`, `Nuance & Edge Cases`, `Argue & Teach Playbook`, `Recall Anchor`), tabular suite codes (`01`–`23`), mastery counters (`0/250`, `0/5750`), and exam matrix cell numerals (`0.72rem`).

### Named Rules
**The Tabular Numerals Rule.** Every live counter, score ratio, suite code, timer (`MM:SS`), Socratic step badge, and matrix index applies `font-variant-numeric: tabular-nums` in `JetBrains Mono` so updating counts never shifts adjacent labels.
**The Reading Measure Rule.** Constrain long-form definitions, exam stems, and feedback explanations to `65ch`–`68ch` (`66ch` on exam stems and field values, `68ch` on `.measure` prose), allowing `74ch` on the compact specimen stem and `78ch` on the single-line suite header summary.

## Layout

Sophos Codex uses a fixed-edge three-column CSS Grid shell at desktop widths (`>= 1280px`):
- **Left Directory Rail:** `272px` wide, sticky (`height: 100vh`, `top: 0`), vertically scrolling 23-suite directory with sticky header search and sticky footer (`Codex Progress <answered>/5750` + 3-mood switcher).
- **Center Workbench Column:** Flexible `minmax(0, 1fr)` column holding the sticky `56px` top mode bar and centered reading workbench (`max-width: 980px`, `padding: 8px 24px 44px`).
- **Right Scholia Rail:** `320px` wide, sticky (`height: 100vh`, `top: 0`), scrolling contextual marginalia, primary sources (capped at 3 with inline expand toggle), and technical lexicon.

### Responsive Breakpoints & Spacing Rhythm
- **`min-width: 1360px`:** Wide desktop topbar tabs expand slightly (`padding: 0 7px`, `font-size: 0.72rem`) across all 6 modes plus the guide-word pill.
- **`min-width: 1100px`:** Subfield Atlas layout shifts from a vertical stack into a 2-column CSS Grid (`minmax(216px, 248px) minmax(0, 1fr)`, `gap: 16px`). The `.subfield-atlas` panel becomes a sticky sidebar (`top: 68px`, `max-height: calc(100vh - 82px)`, `padding: 14px`) displaying vertical `7px`-radius subfield items with 2-line clamped summaries and an always-visible subfield dossier.
- **`min-width: 1024px`:** Topbar tabs sit in a single horizontal row (`font-size: 0.705rem`, `padding: 0 5px`) with tab SVG icons hidden so all 6 modes (`Concepts & Ladder`, `Chains & Args`, `Deep-Dive`, `Patterns & Traps`, `Argue & Teach`, `Exam <answered>/250`) and the guide-word badge fit cleanly on one 56px line.
- **`max-width: 1279px`:** Shell collapses to 2 columns (`272px minmax(0, 1fr)`). Right scholia rail converts into a fixed off-canvas drawer (`width: min(340px, 90vw)`), and `.topbar-guide-badge` caps at `max-width: 185px`.
- **`max-width: 1023px`:** Shell collapses to 1 column (`minmax(0, 1fr)`). Left directory rail converts into a fixed off-canvas drawer (`width: min(296px, 88vw)`) backed by a translucent scrim (`rgba(16, 12, 18, 0.45)`). Topbar wraps tabs onto a second bordered row (`padding: 9px 8px`, `font-size: 0.78rem`) with icons visible. Workbench padding adjusts to `18px 16px 40px`, 2-column splits stack to 1 column, and the 4-tier mastery breakdown shifts from 4 columns to 2.
- **`max-width: 899px`:** The 2x2 progression ladder grid and 2x2 specimen option grid collapse to single-column stacks.
- **`max-width: 820px`:** The topbar guide-word badge truncates at `max-width: 240px` and the wrapped tab strip gains a right-edge horizontal fade mask (`padding-right: 30px`).
- **Spacing Rhythm:** `4px` (tight swatch and matrix gaps), `8px` (button, pill, and option stack gaps), `14px` (vertical card stacks, 2-column grids, and toolbar/matrix bottom margins), `20px` (standard card padding `20px 22px`), and `32px` (section block top separation).

## Elevation & Depth

Surfaces are **flat by default**. Depth is communicated through surface value shifts (`--bg-ground` -> `--bg-tint` -> `--bg-surface`) and crisp `1px solid` hairline dividers rather than drop shadows.

### Shadow Vocabulary
- **Card Surface (token defined, rest-flat):** `--shadow-card` (`0 2px 8px rgba(38, 17, 29, 0.05)` Bodleian; `rgba(16, 35, 63, 0.05)` Clarendon; `rgba(42, 37, 32, 0.05)` Lexicon) — defined as a minimal single-layer ambient token for paper cards; standard content panels render flat with `1px solid var(--border-hairline)`.
- **Off-Canvas Drawer (`box-shadow: var(--shadow-drawer)`):** `0 12px 32px rgba(28, 12, 22, 0.22)` (Bodleian), `rgba(10, 22, 42, 0.24)` (Clarendon), `rgba(28, 24, 20, 0.24)` (Lexicon) — applied only when the suite or scholia rail slides over content at `<= 1279px` / `<= 1023px`.
- **Active Current Cell Ring (`box-shadow: 0 0 0 1px var(--accent-primary)`):** Applied to the currently active cell in the 50-cell set exam matrix so it stands out without shifting cell dimensions.

### Named Rules
**The Flat-By-Default Rule.** Content cards, option rows, and navigation bars rely on `1px solid` borders and tonal paper contrast rather than elevated drop shadows; reserve heavy elevation (`--shadow-drawer`) strictly for responsive off-canvas drawers.

## Shapes

Sophos Codex uses restrained, bookish rectilinear geometry with softly rounded corners stepped strictly by container scale:
- **4px:** Clear-search micro buttons inside rail and workbench filter fields.
- **6px:** Compact tabular matrix cells and exam option letter badges.
- **7px:** Rail directory items, desktop Subfield Atlas items (`.atlas-nav-item`), mood switcher tiles, lexicon search field, drawer close buttons, and specimen trap callouts.
- **8px:** Standard action buttons, rail and workbench search inputs, exam timer well, formal conclusion and bridge-rule rows, compact specimen options, and scholia trap boxes.
- **10px:** Interactive exam option rows, explanation callouts, and distractor analysis tables.
- **12px:** Primary content panels, Subfield Atlas container, 2x2 progression ladder frame, exam toolbar, 50-cell set question matrix, question cards, tier mastery strip, and cross-suite bridge buttons.
- **999px:** Status ledger pills, filter chips, mobile Subfield Atlas pills, linked-concept and cross-suite jump pills, guide-word badge, chain step circles, Socratic step circles, and scrollbar thumbs.
- **50% Circle:** Mood theme color swatch dots (`8px × 8px`).

**Structural Hairlines:** Dividers inside cards, distractor tables, recall anchor ledgers, and the 2x2 progression ladder use `1px solid var(--border-hairline)`, with hidden overflow on multi-cell grids so inner cell hairlines clip cleanly to the `12px` outer radius.

### Named Rules
**The No-Nested-Card Rule.** Never nest bordered surface panels inside other panels or apply thick left-edge accent bars (`> 1px`); separate internal fields with `1px solid var(--border-hairline)` horizontal rules or recessed `--bg-ground` / `--bg-tint` regions.

## Components

### Buttons
Compact tactile controls (`font-weight: 600`, `140ms ease` background and border transitions, `2px solid var(--focus-ring)` focus-visible outline).
- **Shape:** Moderately rounded (`8px` radius).
- **Primary:** `--accent-primary` background (`#204B8D`), `#FFFFFF` text, `--accent-primary` 1px border, `8px 14px` padding (`5px 10px` for compact header/exam buttons).
- **Hover / Focus:** Transitions to `--accent-primary-hover` (`#17396D`); disabled state drops to `opacity: 0.45` with `not-allowed` cursor.
- **Secondary / Default:** `--bg-surface` (`#FFFFFF`) background, `--ink-primary` text, `1px solid var(--border-hairline)` stroke; hovers to `--bg-subtle` (`#EFEBF3`).
- **Danger:** `--accent-danger-soft` (`#FAECEE`) background, `--accent-danger` (`#A62B38`) text, `--accent-danger-border` stroke; hovers to solid `--accent-danger` fill with `#FFFFFF` text.

### Chips & Pills
Dual-family pill system separating interactive filters and cross-links from read-only status rubrics.
- **Filter Pills:** Full pill (`999px` radius), `5px 12px` padding (`4px 10px` at `0.74rem` inside `.exam-toolbar`), `0.78rem` medium weight, `--bg-surface` fill with hairline border; hovers to `--bg-subtle`; active selection flips to solid `--accent-primary` fill with `#FFFFFF` text. Used for difficulty tiers, exam sets (`Set I: 1–50`–`Set V: 201–250`, `All 250`), subfields, distractor severities, and exam modes/layouts.
- **Ledger, Tier & Severity Pills:** Full pill (`999px` radius), `4px 10px` padding (`2px 8px` at `0.71rem` inside `.ladder-tier-col`), `0.75rem` font size across five semantic variants: neutral (`--bg-surface`), Intermediate / Classic (`--accent-primary-soft`), Basic / Correct (`--accent-valid-soft`), Advanced / Subtle (`--accent-warn-soft`), and Expert / Wrong / Lethal (`--accent-danger-soft`).
- **Linked-Concept & Cross-Suite Jump Pills:** Full pill (`999px` radius), `4px 10px` padding, `0.74rem` medium text. `.concept-link-pill` rests on `--bg-ground` and scrolls to highlight target cards with `.is-linked-highlight` (`--accent-primary-soft` fill and `--accent-primary` border); `.suite-jump-pill` rests on `--accent-primary-soft` and inverts to solid `--accent-primary` on hover.
- **Guide-Word Badge:** Full pill (`999px`), `2px 7px` padding, `--bg-subtle` fill, uppercase `JetBrains Mono` (`0.625rem`, `0.03em` tracking, `max-width: 245px` on wide desktop).

### Cards / Containers
Flat archival paper panels with hairline borders and clean internal dividers.
- **Corner Style:** `12px` radius (`overflow: hidden` when hosting edge-to-edge divided rows such as Operational Protocols and Recall Anchors).
- **Background:** `--bg-surface` (`#FFFFFF` in Bodleian/Clarendon, `#FCF9F2` in Lexicon); worked diagnostic cases and bridge-rule rows use recessed `--bg-tint` (`#F1EFF5`).
- **Shadow Strategy:** Flat by default (refer to Elevation & Depth).
- **Border:** `1px solid var(--border-hairline)`.
- **Internal Padding:** `20px 22px` for standard concept, chain, pattern, and Argue & Teach panels; `7px 12px` for the compact Live Diagnostic Specimen (`.specimen-panel`); `22px 24px` for exam question panels; and `13px 16px` for the exam/patterns toolbar (`.exam-toolbar`).

### Inputs / Fields
- **Rail Filter Input:** `8px` radius, `--rail-surface` (`#482034`) fill, `1px solid var(--rail-border)` border, `--rail-ink` text, `--rail-ink-muted` placeholder, `7px 30px 7px 32px` padding accommodating leading search icon and trailing clear button; focuses with `2px solid var(--rail-ink)` outline.
- **Workbench Search Input:** `8px` radius, `--bg-surface` fill, `1px solid var(--border-hairline)` border, `8px 34px 8px 34px` padding, `0.84rem` text, used across Concepts & Ladder, Argue & Teach, Deep-Dive Recall Anchors, and Patterns & Traps.
- **Lexicon Filter Input:** `7px` radius, `--bg-surface` fill, `1px solid var(--border-hairline)` border, `5px 9px` padding, `0.76rem` text.

### Navigation
- **Top Mode Bar:** Sticky `56px` white surface bar (`padding: 0 10px` base, `0 12px` at `>= 1024px`) hosting 6 tabs (`Concepts & Ladder`, `Chains & Args`, `Deep-Dive`, `Patterns & Traps`, `Argue & Teach`, `Exam <answered>/250`), the suite guide-word badge, and the `Aa` Typography Studio trigger (`topbar-typo-btn`) opening a `376px` archival popover (`Apply Scope`, 11 Body Typefaces with Serif/Sans/Mono filters, 8 Heading Font pairings, 5 Text Sizes `93%`–`125%`, Weight `400`/`500`/`600`, Alignment `Left`/`Justify`, Letter Spacing, Line Rhythm, Measure, Live Specimen, `Reset`). Desktop tabs (`>= 1024px`) use `0.705rem` medium text (`0.72rem` at `>= 1360px`), hide tab SVG icons, and indicate active state via `2px solid var(--accent-primary)` bottom border and `600` weight, with keyboard arrow navigation (`ArrowLeft` / `ArrowRight`). Mobile (`<= 1023px`) adds `34px × 34px` (`8px` radius) drawer toggle buttons and wraps tabs onto a full-width second row (`padding: 9px 8px`, `0.78rem`) with icons visible and a `30px` right-edge fade mask at `<= 820px`.
- **Suite Directory Rail:** Sticky `272px` dark buckram rail with bottom fade mask on the scroll list (`calc(100% - 18px)` to transparent), uppercase `0.6875rem` group headers, `7px`-radius directory items (`5px 9px` padding) flipping onto `--rail-active-bg` when active, a `Codex Progress <answered>/5750` footer summary, and a 3-column reading mood switcher whose active swatch dots switch to a dark border (`rgba(29, 20, 30, 0.34)`).

### Signature Components
- **Subfield Atlas Menu & Sticky Column:** Dual-mode subfield index (`.subfield-atlas`) inside `Concepts & Ladder`. Below `1100px`, renders as `999px` pill buttons (`5px 11px`) on `--bg-ground` paired with a collapsible `<details>` dossier. At `>= 1100px`, docks as a `216px`–`248px` sticky column (`top: 68px`) with `7px`-radius vertical rows (`7px 9px`), 2-line clamped subfield summaries, and an expanded dossier showing `Core Tension` and `Why Often Overlooked`.
- **Expanded Concept Card & 2x2 Progression Ladder:** Compact 2x2 progression ladder (`.ladder-row`: `padding: 5px 11px`, `gap: 2px`, horizontal `.ladder-tier-col` header with `2px 8px` tier pill + `3px 9px` drill button) followed by the `7px 12px` Live Diagnostic Specimen (`0.9rem` stem, `5px 8px` `8px`-radius 2x2 options) and Concept cards presenting rich-text-formatted (`RichText` parsing `*em*`, `**strong**`, and monospace `.rt-code` notation spans) semantic `.concept-slot` bands for `Intuitive Analogy`, `Operational Mechanism`, `Nuance & Edge Cases`, `Argue & Teach Playbook`, `Recall Anchor`, `Primary Source`, and `Linked Concepts` / `Cross-Suite Jumps` pills.
- **Argue & Teach Studio:** Seminar performance workbench combining `Argue & Teach Playbooks` (`60s Novice Explanation` vs `Expert Defense` split, numbered `22px × 22px` `999px` Socratic sequence badges `.socratic-step-num`, and `Memorable Analogy` vs `Audience Trap`), `Seminar Debate Moves & Teaching Analogies` (`Thesis` callout + `Steelman Formulation` + `Classic Objection` / `Counter-Reply`), and a searchable hairline-divided `Recall Anchors` ledger (`42px` mono index column + `1rem` `Newsreader` prose).
- **250-Question 5-Set Exam Engine & 50-Cell Matrix:** Partitioned into five 50-question sets (`Set I: 1–50` through `Set V: 201–250`) plus `All 250`, with set-scoped tier counts, status counts (`Unanswered`, `Missed Review`), `4`-column `.tier-breakdown` strip, and an auto-fill CSS Grid navigator (`.question-matrix`, `minmax(34px, 1fr)`, `4px` gap, `padding: 10px 12px`) rendering `30px`-tall `6px`-radius cells in tabular `JetBrains Mono` (`0.72rem`). Graded question cards include `How to Explain & Remember` (`.teaching-takeaway-block` under `--accent-valid-border`) and a `10px`-radius divided distractor table highlighting the chosen trap row in `--accent-danger-soft`.

## Do's and Don'ts

### Do:
- **Do** route all colors through the CSS custom properties in `src/styles/themes.css` so `bodleian`, `clarendon`, and `lexicon` mood switches remain seamless and high-contrast.
- **Do** apply tabular numerals (`font-variant-numeric: tabular-nums`) and `JetBrains Mono` to all suite codes, mastery ratios (`0/250`, `0/5750`), exam timers, Socratic step numbers, and matrix indices.
- **Do** constrain reading stems, concept definitions, and scholia prose to `65ch`–`68ch` (`72ch` max on compact specimen stems, `75ch` max on single-line suite summaries) for sustained study legibility.
- **Do** separate adjacent concepts, progression stages, recall anchors, and distractor analyses using `1px solid var(--border-hairline)` dividers rather than stacked card shadows.
- **Do** preserve keyboard accessibility (`ArrowLeft`/`ArrowRight` on topbar tabs, `1`–`4` and `ArrowLeft`/`ArrowRight` in Single Focus exam mode, `Escape` to dismiss responsive drawers) and visible `2px solid var(--focus-ring)` outlines.

### Don't:
- **Don't** nest bordered surface panels inside other panels or introduce `border-left` accent stripes wider than `1px`.
- **Don't** invent new accent hues outside the four semantic rubrics (`primary`, `valid`, `danger`, `warn`) or use semantic danger/valid colors for neutral branding.
- **Don't** drop reading ground contrast into dark-mode cards inside the central workbench; only the left buckram directory rail is dark-ground.
- **Don't** omit `prefers-reduced-motion` support (`0.01ms` transition/animation override) when introducing drawer or button state transitions.
