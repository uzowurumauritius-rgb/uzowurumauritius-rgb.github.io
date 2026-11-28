---
name: Chibuzor Moses Uzowuru Portfolio
description: Luminous Studio Reel — sunlit warm-paper editorial architecture framing dark interactive software stages.
colors:
  accent-cobalt: "#2e54fe"
  accent-cobalt-hover: "#2142db"
  glow-peach: "#ffbc95"
  glow-apricot: "#f99e76"
  accent-emerald: "#19a974"
  accent-amber: "#f5b942"
  bg-warm: "#faf6ef"
  bg-subtle: "#f2ece2"
  bg-elevated: "#ffffff"
  bg-stage: "#14191e"
  bg-stage-well: "#0f1419"
  bg-stage-panel: "#1b222a"
  bg-stage-raised: "#222b35"
  ink-primary: "#181614"
  ink-secondary: "#5c5753"
  ink-muted: "#6e6862"
  ink-on-dark: "#faf6ef"
  ink-on-dark-muted: "#a6b0ba"
  border-warm: "rgba(24, 22, 20, 0.11)"
  border-warm-strong: "rgba(24, 22, 20, 0.2)"
  border-dark: "rgba(250, 246, 239, 0.12)"
typography:
  display:
    fontFamily: "'Bricolage Grotesque', system-ui, -apple-system, sans-serif"
    fontSize: "clamp(2.55rem, 6.3vw, 5.65rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "'Bricolage Grotesque', system-ui, -apple-system, sans-serif"
    fontSize: "clamp(2.15rem, 5vw, 4rem)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.04em"
  title:
    fontFamily: "'Bricolage Grotesque', system-ui, -apple-system, sans-serif"
    fontSize: "clamp(1.1875rem, 2.2vw, 1.9375rem)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  body:
    fontFamily: "'Figtree', system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "normal"
  label:
    fontFamily: "'Figtree', system-ui, -apple-system, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "normal"
  mono-data:
    fontFamily: "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "normal"
    fontFeature: "tnum"
rounded:
  xs: "6px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "28px"
  pill: "9999px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "32px"
  xl: "48px"
  2xl: "80px"
  3xl: "112px"
components:
  button-primary:
    backgroundColor: "{colors.accent-cobalt}"
    textColor: "{colors.bg-elevated}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "10px 20px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.accent-cobalt-hover}"
  button-dark:
    backgroundColor: "{colors.ink-primary}"
    textColor: "{colors.bg-warm}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "10px 24px"
    height: "44px"
  button-dark-hover:
    backgroundColor: "{colors.accent-cobalt}"
    textColor: "{colors.bg-elevated}"
  button-secondary:
    backgroundColor: "{colors.bg-elevated}"
    textColor: "{colors.ink-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "10px 24px"
    height: "44px"
  hero-keyword-pill:
    backgroundColor: "{colors.accent-cobalt}"
    textColor: "{colors.bg-elevated}"
    typography: "{typography.display}"
    rounded: "{rounded.pill}"
    padding: "4px 28px 10px"
  copy-email-pill:
    backgroundColor: "{colors.bg-warm}"
    textColor: "{colors.ink-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "8px 16px"
    height: "44px"
  preview-window-dark:
    backgroundColor: "{colors.bg-stage}"
    textColor: "{colors.ink-on-dark}"
    rounded: "{rounded.lg}"
    padding: "28px"
  preview-window-ivory:
    backgroundColor: "{colors.bg-elevated}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.lg}"
    padding: "28px"
  stage-tab:
    backgroundColor: "{colors.bg-stage-panel}"
    textColor: "{colors.ink-on-dark-muted}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "8px 14px"
    height: "38px"
  stage-tab-active:
    backgroundColor: "{colors.accent-cobalt}"
    textColor: "{colors.bg-elevated}"
  stage-slider:
    backgroundColor: "{colors.bg-warm}"
    rounded: "{rounded.pill}"
    height: "6px"
