# DESIGN.md — YojanaSathi

> Read this file fully before writing or changing any UI code in this project.
> It overrides the "Design - Civic Modern" section of README.md. Logic, data, routes and the rule engine do not change. Only the look, layout, motion and responsiveness change.

---

## 0. How to use this file (instructions for the AI)

1. Treat every token, rule and measurement here as a requirement, not a suggestion.
2. Do not touch `lib/eligibility.js`, `data/schemes.json` or routing. Restyle components and pages only.
3. Build in this order: tokens (`globals.css`, `tailwind.config.js`) → fonts (`layout.jsx`) → base components → pages.
4. After each page, check it against **Section 12 (Acceptance checklist)** at 360px, 768px and 1280px.
5. If a choice is not covered here, pick the option that is calmer, more legible and more tappable. Do not add decoration.
6. Never invent new colors, fonts or radii. Use the tokens below.

---

## 1. Design concept: "Ajrakh Civic"

**Who it is for:** Gujarati citizens, many on a mid-range phone, many reading Gujarati first, some filling the form for a parent or grandparent. They are anxious about paperwork and do not want to be tricked.

**Primary job:** Get a person from "which schemes can I claim?" to a clear Likely / Check documents / Not eligible answer in under two minutes, with the reason.

**Visual idea:** Gujarat's textile craft is the vernacular. Ajrakh block-print indigo, Rann of Kutch salt white, haldi (turmeric) yellow, and the Bandhani dot grid. The site should feel like a well-made printed government form crossed with a block-printed cloth: precise, warm, trustworthy, and unmistakably Gujarati. It must not look like a generic SaaS landing page.

**Where the boldness goes (only here):**
- The **home hero live sorter** (Section 7.1).
- The **results ledger** with status-edged cards and a stamp (Section 7.3).

Everything else stays quiet, flat and disciplined.

**Avoid (these read as templated):**
- Cream background with terracotta accent. The old palette (`#F5F2EB` + `#C96B3B`) is retired.
- Identical rounded cards with the same soft grey shadow on everything.
- Gradient washes, glassmorphism, blob backgrounds, floating emoji.
- ALL-CAPS tracked eyebrow labels above every heading.
- Numbered 01/02/03 markers, except where the content is truly a sequence (the 5 checker steps, the how-it-works steps).
- Arrows (→) added to every button, monospace labels, middle-dot meta strings.
- Fade-and-slide-up on every section, hover lift on every card.

---

## 2. Color tokens

Define as CSS variables on `:root` and expose in Tailwind. Never hard-code hex values in components.

### 2.1 Core palette

| Token | Name | Hex | Use |
|---|---|---|---|
| `--salt` | Rann salt | `#F6F6F2` | Page background |
| `--paper` | Paper | `#FFFFFF` | Cards, inputs, sheets |
| `--indigo` | Ajrakh indigo | `#1B2A6B` | Primary actions, headings, header, footer |
| `--indigo-deep` | Deep indigo | `#121C4A` | Footer, hero panel, pressed state |
| `--haldi` | Haldi | `#F4B400` | Single accent: highlights, focus ring, stamp, active step marker |
| `--ink` | Ink | `#1E2330` | Body text (never pure black) |
| `--ink-soft` | Soft ink | `#4A5163` | Secondary text |
| `--line` | Line | `#D9DAD3` | Borders and dividers |
| `--tint` | Indigo tint | `#E8EBF7` | Selected option background, subtle fills |

### 2.2 Status tokens (reserved: use only for eligibility meaning)

| Status | Solid | Tint background | Text on tint |
|---|---|---|---|
| Likely Eligible | `--ok` `#17694A` | `--ok-bg` `#E1F1E8` | `#0F4A33` |
| Check Documents | `--warn` `#B7791F` | `--warn-bg` `#FFF0C9` | `#6B4500` |
| Not Eligible | `--no` `#9B2F34` | `--no-bg` `#FBE4E2` | `#6E1D21` |

Rules:
- Status color is never the only signal. Every status also has an icon and a text label (EN + GU).
- Haldi is never used as text on a light background (contrast fails). Use it as a fill with `--indigo-deep` text, or as a highlight behind text.
- Text contrast minimum: 4.5:1 body, 3:1 large text and UI borders.

