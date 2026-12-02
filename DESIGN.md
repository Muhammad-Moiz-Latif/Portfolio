---
name: Moiz Latif Portfolio
description: A dark-ink and cream editorial portfolio with a terracotta accent, where each shipped project takes over the page in its own palette inside a constant frame.
colors:
  paper: "#11110F"
  surface: "#242320"
  ink: "#EDE9E0"
  muted: "#918C83"
  accent: "#C56A4A"
  devflow-ground: "#f4f8fb"
  devflow-ink: "#08122a"
  devflow-accent: "#2f5be8"
  devflow-accent-text: "#2347c9"
  gizmo-ground: "#f7f7f5"
  gizmo-ink: "#0b0b0b"
  gizmo-accent: "#c8f03c"
  postvault-ground: "#fcf4ec"
  postvault-ink: "#2a1c14"
  postvault-accent: "#b4502c"
  postvault-accent-text: "#a3441f"
  postvault-on-accent: "#fff7ef"
  axion-ground: "#060606"
  axion-ink: "#f2f2f0"
  axion-accent: "#dc2626"
  axion-accent-text: "#ff5a52"
  movielyzer-ground: "#0b0c05"
  movielyzer-ink: "#f4f4ef"
  movielyzer-accent: "#c8f03c"
typography:
  display:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "clamp(2.8rem, 5.8vw, 6.2rem)"
    fontWeight: 400
    lineHeight: 0.88
    letterSpacing: "-0.035em"
  spread-title:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "clamp(3rem, 4.6vw, 5.25rem)"
    fontWeight: 400
    lineHeight: 0.9
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "clamp(1.25rem, 1.7vw, 1.55rem)"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    letterSpacing: "0.28em"
  data:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "12px"
    fontWeight: 400
    letterSpacing: "0.2em"
rounded:
  pill: "9999px"
  frame: "8px"
spacing:
  gutter-mobile: "16px"
  gutter-page: "24px"
  gutter-wide: "56px"
  row: "12px"
  stack: "24px"
  section: "56px"
components:
  button-primary:
    backgroundColor: "{colors.devflow-accent}"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
    height: "48px"
    padding: "0 20px 0 24px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.devflow-ink}"
    rounded: "{rounded.pill}"
    height: "48px"
    padding: "0 20px"
  rail-chip:
    textColor: "{colors.devflow-ink}"
    rounded: "{rounded.pill}"
    height: "44px"
    padding: "0 12px"
  gallery-control:
    rounded: "{rounded.pill}"
    size: "44px"
  hero-cta:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    height: "48px"
  screenshot-frame:
    rounded: "{rounded.frame}"
---

# Design System: Moiz Latif Portfolio

## Overview

**Creative North Star: "The Showroom With One Fixed Rail"**