---

# Design System: Chibuzor Moses Uzowuru Portfolio

## Overview

**Creative North Star: "Luminous Studio Reel"**

This design system stages engineering craft the way a sunlit design studio screens a flagship reel: warm, backlit paper frames the editorial argument, while recessed dark-slate viewports hold live, playable software instrumentation. Every decision favors tactile proof over decoration — founders and product teams arrive in an unmistakable warm atmosphere, touch live financial math and frame-synced SVG playback within seconds, and reach direct contact without friction.

The visual balance pairs generous editorial breathing room with high-precision technical containment. Narrative sections sit flat on Warm Backlit Paper separated only by crisp hairline rules and bold optical display type, whereas interactive sandboxes and product captures rise off the canvas in deep charcoal-slate or pure warm-ivory windows. Electric Cobalt cuts across the warm field as a disciplined signal reserved exclusively for live controls, focus, and active states.

We explicitly reject generic dark-mode developer grids, neon-purple AI cliché gradients, uppercase eyebrow kickers, decorative badge clouds, and static screenshot galleries that hide how the software actually works.

**Key Characteristics:**
- Warm backlit studio paper bathed in a fixed apricot-and-peach perimeter vignette and soft hero/footer radial glows.
- Dual-temperature architecture: flat editorial prose on warm paper contrasting sharply against recessed dark-slate interactive software stages.
- Monumental, tightly tracked `Bricolage Grotesque` headlines paired with calm `Figtree` prose and strictly tabular `JetBrains Mono` data readouts.
- Electric Cobalt held in reserve so every interactive handle, progress bar, focus ring, and active tab reads immediately.
- Concentric rounded stage containers paired with full-pill interactive controls and `expo-out` kinetic choreography that honors `prefers-reduced-motion`.

## Colors

The palette pairs a sunlit warm-paper editorial field and apricot perimeter glow with a disciplined Electric Cobalt interaction accent and cool dark-slate product viewports.

### Primary
- **Electric Cobalt** (`accent-cobalt`): Primary action fill for key CTAs, the interactive hero keyword pill, the fixed 3px top scroll progress bar, active discipline tabs, active coupon reinvestment switches, selected preview window focus rings, the single accented `o` in the split-letter `W o r k` interlude, link underlines, and keyboard `:focus-visible` outlines.
- **Deep Cobalt** (`accent-cobalt-hover`): Pressed and hover state for primary cobalt buttons, the hero kinetic pill, and inline cobalt proof links.

### Secondary
- **Sunlit Peach** (`glow-peach`): Ambient radial light blooms in the hero and footer, inner perimeter vignette haze, text `::selection` highlight, dark-stage net-yield readouts, compounded trajectory curve and area fill, and dark-stage formula accents.
- **Luminous Apricot** (`glow-apricot`): Outer fixed perimeter vignette (`studio-vignette`) and warm radial corner illumination anchoring the top and bottom of the reel.

### Tertiary
- **CBK Tax-Free Emerald** (`accent-emerald`): Semantic status tint for tax-exempt infrastructure bond tags (`IFB · Tax-Free`, paired with `#6ee7b7` readable mint text on dark stage) and clipboard-copied confirmation checkmarks.
- **Stage Caption Amber** (`accent-amber`): Active karaoke voiceover word highlight pill inside Remotion Stage (paired with Dark Stage Slate ink), `FXD · 10% WHT` withholding-tax badge tint (paired with `#fde68a` text), and the Code discipline SVG stroke.