### 2.3 Dark mode
Not required for Phase 1. If added later, invert `--salt`/`--paper` to indigo-deep surfaces and keep status tokens with lighter tints. Do not ship half-done dark mode.

---

## 3. Typography

### 3.1 Fonts (load with `next/font/google`, `display: swap`)

| Role | Font | Why |
|---|---|---|
| Display / headings (Latin) | **Bricolage Grotesque** (variable, weights 600–800) | Distinctive, slightly quirky, modern; replaces Fraunces |
| Body + UI + Gujarati | **Hind Vadodara** (400, 500, 600, 700) | One family that carries both Latin and Gujarati with matching color and weight, so EN/GU toggling does not shift the layout feel |

- Remove Inter and Fraunces. Keep **Noto Sans Gujarati** only as the fallback after Hind Vadodara.
- Font stack: `var(--font-body), "Noto Sans Gujarati", system-ui, sans-serif`.
- When language is Gujarati, headings use Hind Vadodara 700 (Bricolage has no Gujarati glyphs). Set this with `html[lang="gu"] .font-display { font-family: var(--font-body); font-weight: 700; }`.

### 3.2 Fluid type scale (use `clamp`, base 16px, never below 14px)

| Token | Size | Line height | Weight | Use |
|---|---|---|---|---|
| `text-display` | `clamp(2.25rem, 1.2rem + 4.5vw, 4.5rem)` | 1.05 (GU: 1.3) | 800 | Home hero H1 only |
| `text-h1` | `clamp(1.875rem, 1.3rem + 2.4vw, 3rem)` | 1.15 (GU: 1.35) | 700 | Page titles |
| `text-h2` | `clamp(1.5rem, 1.2rem + 1.3vw, 2.125rem)` | 1.2 (GU: 1.4) | 700 | Section titles |
| `text-h3` | `clamp(1.125rem, 1.05rem + 0.4vw, 1.375rem)` | 1.3 (GU: 1.5) | 600 | Card titles |
| `text-body` | `1rem` (16px) | 1.6 (GU: 1.75) | 400 | Body |
| `text-small` | `0.875rem` (14px) | 1.5 (GU: 1.65) | 400–500 | Hints, meta, badges. Minimum size allowed |

Rules:
- Gujarati needs extra line height. Apply the GU values through `html[lang="gu"]`. Never clip Gujarati ascenders or matras with tight line heights or `overflow-hidden` on text boxes.
- Max line length 68ch for paragraphs. Headlines `text-wrap: balance`, paragraphs `text-wrap: pretty`.
- Sentence case everywhere. No ALL CAPS labels. Letter spacing: headings `-0.01em`, body `0`.
- Headline treatment: no single-word color accent or italic. The hero H1 uses one **haldi highlight bar** behind a whole phrase (a `background-size` underline-style marker covering the lower 35% of the line), applied to the phrase that carries the promise, not a random word.
- Use `font-variant-numeric: tabular-nums` for rupee amounts. Format Indian grouping (₹1,20,000) with `toLocaleString('en-IN')`.

---

## 4. Layout system, spacing, shape

### 4.1 Breakpoints (Tailwind, mobile first, always design 360px first)

| Name | Min width | Notes |
|---|---|---|
| base | 0 (design for 360) | Single column, bottom action bars |
| `sm` | 480px | Large phones, 2-up chips |
| `md` | 768px | Tablets, 2 columns |
| `lg` | 1024px | Desktop layout, sticky side rails |
| `xl` | 1280px | Max content width reached |
| `2xl` | 1536px | Only add outer margin, do not widen content |

### 4.2 Container and grid
- Content max width: `1200px`, centered. Horizontal padding: `16px` base, `24px` at `md`, `32px` at `lg`.
- 4-column grid on base, 8 on `md`, 12 on `lg`. Gap 16px base, 24px `md+`.
- Respect safe areas: `padding-left/right: max(16px, env(safe-area-inset-left/right))`; sticky bottom bars add `padding-bottom: env(safe-area-inset-bottom)`.
- Never allow horizontal scroll at any width from 320px up. Test by adding `outline` to all elements if needed.
- Use `min-h-dvh`, not `100vh`, for full-height sections (mobile browser bars).

