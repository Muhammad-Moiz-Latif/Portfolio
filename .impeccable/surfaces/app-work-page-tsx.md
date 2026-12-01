---
version: 1
slug: "app-work-page-tsx"
primary_target: "app/work/page.tsx"
related_targets: ["app/components/featured-work.tsx"]
---

# Surface brief: Work (home "Selected work" section and /work)

Mode: Experience. The five live products lead; the interface recedes. Audience: recruiters (scan stack, proof, role) and clients (can this person take an idea to production). Action: start a conversation; live demo and source are the working proof actions.

Proof: five real projects with refreshed screenshots (DevFlow, Gizmo, PostVault, Axion, Movielyzer). Movielyzer has one screenshot only. No invented metrics or testimonials.

Constraints: static Next.js 16, Tailwind v4, Motion (LazyMotion `m`). Project data stays in `app/data/projects.ts`. Site identity (ink #11110F / cream #EDE9E0, terracotta #C56A4A, Instrument Serif + Archivo + JetBrains Mono for data only) is the constant frame.

## Direction contract

THESIS: A portfolio of five products should look like five different products. Each project owns a full spread in its own palette and motif; only a fixed rail and the type voice stay constant. It refuses the one-template-five-screenshots arrangement.

OWN-WORLD: Frame constant: Instrument Serif display, Archivo text, hairline rail. Worlds change ground, ink, accent and one motif per project, taken from the shipped products: DevFlow cool white with navy and a blue accent and a faint line-board grid; Gizmo off-white with black and lime; PostVault warm peach-cream with rust; Axion black with signal red and a fine scan grid; Movielyzer near-black with lime and a waveform motif. No eyebrow labels above headings. Mono type only for stack and data.

STORY: In seconds a visitor sees five distinct, real, shipped products and the stack behind each; scrolling changes the whole world, proving range. They open a live demo or source, then finish at an always-present contact path with availability stated.

FIRST VIEWPORT: Section opens on the DevFlow spread. A sticky rail at top (project chips in each project's accent, active chip filled, counter 01/05) over a 1440 canvas. Left third: the project name in Instrument Serif at about 9rem, a one-line outcome, three engineering facts, stack list, View live (primary) and Source. Right two thirds: the refreshed screenshot at large scale bleeding off the right edge, crossfading through its views. The rail and spread colours swap as each next world enters.

FORM: World Spreads, dealt lead (position 7 of 7 on my ranked list), chosen by the user. seed:a39e7ed123e62b2f

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