### Neutral
- **Warm Backlit Paper** (`bg-warm`): Primary page canvas, scrollbar track, slider thumb fill, and button ink on dark charcoal fills.
- **Pressed Linen** (`bg-subtle`): Tinted warm neutral surface for technology credit pills and mobile navigation row hover states.
- **Warm Ivory Card** (`bg-elevated`): Crisp white elevated surface for the Remotion Stage hero preview window, proof-sheet media frames, the 9:16 launch clip card, secondary outline pills, and the mobile navigation drawer.
- **Dark Stage Slate** (`bg-stage`): Primary viewport surface for the Yajayo hero preview card, the interactive KES bond simulator, the Remotion Stage scrubber container, and translucent video playback controls.
- **Deep Stage Well** (`bg-stage-well`): Recessed inner canvas well inside dark stages holding the Remotion SVG spotlight stage and embedded product video/screenshot frames.
- **Stage Inner Panel** (`bg-stage-panel`): Raised nested containers inside dark stages — bond offer selector tiles, KPI metric cards, trajectory chart container, karaoke caption bar, reset button, and inactive discipline tabs.
- **Stage Raised Control** (`bg-stage-raised`): Hover surface for unselected dark-stage discipline tabs.
- **Crisp Charcoal Ink** (`ink-primary`): Primary display headlines, navigation wordmark, dark pill buttons, and high-contrast body anchors.
- **Muted Stone** (`ink-secondary`): Lead paragraphs, body descriptions, desktop navigation links, metadata lines, and media captions.
- **Warm Pewter** (`ink-muted`): Quiet tertiary metadata lines such as technology stack lists under discipline descriptions.
- **Paper on Dark** (`ink-on-dark`): Primary readable ink inside dark stage containers, matching the warm paper hue so dark panels remain harmonized with the page.
- **Stage Cool Slate** (`ink-on-dark-muted`): Secondary labels, slider bounds, helper notes, and unspoken karaoke captions inside dark stage viewports (maintaining WCAG AA contrast).
- **Hairline Warm Border** (`border-warm`): 1px structural dividers across discipline rows, editorial dossiers, scrolled navbar edge, elevated ivory cards, and subtle outline controls.
- **Defined Warm Border** (`border-warm-strong`): Reinforced hover border on the email copy pill and default outline on secondary pill actions.
- **Stage Hairline Border** (`border-dark`): 1px structural lines dividing controls, panels, and footers inside Dark Stage Slate viewports.

### Named Rules
**The Cobalt Reservation Rule.** Electric Cobalt is reserved strictly for active interactive controls, live selection states, keyboard focus rings, the hero kinetic pill, the 3px scroll progress bar, and the single accent glyph (`o`) in the `W o r k` interlude — never as a large section background or decorative flourish. Its rarity is what makes every interactive handle unmistakable.

**The Dual-Temperature Stage Rule.** Editorial narrative lives on Warm Backlit Paper framed by Sunlit Peach and Luminous Apricot perimeter warmth; live software sandboxes and product viewports live inside Dark Stage Slate wells. Never invert editorial prose onto a full-page dark mode, and never flatten live interactive instrumentation onto bare unframed paper.

## Typography

**Display Font:** `Bricolage Grotesque` (with `system-ui, -apple-system, sans-serif` fallback; variable optical size `12..96`, weights `500–800`)
**Body Font:** `Figtree` (with `system-ui, -apple-system, sans-serif` fallback; weights `400–700`)
**Label/Mono Font:** `JetBrains Mono` (with `ui-monospace, SFMono-Regular, monospace` fallback; weights `400–600`)

**Character:** Expressive, sculptural neo-grotesque display headings (`Bricolage Grotesque`) carry architectural confidence with tight negative tracking, balanced by clean humanist body copy (`Figtree`) that keeps engineering dossiers effortless to scan and `JetBrains Mono` locked strictly to real technical and financial figures.