### 4.3 Spacing scale (8px base)
`4, 8, 12, 16, 24, 32, 48, 64, 96`. Section vertical padding: `48px` base, `72px` `md`, `96px` `lg`. Do not use arbitrary values.

### 4.4 Shape (differentiated, not one radius for everything)

| Element | Radius |
|---|---|
| Inputs, buttons | `12px` |
| Cards, sheets, option cards | `16px` |
| Chips, badges, filter pills | `999px` |
| Result stamp | `0`, with notched (scalloped) edges via CSS mask |
| Images/illustrations | `0` or `16px`, never both on the same page |

### 4.5 Borders and elevation
- Default surface separation is a `1px solid var(--line)` border. No shadow.
- Exactly one shadow token, used only on sticky bars, dropdowns and modals: `0 8px 24px rgba(27, 42, 107, 0.14)` (indigo tinted, not grey).
- Selected state is a `2px` indigo border plus `--tint` background, not a shadow.

### 4.6 Signature pattern (use sparingly)
Two SVG patterns in `public/patterns/`:
- `bandhani.svg`: small dot grid on a 24px tile, 1.5px dots.
- `ajrakh.svg`: simple geometric diamond lattice, one stroke weight, one color.

Use them only at **8–12% opacity** in: hero panel background, footer top strip (a 12px-high repeating band), and empty-state illustrations. Never behind body text or inside cards.

---

## 5. Components

Every interactive element: minimum **48×48px** tap target, visible focus (`outline: 3px solid var(--haldi); outline-offset: 2px`), disabled state at 50% opacity with `cursor-not-allowed`.

### 5.1 Header
- Sticky, `--indigo` background, white text, height 64px (56px base is allowed if tap targets stay 48px).
- Left: logo mark (a simple stamp-circle with a check) + "YojanaSathi" in display font.
- Right (≥`md`): nav links (Home, Check eligibility, All schemes, Saved, How it works) + **EN / ગુજરાતી** segmented toggle.
- Base (<`md`): logo, language toggle (always visible, never hidden in the menu), menu button. Menu opens a full-height sheet from the right with large 56px links. Lock body scroll when open, close on Escape and route change, trap focus.
- Active link: haldi 3px underline, not a color change alone.
- The primary CTA "Check my schemes" is shown in the header at `lg+` as a haldi button with indigo-deep text.

### 5.2 Buttons
| Variant | Style |
|---|---|
| Primary | `--indigo` fill, white text, hover `--indigo-deep`, 12px radius, 48px height, 600 weight |
| Accent | `--haldi` fill, `--indigo-deep` text. Max one per screen. Used for the main "Check my schemes" CTA |
| Secondary | white fill, 1.5px indigo border, indigo text |
| Ghost | no border, indigo text, underline on hover |
| Danger | Not used. Destructive actions (clear saved) use Secondary with `--no` text |

- Pressed state: `transform: scale(0.98)`. Loading state: spinner replaces text, width does not change.
- Button text names the action ("Check my schemes", "Save scheme", "See documents"). No arrow glyphs.

### 5.3 Scheme card (`SchemeCard`)
```
┌──┬──────────────────────────────────────┐
│  │ [Central] Student                   ♡│
│▌ │ PM-Kisan Samman Nidhi                │
│▌ │ ₹6,000 per year in 3 instalments     │
│  │ Why you matched: land-owning farmer  │
│  │ [ See details ]            [Status]  │
└──┴──────────────────────────────────────┘
```
- 6px **status edge** on the left, colored by eligibility status (neutral `--line` on the All Schemes page).
- Title `text-h3`; benefit amount in display font 700, tabular numbers.
- Badges: "Central" (indigo tint) / "Gujarat" (haldi tint with indigo-deep text) plus category.
- Save (heart) button is a real 48px button with `aria-pressed`.
- Card is one link target for details; the save button sits outside the link and does not trigger navigation.
- Hover (pointer devices only, `@media (hover: hover)`): border darkens to indigo. No lift, no shadow.
- Grid: 1 column base, 2 at `md`, 3 at `xl` (All Schemes); Results uses a single column list for scanability.