The identity is an editorial portfolio: Instrument Serif display on a dark ink ground (`paper`, #11110F) alternating with a warm cream ground (`ink`, #EDE9E0), one terracotta accent (#C56A4A), and hairline rules at 15% ink. The home sections are quiet, typographic and large. The Work surface is the showroom: five shipped products each take a full-viewport spread in their own ground, ink, accent and one background motif, taken from what the product actually looks like. Only the frame stays constant: the serif voice, the Archivo text, the hairline rail, the pill controls, the screenshot treatment.

The system therefore has two layers. The site identity (terracotta on ink/cream) governs the hero, About, Capabilities, Experience and Contact. The project worlds govern only the spreads and the rail above them. A world never leaks into the site chrome, and the site accent never appears inside a spread.

Density is generous: big type, few elements per viewport, one primary action. The tone is calm and proof-led; no invented metrics, no decoration that is not a motif drawn from a real product.

**Key Characteristics:**
- Two grounds on the home page (near-black and warm cream), five more on Work.
- Serif display at tight leading (0.84 to 0.9) and negative tracking (-0.035em).
- Pills for every action and control; hairlines, not boxes, for structure.
- Flat surfaces; a single soft shadow only under screenshots and the mobile menu panel.
- One ease-out curve and sub-300ms UI motion; reduced motion honoured globally.

## Colors

A restrained ink-and-cream identity with one terracotta voice, plus five self-contained project palettes that each hold their own contrast.

### Primary
- **Terracotta** (#C56A4A, `accent`): hover and focus colour for nav links and icon buttons, the italic emphasis word in section headings ("building?", "simplicity."), the hero CTA fill, the drawn route on the Experience timeline. Used on a small share of any screen.

### Neutral
- **Charcoal Ink** (#11110F, `paper`): the page ground, the hero, and text on cream sections.
- **Warm Surface** (#242320, `surface`): raised panels on dark grounds.
- **Bone Cream** (#EDE9E0, `ink`): primary text on dark, and the ground for About and Contact sections (where `bg-ink` pairs with `text-paper`). The token names describe the dark-page orientation; on cream sections their roles swap.
- **Stone Muted** (#918C83, `muted`): secondary text, nav positioning line, italic second clause in the hero statement. Hairlines are ink at 15% opacity; secondary copy is ink or paper at 60 to 80%.

### Project Worlds
Each project supplies ground, ink and accent as `--w-ground`, `--w-ink`, `--w-accent`, plus `--w-on-accent` (text on an accent fill) and `--w-accent-text` (the accent when used as text or a line on the ground, chosen to hold contrast).
- **DevFlow:** cool white (#f4f8fb) with navy ink (#08122a) and blue accent (#2f5be8; text variant #2347c9). Motif: blueprint grid.
- **Gizmo:** off-white (#f7f7f5) with black ink (#0b0b0b) and lime (#c8f03c). Lime is a fill only; its text variant is black. Motif: oversized lime disc bleeding off the top right.
- **PostVault:** warm peach-cream (#fcf4ec) with brown ink (#2a1c14) and rust (#b4502c; text variant #a3441f; on-accent #fff7ef). Motif: soft paper glow.
- **Axion:** near-black (#060606) with off-white ink (#f2f2f0) and signal red (#dc2626; text variant #ff5a52). Motif: fine scan grid.
- **Movielyzer:** near-black green (#0b0c05) with off-white ink (#f4f4ef) and lime (#c8f03c). Motif: static waveform along the base.

### Named Rules
**The Own-World Rule.** A spread uses only its project's world variables. Never mix one project's accent into another's spread, and never use the site terracotta inside a spread.

**The Text Variant Rule.** Where an accent is used as text or a thin line on its ground, use that world's `accent-text` value, not the fill accent. Lime on off-white fails as text, so Gizmo's text accent is black.

**The One Voice Rule.** On the home page, terracotta is the only chromatic colour and stays rare.

## Typography

**Display Font:** Instrument Serif (400 and italic, Georgia fallback), self-hosted
**Body Font:** Archivo (variable 100 to 900, system-ui fallback), self-hosted
**Label/Mono Font:** JetBrains Mono (400), data only
**Also loaded:** Oswald sets the hero background wordmark only. PT Sans is the root `html` face in `app/layout.tsx`, so any surface that does not opt into Archivo (currently `/work`, including its spreads) renders body text in PT Sans. Treat that as drift, not as part of the voice; Archivo is the intended text face.

**Character:** A literary serif at poster scale over a neutral grotesque. The serif carries all emphasis and personality (italics for the turn in a phrase); Archivo stays plain and functional.

### Hierarchy
- **Display** (400, `clamp(2.8rem, 5.8vw, 6.2rem)`, 0.88, -0.035em): section statements on About and Contact (Contact reaches 0.84 leading).
- **Spread Title** (400, `clamp(3rem, 4.6vw, 5.25rem)`, 0.9, -0.035em): the project name on each spread, followed by a period in the world's accent-text colour.
- **Title** (400, `clamp(1.25rem, 1.7vw, 1.55rem)`, 1.2, -0.01em): project one-line outcome, hero statement, quote, at about 80% ink.
- **Body** (Archivo 400, 15px, 1.5 to 1.6): fact rows and paragraphs, capped near 46 to 56ch in spreads.
- **Label** (Archivo 500, 12px, uppercase, 0.2 to 0.28em tracking): navigation and button text only; never above a heading as a kicker.
- **Data** (JetBrains Mono 400, 12px, uppercase, 0.2em): attributions, menu index numbers, and stack or data readouts only.

### Named Rules
**The Mono-For-Data Rule.** JetBrains Mono appears only on stack, numbers and attributions. It is not a general label face.

**The 12px Floor Rule.** No text is set below 12px. Spread stack list and secondary notes use 13px.

## Layout

Page container is `max-w-[1440px]` on the home sections with 24px mobile and 56px (`lg`) side gutters; the Work spreads open to `max-w-[1760px]`. Home sections are full-height (`min-h-dvh`) with a bottom-weighted or centred statement.

A spread is `min-h-[calc(100svh-4rem)]` and a two-column grid at `lg`: copy column `minmax(400px, 0.4fr)`, screenshot column `1fr`. On mobile the screenshot comes first, the copy second, with 16 to 32px gutters. Wide screenshots (aspect 1.7 or more) bleed off the right edge with the right border and radius removed; squarer ones sit whole with a full frame. Screenshot width is capped by `calc(76svh * aspect)` so it never exceeds the viewport height.

The sticky Work rail is 64px tall: category and year on the left (desktop), project chips centred, `01 / 05` counter on the right. Spread copy follows a fixed order: title, outcome, three fact rows between hairlines, stack list, actions, deployment note. Spacing rhythm is 12px rows, 20 to 32px stacks, 40 to 56px section padding.

## Elevation & Depth

Flat by default; depth comes from ground colour changes and 15%-ink hairlines. Two shadows exist, both as ambient lift rather than structure.

### Shadow Vocabulary
- **Screenshot lift** (`box-shadow: 0 28px 60px -24px rgb(0 0 0 / 0.4)`): under the screenshot frame in a spread.
- **Menu panel** (`box-shadow: 0 30px 80px -20px rgba(0,0,0,0.5)`): the mobile menu dialog, over a blurred ink backdrop.

### Named Rules
**The Flat-At-Rest Rule.** Buttons, chips and cards carry no shadow. Hard offset shadows are not part of this system.

## Shapes

Pill (9999px) for every button, chip, icon button and focus target; this is the single control shape. Screenshots are framed at 8px (`rounded-lg`) with a 15% ink border, losing the right radius when they bleed. Section structure is rectangular and hairline-ruled. The one large geometric form is the Gizmo disc, a motif, not a component.

## Components

### Buttons
- **Shape:** full pill, 48px tall (`h-12`).
- **Primary (View live):** world accent fill, world on-accent text, 14px semibold, arrow icon at the right nudging 2px up and right on hover (hover-capable devices only). Press scales to 0.97 over 150ms.
- **Secondary (Source):** transparent, 1px border at 30% ink that goes to full ink on hover, GitHub icon, same press feedback.
- **Hero CTA ("Explore work"):** outline pill with a terracotta circle at the right; on hover a terracotta fill rises from below and the circle rotates 45 degrees.

### Rail Chips
44px-high pill links with a 12px dot in the project's accent. The active chip is full opacity with a 1.25x dot and visible name; inactive chips sit at 55% opacity and hide the name on mobile. The rail takes on the active world's ground and ink with a 350ms colour transition.

### Gallery Controls
44px circular controls, 1px current-colour border at 25%, press scale 0.96, hover border at 60% and a 10% fill. Progress is a row of 3px-high bars inside 44px-high tap targets. Images crossfade over 300ms, and a lightbox opens with a 200 to 250ms fade.

### Icon Links
Round 48px (desktop) and 40px (mobile) outline icon buttons at 25% ink; hover raises 4px and shifts border and icon to terracotta. The email icon copies the address and announces "Email copied" through a polite live region.

### Navigation
Top bar on the home page: uppercase 12px Archivo with wide tracking (0.28em), a hairline underneath, name left, positioning line centred, links right (About, Work, Contact). Hover moves text to terracotta over 300ms. On mobile it collapses to a "Menu" pill opening a focus-trapped dialog with serif 2rem links and mono index numbers.

### Screenshot Frame (signature)
A screenshot reveals by a left-to-right clip wipe over 600ms as its spread enters, starting at 40% opacity so content is never hidden behind the animation.

### Motion Grammar
Ease-out cubic-bezier(0.23, 1, 0.32, 1) for UI. Press and hover feedback 150 to 200ms, panels 250 to 300ms, rail world change 350ms, screenshot wipe 600ms (a one-time entrance). Scroll reveals are fade-up 24px over 700ms, once. Hover transforms are gated behind `(hover: hover)`. Reduced motion is honoured twice: a global stylesheet clamp (0.01ms durations, no smooth scroll) and `MotionConfig reducedMotion="user"`.

## Do's and Don'ts

### Do:
- **Do** keep the type voice constant: Instrument Serif for display and emphasis, Archivo for text, mono for data only.
- **Do** give every new project a full world: ground, ink, accent, on-accent, accent-text and one motif drawn from the shipped product.
- **Do** check each world's accent-as-text contrast and use the `accent-text` variant for text and lines.
- **Do** keep controls at least 44px (rail chips, gallery controls, next links) and text at least 12px.
- **Do** use cubic-bezier(0.23, 1, 0.32, 1) with UI durations under 300ms, and gate hover motion behind `(hover: hover)`.
- **Do** keep the screenshot as the hero object and let wide ones bleed off the right edge.

### Don't:
- **Don't** put an eyebrow or kicker label above a heading; the headline stands alone.
- **Don't** reuse one spread template with different screenshots only; the ground and motif must change.
- **Don't** use the site terracotta inside a project spread, or a project accent on the home page.
- **Don't** add hard offset shadows, glyph icons, or card boxes to hold content that hairlines already organise.
- **Don't** invent metrics, testimonials or numbers to fill a spread.
- **Don't** let a motion run without a reduced-motion path.