### Hierarchy
- **Display** (`800` weight, `clamp(2.55rem, 6.3vw, 5.65rem)`, line-height `0.95`, tracking `-0.04em`): Hero `h1` headline; scales up to `clamp(5.2rem, 20vw, 15.5rem)` (`0.86` line-height, `-0.055em` tracking) for the monumental `W o r k` split-letter interlude and `clamp(2.45rem, 6vw, 4.9rem)` (`0.98` line-height) for the closing footer invitation.
- **Headline** (`700–800` weight, `clamp(2.15rem, 5vw, 4rem)`, line-height `0.98–1.06`, tracking `-0.04em`): Major section and case-study `h2` headers (`Yajayo`, `Remotion Stage`, `Disciplines`, `About`), always using `text-wrap: balance`.
- **Title** (`700` weight, `clamp(1.1875rem, 2.2vw, 1.9375rem)`, line-height `1.2`, tracking `-0.025em`): Preview window titles (`28px–31px`), dark-stage KPI outputs (`28px` with `tabular-nums`), discipline row `h3` headings (`24px–29px`), and editorial dossier/principle headings (`19px–21px`).
- **Body** (`400` weight, `16px` base; `17px–20px` for hero/about/footer leads, `15px–17px` for dossiers and discipline descriptions, line-height `1.55–1.6`): Editorial prose constrained to comfortable reading measures (`56ch–62ch`).
- **Label** (`500–600` weight, `12px–15px`, line-height `1.35`, normal case): Buttons, navigation links, stage tabs, metadata separators, captions, and slider labels. Never forced to uppercase tracked kickers.
- **Mono Data** (`500–600` weight, `11px–13px` in UI and `14px–17px` inside stage SVGs, line-height `1.4`, `font-variant-numeric: tabular-nums`): KES amounts, bond codes, ISINs, gross/net yields, SMPTE timecodes, frame counters, formulas, skill slugs, and code filenames.

### Named Rules
**The Data-Only Monospace Rule.** JetBrains Mono with tabular numerals (`font-variant-numeric: tabular-nums`) is used exclusively for real quantitative readouts, currency values (`KES`), CBK bond codes and ISINs, frame counters, SMPTE timecodes, formulas, skill slugs, and filenames — never for body prose, headings, or decorative badges.

**The Zero-Kicker Rule.** Sections, case studies, and cards open directly with their `Bricolage Grotesque` heading — never with uppercase tracked eyebrow labels, micro-kickers, or pill category tags stacked above headlines. Hierarchy is carried by scale contrast, optical weight, and generous whitespace.

## Layout

The page runs as a single continuous-scroll editorial reel centered within generous horizontal containers: `1340px` for the floating header, `1280px` for the hero bottom rail, `1260px` for case-study showcases and the `W o r k` interlude, and `1220px` for editorial narrative bands (`Hero` content, `Disciplines`, `About`, `Footer`). Horizontal padding scales smoothly across breakpoints: `20px` on small mobile (`< 640px`), `32px` at `sm` (`640px+`), and `48px` at `lg` (`1024px+`).

- **First Viewport (`100svh`):** Vertically centered hero stack (headline + interactive pill + lead + two-column preview grid capped at `950px`) bookended by the floating header at top and a single-row status/navigation rail at the bottom.
- **Editorial Cadence:** Major narrative bands breathe with `80px–128px` vertical padding (`pt-20` to `md:pt-32`), separated by hairline warm dividers rather than alternating background stripes.
- **Asymmetric Functional Splits:** Discipline rows divide `1.2fr / 0.8fr` at `lg` (`1024px+`); the Yajayo KES simulator divides `0.95fr / 1.05fr` (controls left, live trajectory right); Remotion Stage pairs its wide interactive single-pane scrubber with the uncropped `9:16` launch clip at `1.35fr / 0.65fr`; case-study dossiers run in three balanced columns (`Challenge`, `Architecture`, `Role`) at `md` (`768px+`); engineering principles sit in a `2×2` grid at `md`.
- **Scroll & Motion Grammar:** Smooth wheel scrolling runs through Lenis (`1.05s` duration) synchronized to GSAP ScrollTrigger for the scrubbed split-letter `W o r k` curtain (`y: 26 -> 0`, `letterSpacing: 0.18em -> -0.055em`, `expo.out`, `scrub: 0.7`). Interactive UI transitions share `--ease-expo` (`cubic-bezier(0.16, 1, 0.3, 1)` at `200ms–260ms`). Under `prefers-reduced-motion: reduce`, Lenis, ScrollTrigger, RAF stage autoplay, and CSS transitions collapse immediately (`0.01ms` / native scroll).