### 5.4 Status badge (`StatusBadge`)
Pill, 14px text, 600 weight, icon + label, tint background and text color from Section 2.2. Icons: check-circle (Likely), file-search (Check documents), x-circle (Not eligible). Gujarati labels must not wrap: allow `white-space: nowrap` and let the card reflow instead.

### 5.5 Option card (`OptionCard`, checker answers)
- Full-width tappable tile, min height 56px, 16px radius, 1.5px `--line` border, left radio/checkbox indicator drawn inside the card.
- Selected: 2px indigo border, `--tint` background, filled indicator with white check.
- Grid: 1 column base, 2 columns at `sm` when there are more than 4 options and labels are short; keep 1 column for long labels.
- Use real `<input type="radio|checkbox">` visually hidden inside a `<label>`. Keyboard arrow keys work in radio groups.

### 5.6 Form fields
- 48px height, 16px font (prevents iOS zoom), 12px radius, 1.5px `--line` border, indigo border + haldi focus ring on focus.
- Label always visible above the field (no placeholder-only labels). Hint text below in `--ink-soft`. Error text in `--no` with an icon, and says how to fix it.
- Numeric inputs (income, age): `inputmode="numeric"`, `autocomplete="off"`. Show rupee prefix inside the field.

### 5.7 Progress (`ProgressSteps`)
- This is a real sequence, so numbering is correct here.
- Base: a slim 6px segmented bar (5 segments) across the top of the card plus text "Step 2 of 5: Education" (GU equivalent).
- `lg`: vertical step rail on the left: numbered circles, completed steps show a check, the active step has a haldi ring. Completed steps are clickable to go back.

### 5.8 Document checklist
Checkbox list; each item has the document name (EN/GU) and a short "where to get it" hint. Checking items updates a "3 of 6 ready" counter with `aria-live="polite"`. Provide a print-friendly layout (`@media print`: no header/footer, black text, checkboxes visible).

### 5.9 Official source box
Bordered block with a 4px indigo left edge, link text "Open official portal", external-link icon, and the line "Last verified: 6 Nov 2026" or "Not verified yet. Check the official portal." Opens in a new tab with `rel="noopener noreferrer"`.

### 5.10 Disclaimer strip
Thin band (not a modal) under the header on Results and Scheme detail: "Likely eligible, with proof and source. Final approval is by the government office." Haldi 4px top border, `--tint` background. Never use "Guaranteed" or "100% eligible" anywhere.

### 5.11 Filter chips and search
- Search field 48px with a clear (×) button. Filters are horizontally scrollable chips on base (`overflow-x-auto`, `scroll-snap-type: x proximity`, hidden scrollbar, fade edge mask) and wrap on `lg`.
- Active chip: indigo fill, white text. Inactive: white with line border.
- Show the live count: "12 schemes found" with `aria-live="polite"`.

### 5.12 Empty and error states
Bandhani-dot illustration at 10% opacity, one sentence saying what happened, one button saying what to do ("Clear filters", "Start the checker"). No apologies, no jokes.

### 5.13 FAQ accordion
Native `<details>`-style behavior or button with `aria-expanded`. Chevron rotates 180°, panel height animates (≤200ms). Hairline divider between items, no card boxes.

---

## 6. Motion

Motion explains a change. It is not ambient decoration.

| Moment | Spec |
|---|---|
| Home hero sorter | One orchestrated sequence on first load (Section 7.1). Runs once. |
| Checker step change | Content slides 24px horizontally and fades, 220ms `cubic-bezier(0.2, 0.8, 0.2, 1)`. Direction follows forward/back. |
| Results first reveal | Cards in each lane settle in with a 40ms stagger, max 8 cards animated, once per visit |
| Save heart | 160ms scale pop 1 → 1.2 → 1, plus text toast "Saved" (EN/GU), 2s |
| Accordion, menu sheet, tabs | 200ms ease-out |
| Buttons | 100ms scale on press only |

Rules:
- No scroll-triggered fade-ups on sections. No parallax. No looping animation, except the loading spinner.
- Honor `prefers-reduced-motion: reduce`: disable the sorter animation (show the final sorted state), replace slides with instant changes or 80ms fades.
- Animate only `transform` and `opacity`.

---

## 7. Page specifications

Alignment rule: **left-aligned text everywhere.** Center alignment only for the 404 page and empty states.

### 7.1 Home `/`

**Hero (the one memorable moment): the live sorter**

Desktop (`lg+`):
```
┌──────────────────────────────────────────────────────────┐
│ ░░ bandhani dots at 10% on indigo-deep panel ░░░░░░░░░░░ │
│                                                          │
│  Find the government schemes         ┌─ I am a ────────┐ │
│  you can actually claim.             │ (Student)(Farmer)│ │
│  [haldi bar under the promise]       │ (Woman)(Senior)  │ │
│                                      ├──────────────────┤ │
│  Answer 5 short questions.           │ ● Likely    3    │ │
│  Get the reason for every result.    │ ● Documents 2    │ │
│                                      │ ● Not for you 4  │ │
│  [ Check my schemes ]  [Browse all]  │  scheme chips    │ │
│                                      │  sort into lanes │ │
│                                      └──────────────────┘ │
└──────────────────────────────────────────────────────────┘
```
- Left: H1 in `text-display`, one supporting sentence, accent CTA + secondary link. Below: three trust facts in a plain row ("30 schemes", "Central + Gujarat only", "EN + ગુજરાતી"), as text, not stat-cards.
- Right: the **sorter** panel (white `--paper` card on the indigo-deep hero). A persona selector (Student, Farmer, Woman, Senior) switches a sample set of real scheme names from `schemes.json`. Chips start in a loose pile, then slide into three lanes (Likely, Check documents, Not eligible) with the status colors. This demonstrates the product in 2 seconds. It is a decorative preview: mark the panel `aria-label="Example of how results are sorted"` and include a plain text list for screen readers; the sample is clearly captioned "Example only".
- Animation runs once on load (≈900ms total). Persona switches re-sort in 400ms.
- Base/`md`: single column. H1, copy, CTA, then the sorter panel below (full width, lanes become three stacked rows). The hero is `min-h-0`, not forced to full viewport.

**Below the hero (quiet sections, left-aligned):**
1. **Categories**: 5 groups as large tappable rows (icon, name, scheme count). 1 column base, 2 at `md`, 5 across at `xl` as a single bordered strip with dividers (not 5 separate cards).
2. **Popular schemes**: horizontal scroll-snap row on base/`md` (card width 85vw/45vw), 3-column grid at `lg`.
3. **How it works**: the real 3-step sequence, numbered, vertical on base, horizontal with connecting line at `lg`.
4. **Honest promise** band: indigo-deep background, one paragraph about "Likely eligible, with proof and source" and "no accounts, no payments".
5. **FAQ** accordion, then footer.

### 7.2 Checker `/check`

Mobile (base):
```
┌─────────────────────────┐
│ ▰▰▱▱▱  Step 2 of 5      │
│ Education               │
│                         │
│ What is your current    │
│ class or course?        │
│ ┌─────────────────────┐ │
│ │ ○ Class 9           │ │
│ │ ● Class 12          │ │
│ │ ○ College           │ │
│ └─────────────────────┘ │
│                         │
├─────────────────────────┤  sticky, safe-area padded
│ [ Back ]  [   Next    ] │
└─────────────────────────┘
```
- One question group per screen section. Question text in `text-h2`. Helper text explains why it is asked in plain words.
- Sticky bottom action bar on base/`md` (white, top border + the single elevation shadow). Next is disabled until required answers are given; "I do not know" is always an available option for income and similar fields.
- `lg`: two columns: vertical step rail (4 cols) + question card (8 cols, max 720px). Buttons sit at the bottom of the card, not sticky.
- Persist answers in `sessionStorage` so refresh or accidental back does not lose progress. Back/Next must not scroll the page to a random position: scroll to the top of the question card and move focus to its heading.
- Final step button reads "See my results".