## Elevation & Depth

This system uses a **hybrid flat-editorial and lifted-window** model. Editorial copy, discipline lists, principles, and dossiers lie completely flat on Warm Backlit Paper so reading feels calm and architectural. Only self-contained windows — hero preview cards, interactive software stages, proof-sheet media frames, and the mobile menu drawer — lift off the canvas via diffuse, low-contrast studio shadows tinted with warm charcoal ink. Around the entire viewport, a fixed pointer-transparent `.studio-vignette` casts an inset apricot-and-peach halo that gives the page its backlit warmth without competing with content contrast.

### Shadow Vocabulary
- **Studio Elevation** (`box-shadow: 0 24px 60px rgba(24, 22, 20, 0.09), 0 4px 16px rgba(24, 22, 20, 0.04)`): Resting elevation for hero preview windows, interactive showcase stages, proof-sheet media cards, and the mobile navigation drawer.
- **Studio Hover Lift** (`box-shadow: 0 32px 72px rgba(24, 22, 20, 0.14), 0 8px 20px rgba(24, 22, 20, 0.06)`): Triggered alongside a `-4px` vertical translation when hovering clickable hero preview windows.
- **Cobalt Pill Glow** (`box-shadow: 0 12px 28px rgba(46, 84, 254, 0.28)`): Colored ambient lift reserved exclusively for the hero kinetic keyword pill and the footer's primary "Start a conversation" CTA.
- **Media Frame Lift** (`box-shadow: 0 18px 40px rgba(24, 22, 20, 0.16)`): Grounding shadow beneath the embedded `9:16` Remotion Stage launch video frame inside its white card.
- **Perimeter Studio Vignette** (`box-shadow: inset 0 0 96px rgba(249, 158, 118, 0.24), inset 0 0 28px rgba(255, 188, 149, 0.16)`): Fixed full-viewport atmospheric frame (`z-index: 40`, `pointer-events: none`).

### Named Rules
**The Single-Focal Studio Shadow Rule.** Editorial text bands and discipline rows stay flat on the warm paper plane, separated only by 1px hairline borders; multi-layered studio shadows (`--shadow-studio`) are reserved for elevated interactive windows, proof-sheet media frames, and floating drawers, deepening smoothly on hover (`--shadow-studio-hover`).

## Shapes

Form language is disciplined and concentric: soft, architectural rounding on containers paired with unmistakable full-pill geometry on actions. Outer showcase shells use a generous `28px` radius, stepping down cleanly to `24px` on preview windows and media cards, `16px` on nested dark-stage panels and video wells, `12px` on karaoke caption bars and mobile menu rows, and `6px` on inline code/timecode chips and keyboard focus rings. All borders are hairline `1px` strokes — warm charcoal opacity on light paper, warm ivory opacity on dark stages — never thick decorative outlines or hard offset borders.

### Named Rules
**The Pill-for-Action, Nested-Radius-for-Stage Rule.** Single-line interactive controls — buttons, discipline tabs, switches, email copy pills, slider tracks, and the hero kinetic word — take a full pill silhouette (`9999px`), while multi-line selectable tiles and structural containers follow a concentric nesting ladder (`28px` outer showcase → `24px` preview window → `16px` inner panel or selectable bond tile → `12px` caption bar or drawer row).

## Components

Interactive controls feel tactile, direct, and unmistakable — generous `44px` minimum touch targets, crisp pill silhouettes, and instant state feedback without ornamental fluff.