### 7.3 Results `/results` (the second memorable moment: the ledger)

Desktop (`lg+`):
```
┌───────────────┬─────────────────────────────────────────┐
│ STAMP         │ Likely eligible (5)                     │
│ ┌───────────┐ │ ▌ scheme card                           │
│ │ 5 likely  │ │ ▌ scheme card                           │
│ │ 3 check   │ │                                         │
│ │ 22 not    │ │ Check documents (3)                     │
│ └───────────┘ │ ▌ scheme card                           │
│ [Edit answers]│                                         │
│ [Print / save]│ Not eligible (22)  [collapsed by default]│
└───────────────┴─────────────────────────────────────────┘
```
- Left: a sticky **summary stamp** (4 cols): notched-edge panel with haldi border, large counts with status icons, and "Edit my answers". The stamp "stamps" onto the page once on first reveal (scale 1.08 → 1, 180ms, slight rotation −2° to 0°).
- Right (8 cols): three sections. Each section has a heading with a count and one sentence explaining what the status means.
- **Not eligible** is collapsed by default (the user cares most about what they can claim), expandable, and each card states the failed rule's reason.
- Each Likely card shows the "Why you matched" line. Each Check card shows exactly what to verify.
- Base/`md`: summary becomes a compact row of 3 count chips at the top. Below it, a **sticky segmented tab bar** (Likely / Check / Not eligible, with counts) switches the list. Tab bar sits under the header with `top: 64px`.
- Zero likely results: show an empty state with the Check documents list first and a plain-language next step.

### 7.4 All schemes `/schemes`
- Page header with search. Filters: category chips and a Central / Gujarat / All segmented control.
- `lg`: filters in a sticky left sidebar (3 cols), results grid (9 cols, 2 columns of cards). Below `lg`: filters in a horizontally scrolling chip row under the search; a "Filters" bottom sheet is not needed.
- Result count and an inline "Clear filters" ghost button.

### 7.5 Scheme detail `/schemes/[id]`
- Header block: badges, scheme name `text-h1`, benefit amount in display font, Save button and Share button.
- `lg`: main column (8 cols): Who can apply (rules in plain language), Benefit, How to apply, Documents checklist. Sticky right rail (4 cols): Official source box, "Check if I am eligible" button, last verified date.
- Base: same order in one column; Official source box comes right after the benefit; a sticky bottom bar shows "Save" and "Check eligibility".
- Always show the verified date or "Not verified yet. Check the official portal."

### 7.6 Saved `/saved`
Same card grid as All Schemes, plus a "Clear all saved" secondary button (confirm with a small inline confirm, not a browser `confirm()`). Empty state points to the checker.

### 7.7 How it works and About
Long-form text pages: single column, max 68ch, `text-h2` section headings, generous spacing. The "Rule engine, not AI" explanation is shown as a simple three-state diagram (Fails a rule → Not eligible, Unknown answer → Check documents, Passes → Likely eligible) using the status tokens.

### 7.8 404
Centered, one Bandhani illustration, "This page does not exist." and two buttons: "Go home", "All schemes".

### 7.9 Footer
`--indigo-deep` background, 12px Ajrakh pattern band on top edge. Columns: brand + the honest promise sentence, links, language toggle again, and a line: "Not an official government website. Always confirm on the official portal." Base: stacked, single column. `lg`: 4 columns.

---

## 8. Bilingual rules (EN / ગુજરાતી)

- All strings come from `lib/i18n.js`. No hard-coded text in components.
- Set `<html lang="en|gu">` when toggled so the correct font metrics and hyphenation apply.
- Layout must survive Gujarati text that is 20–35% longer or taller: use `min-height`, never fixed heights; let buttons grow; allow card titles to wrap to 3 lines.
- The language toggle is available in the header at every breakpoint and persists in localStorage (already implemented in `LanguageContext`). The toggle itself is always labeled "EN" and "ગુજરાતી" regardless of current language.
- Numbers: keep Latin digits with Indian grouping in both languages unless the product owner asks for Gujarati numerals.
- Test every page in both languages at 360px.

---

## 9. Responsiveness requirements (non-negotiable)

1. **Mobile first.** Write base styles for 360px. Add `sm`/`md`/`lg`/`xl` overrides only to enhance.
2. Works from **320px** to **2560px** with no horizontal scroll, no clipped text, no overlapping elements.
3. Tap targets ≥ 48×48px with ≥ 8px between them.
4. Body text ≥ 16px, nothing below 14px.
5. Images and SVGs: `max-width: 100%; height: auto`, explicit width/height or `aspect-ratio` to prevent layout shift.
6. Use CSS Grid/Flex with `minmax`, `clamp()` and `gap`. No fixed pixel widths on containers, except max-widths.
7. Tables (if any): wrap in an `overflow-x-auto` container, or reformat as stacked key/value rows below `md`.
8. Sticky elements must not cover content: add matching `scroll-padding-top` (header height) and bottom padding equal to the sticky bar height.
9. Landscape phones (height < 500px): disable sticky bottom bars' extra padding, do not force `min-h-dvh` on the hero.
10. Works with browser zoom to 200% and with the system large-text setting.
11. Performance on low-end Android: no heavy blur filters, no large images above the fold (hero uses SVG/CSS only), LCP target < 2.5s on 4G, CLS < 0.1.

---

## 10. Accessibility requirements

- WCAG 2.2 AA minimum.
- Semantic landmarks: one `<header>`, `<nav>`, `<main id="main">`, `<footer>`. First focusable element is a "Skip to content" link.
- Every page has one `<h1>`; heading levels never skip.
- Visible focus ring on every interactive element (haldi ring with indigo inner outline for contrast on light and dark surfaces).
- Form controls have programmatic labels; errors are linked with `aria-describedby` and announced.
- Status is conveyed by icon + text + color.
- Live regions (`aria-live="polite"`) for result counts, saved toasts and checklist counters.
- All motion respects `prefers-reduced-motion`.
- Icons that carry meaning have text alternatives; decorative icons use `aria-hidden="true"`.

---

## 11. Implementation notes (Next.js App Router + Tailwind)

### 11.1 `globals.css` tokens
```css
:root {
  --salt: #F6F6F2;
  --paper: #FFFFFF;
  --indigo: #1B2A6B;
  --indigo-deep: #121C4A;
  --haldi: #F4B400;
  --ink: #1E2330;
  --ink-soft: #4A5163;
  --line: #D9DAD3;
  --tint: #E8EBF7;

  --ok: #17694A;   --ok-bg: #E1F1E8;   --ok-text: #0F4A33;
  --warn: #B7791F; --warn-bg: #FFF0C9; --warn-text: #6B4500;
  --no: #9B2F34;   --no-bg: #FBE4E2;   --no-text: #6E1D21;

  --radius-control: 12px;
  --radius-card: 16px;
  --shadow-raised: 0 8px 24px rgba(27, 42, 107, 0.14);
  --header-h: 64px;
}

html { scroll-padding-top: calc(var(--header-h) + 16px); background: var(--salt); color: var(--ink); }
body { font-family: var(--font-body), "Noto Sans Gujarati", system-ui, sans-serif; font-size: 1rem; line-height: 1.6; }
html[lang="gu"] body { line-height: 1.75; }
h1, h2, h3 { text-wrap: balance; }
p { text-wrap: pretty; max-width: 68ch; }
:focus-visible { outline: 3px solid var(--haldi); outline-offset: 2px; }

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; }
}
```