### Buttons
- **Shape:** Full pill (`9999px`), minimum `44px` height (`52px` in the closing footer CTA group).
- **Primary Cobalt:** Electric Cobalt fill (`accent-cobalt`), crisp white `600`-weight Figtree label, `10px 20px` padding (`14px 28px` in footer with `--shadow-pill`). Used for `Visit yajayo.com`, `Play/Pause` stage playback, and `Start a conversation`.
- **Dark Charcoal:** Crisp Charcoal Ink fill (`ink-primary`), Warm Backlit Paper label (`bg-warm`), `10px 24px` padding; transitions to Electric Cobalt on hover. Used for `Jump to Yajayo` and `Inspect on GitHub`.
- **Secondary Ivory:** Warm Ivory fill (`bg-elevated`), Crisp Charcoal Ink label, `1px` `border-warm-strong` outline; border and label shift to Electric Cobalt on hover. Used for `Jump to Remotion Stage` and footer copy-email button.
- **Media Overlay Pill:** Translucent Dark Stage Slate (`rgba(20, 25, 30, 0.85–0.9)`) with `backdrop-filter: blur(4px)`, white label/icon, switching to Electric Cobalt on hover; anchored `12px` inside the bottom-right corner of embedded video players.
- **Hover / Focus:** `200ms–260ms` `--ease-expo` transitions; global `2.5px` Electric Cobalt `:focus-visible` outline offset by `3px`.

### Chips & Tabs
- **Kinetic Keyword Pill (Hero):** Inline `Bricolage Grotesque` `700`-weight word inside the hero `h1` set in Electric Cobalt with `--shadow-pill`, subtle alternating tilt (`-2deg` / `1.5deg` / `-1.5deg` / `2deg`), `1.03` hover scale, and `0.98` active press. Clicking cycles focus across `click → model → render → ship` and highlights the matching preview window.
- **Copy Email Pill (Header):** Translucent warm paper pill (`border-warm`, `min-height: 44px`, `padding: 8px 16px`) pairing the truncated email string with an inner Charcoal Ink badge (`Copy` / `Copied` + inline icon). Hover lifts background to Warm Ivory (`bg-elevated`) and sharpens border to `border-warm-strong`.
- **Stage Discipline Tab:** Full-pill `38px`-tall tabs (`13px`, `600` weight) inside Remotion Stage (`role="tab"`). Inactive uses `bg-stage-panel` with `ink-on-dark-muted` (hovering to `bg-stage-raised` + white text); active switches cleanly to Electric Cobalt fill with white ink.
- **Status & Metadata Chips:** Compact semantic badges inside Yajayo bond tiles (`11px`, `9999px` radius — Emerald 20% tint for `IFB · Tax-Free`, Amber 20% tint for `FXD · 10% WHT`), `6px`-radius `JetBrains Mono` skill-slug and timecode chips (`rgba(255,255,255,0.08)`), and Pressed Linen (`bg-subtle`) stack-credit pills in `About`.

### Cards / Containers
- **Dark Stage Preview Window:** `24px` radius, `28px` padding (`24px` mobile), `min-height: 212px`, `bg-stage` fill with `ink-on-dark` typography and `--shadow-studio`. Hover translates `-4px`, deepens shadow to `--shadow-studio-hover`, and nudges the top-right `ArrowUpRight` icon diagonally. Active hero-pill focus adds a `2px` Electric Cobalt ring; unfocused sibling dims to `0.65` opacity.
- **Warm Ivory Preview Window:** Matching `24px` geometry and interaction behavior on `bg-elevated` with `1px` `border-warm` outline and Charcoal Ink typography.
- **Interactive Stage Container:** Full-width `28px`-radius `bg-stage` frame with `--shadow-studio`, subdividing internally with `1px` `border-dark` hairlines into `16px`-radius `bg-stage-panel` tiles and `bg-stage-well` canvas wells.
- **Proof-Sheet Media Card:** `24px`-radius `bg-elevated` figure with `1px` `border-warm`, `16px–20px` padding, inner `16px`-radius `#0f1419` media frame, and calm `13px` `ink-secondary` caption beneath.