### 11.2 `tailwind.config.js` (extend)
```js
theme: {
  extend: {
    colors: {
      salt: 'var(--salt)', paper: 'var(--paper)', indigo: { DEFAULT: 'var(--indigo)', deep: 'var(--indigo-deep)' },
      haldi: 'var(--haldi)', ink: { DEFAULT: 'var(--ink)', soft: 'var(--ink-soft)' },
      line: 'var(--line)', tint: 'var(--tint)',
      ok: { DEFAULT: 'var(--ok)', bg: 'var(--ok-bg)', text: 'var(--ok-text)' },
      warn: { DEFAULT: 'var(--warn)', bg: 'var(--warn-bg)', text: 'var(--warn-text)' },
      no: { DEFAULT: 'var(--no)', bg: 'var(--no-bg)', text: 'var(--no-text)' },
    },
    borderRadius: { control: '12px', card: '16px' },
    boxShadow: { raised: 'var(--shadow-raised)' },
    screens: { sm: '480px', md: '768px', lg: '1024px', xl: '1280px', '2xl': '1536px' },
    fontFamily: { display: ['var(--font-display)', 'var(--font-body)', 'sans-serif'] },
  },
}
```

### 11.3 Fonts in `layout.jsx`
```js
import { Bricolage_Grotesque, Hind_Vadodara } from 'next/font/google';
const display = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-display', display: 'swap' });
const body = Hind_Vadodara({ subsets: ['latin', 'gujarati'], weight: ['400','500','600','700'], variable: '--font-body', display: 'swap' });
// <html lang={lang} className={`${display.variable} ${body.variable}`}>
```

### 11.4 Component refactor map

| File | Change |
|---|---|
| `Header.jsx` | Indigo bar, active underline, language toggle always visible, mobile sheet |
| `Footer.jsx` | Indigo-deep, Ajrakh band, honest-promise line |
| `SchemeCard.jsx` | Status edge, badges, amount in display font, save button outside link |
| `StatusBadge` / `*Badge` | Tokens + icon + label |
| `OptionCard.jsx` | Real inputs, selected state spec |
| `ProgressSteps.jsx` | Segmented bar (base), vertical rail (`lg`) |
| `FilterChips.jsx`, `SearchBar.jsx` | Scroll-snap chips, 48px field, live count |
| `DocumentChecklist.jsx` | Counter + print styles |
| `OfficialSourceBox.jsx`, `DisclaimerStrip.jsx` | Per Section 5.9, 5.10 |
| `EmptyState.jsx` | Bandhani illustration, one action |
| **New** `HeroSorter.jsx` | Home hero live sorter (client component, reads sample schemes from `schemes.json`) |
| **New** `ResultStamp.jsx` | Results summary stamp |
| **New** `StickyActionBar.jsx` | Mobile bottom bar with safe-area padding |

---

## 12. Acceptance checklist (run before marking any page done)

**Responsive**
- [ ] 320, 360, 390, 768, 1024, 1280, 1536px: no horizontal scroll, nothing clipped
- [ ] Sticky header and bottom bar never hide content or anchored headings
- [ ] Both EN and ગુજરાતી fit with no truncated Gujarati glyphs
- [ ] Landscape phone usable

**Visual**
- [ ] Only tokens from Section 2 are used; no leftover `#F5F2EB`, `#C96B3B`, Fraunces or Inter
- [ ] Haldi accent appears on at most one filled element per screen
- [ ] Status colors only appear where they mean an eligibility status
- [ ] No gradients, glass blur, or shadows other than `--shadow-raised`
- [ ] Patterns only at 8–12% opacity, never behind text

**Behavior**
- [ ] Hero sorter runs once, respects reduced motion, and has a text fallback
- [ ] Checker keeps answers on refresh; focus moves to the step heading on change
- [ ] Results hides Not eligible by default and shows a reason for each item
- [ ] Copy never says "Guaranteed" or "100% eligible"

**Quality**
- [ ] Keyboard-only walkthrough of Home → Check → Results → Detail works
- [ ] Contrast ≥ 4.5:1 for body text and ≥ 3:1 for UI borders
- [ ] `npm run build` passes with no warnings about images or fonts
- [ ] Lighthouse (mobile): Performance ≥ 90, Accessibility ≥ 95

---

## 13. One-line prompt to give your AI tool

> "Read DESIGN.md in full and restyle the YojanaSathi Next.js app to match it exactly: Ajrakh Civic palette, Bricolage Grotesque + Hind Vadodara fonts, mobile-first fully responsive layouts, the Home live-sorter hero and the Results ledger. Do not change `lib/eligibility.js`, `data/schemes.json` or routes. Work page by page and verify each against Section 12."