### Inputs / Fields
- **Interactive Range Slider (`.studio-slider`):** `6px`-tall pill track (`rgba(250, 246, 239, 0.16)`) paired with a `20px` circular Warm Backlit Paper thumb ringed by a `3px` Electric Cobalt border and `0 3px 10px rgba(0, 0, 0, 0.35)` drop shadow. Hover scales the thumb `1.14x` on `--ease-expo`. Paired with `JetBrains Mono` readouts above and bounds below.
- **Toggle Switch (`role="switch"`):** `56px × 32px` pill track (`accent-cobalt` when checked, `rgba(255, 255, 255, 0.2)` unchecked) housing a `24px` white sliding thumb (`translateX(24px)`).

### Navigation
- **Floating Adaptive Header:** Fixed full-width bar (`z-index: 30`), transparent at scroll top, transitioning smoothly past `48px` scroll to `88%` Warm Backlit Paper with `backdrop-filter: blur(12px)` and a `1px` `border-warm` bottom hairline. Three-zone desktop balance: `Work` / `About` links (`15px`, `500` weight) left, `Bricolage Grotesque` `800`-weight wordmark (`20px–22px`, `-0.03em`) center, Copy Email Pill right.
- **Mobile Drawer:** Below `768px`, left links collapse into a `44px × 44px` circular menu button revealing a floating `16px`-radius Warm Ivory card (`--shadow-studio`) with `44px`-tall touch rows and a full-width Charcoal Ink email copy button.

### Signature Components
- **Split-Letter `W o r k` Interlude:** Four individual `Bricolage Grotesque` `800`-weight characters (`W`, cobalt `o`, `r`, `k`) scrubbed via GSAP ScrollTrigger from wide, slightly depressed spacing into tight monumental cohesion, paired with direct pill jump controls into both flagship studies.
- **Karaoke-Synced Single-Pane Stage Scrubber:** Combines an 8-discipline tab bar, live `JetBrains Mono` formula/timecode header, parametric SVG stage diagram, word-level amber-highlighted caption bar, Play/Pause/Reset transport controls, and frame-accurate `0–240` slider.

## Do's and Don'ts

### Do:
- **Do** keep the page grounded on Warm Backlit Paper (`#faf6ef`) with the subtle apricot-and-peach studio glow, reserving Dark Stage Slate (`#14191e`) strictly for interactive product viewports and embedded software stages.
- **Do** follow **The Cobalt Reservation Rule**: limit Electric Cobalt (`#2e54fe`) to active controls, focus states, live indicators, and the single `o` accent in `W o r k`.
- **Do** open every section, case study, and card directly with its `Bricolage Grotesque` heading per **The Zero-Kicker Rule**.
- **Do** set every currency figure (`KES`), bond code, ISIN, yield percentage, frame count, timecode, formula, and code identifier in `JetBrains Mono` with `tabular-nums` per **The Data-Only Monospace Rule**.
- **Do** maintain `44px` minimum touch targets on primary navigation, buttons, and media controls, with visible `2.5px` Electric Cobalt `:focus-visible` rings and full `prefers-reduced-motion` fallbacks.
- **Do** preserve the concentric corner radius ladder (`28px` showcase → `24px` preview window → `16px` nested panel → `12px` caption bar → `9999px` action pills).

### Don't:
- **Don't** add uppercase tracked eyebrow kickers, micro-labels, or decorative category pills above headings.
- **Don't** invert the portfolio into a full-page dark theme or flood editorial sections with Electric Cobalt backgrounds.
- **Don't** use `JetBrains Mono` for paragraphs, section headings, or stylistic "developer aesthetic" flavor text.
- **Don't** apply drop shadows to flat editorial bands, discipline rows, or principle grids — let hairline `1px` warm borders and whitespace carry structure.
- **Don't** use hard offset shadows, raw glyph/emoji icons, or unverified metrics, testimonials, or filler project cards.
- **Don't** crop native aspect ratios on product captures or hide live software mechanisms behind static-only mockups when an interactive control can prove the engineering directly.
