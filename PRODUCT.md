# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences, both evaluating Moiz Latif as an engineer in a few minutes of attention:

- **Recruiters and hiring managers** — scanning for fit: stack, depth, shipped work, experience, résumé. They want proof fast and a clear way to reach out.
- **Clients (freelance / contract)** — deciding whether this person can take an idea to production. They want to see real, live products and how problems were thought through.

## Product Purpose

Personal portfolio of Moiz Latif, full-stack software engineer based in Islamabad, Pakistan. It exists to turn a visit into a conversation. **Primary action: start a conversation** (email / LinkedIn), with the résumé as a secondary path. Success is a recruiter or client reaching out after seeing the work.

## Positioning

A portfolio that is itself a culmination of the products built: each project carries its own visual identity, and the site shows that range inside one coherent frame. Stated voice: software that feels simple on the surface because the thinking underneath isn't; understanding systems before building them.

## Operating Context

Visitors arrive from a résumé link, LinkedIn, GitHub, or a direct message and will open live demos and source repos. Evaluation happens on desktop and on phones. The site is fully static with no backend; it links out to live projects (hosted on Vercel) and source on GitHub.

## Capabilities and Constraints

- Next.js 16 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS v4, Motion. Static export of all routes; no backend. Deployed on Vercel.
- Routes: `/` (hero, about, capabilities, featured work, experience, contact) and `/work` (all five projects).
- Project content lives in `app/data/projects.ts` (single source of truth). Screenshots are WebP in `app/assets`.
- Availability to state: **open to full-time roles and open to freelance / contract work.**
- Copy may be tightened, reordered and rewritten for scannability; facts stay as they are. No invented claims, metrics, testimonials or clients.
- Undecided: whether a case-study page per project is wanted beyond `/work`; the production domain (uses `NEXT_PUBLIC_SITE_URL`, else Vercel's production URL).

## Brand Commitments

- Name shown as "Moiz Latif" (nav: "M. Moiz Latif"). Roles/positioning line: "Full-Stack · Systems · Islamabad".
- The hero's large name with the portrait cutting through it is the existing signature moment; the redesign should treat it as evidence of what already works.
- Voice: plain, thoughtful, first person; understated confidence (e.g. "Keep complexity earned").

## Evidence on Hand

Real, shipped work only:

- **DevFlow** — real-time multi-tenant project management (Socket.io, Redis, BullMQ, PostgreSQL, Drizzle). Live: dev-flow-brown.vercel.app. Source on GitHub.
- **Gizmo** — full-stack commerce platform with Stripe, admin console (React/Vite, Express, Prisma). Live + source.
- **PostVault** — social publishing platform (JWT + refresh cookies, React Query). Live + source.
- **Axion** — cinematic fitness product experience (Next.js, Framer Motion). Live + source.
- **Movielyzer** — AI video-discovery product UI (React, Vite). Live + source.
- Experience: B.S. Computer Science, COMSATS University Islamabad (2022–26); university hackathons runner-up; independent product engineering (2025–26); final-year project Lessonix (AI learning platform, with Muhammad Aftab); Full Stack Development Intern at Zynvex Solutions (Jul–Aug 2026).
- Assets: portrait (`app/assets/moiz-pic.webp`), project screenshots (4–5 per project), résumé (`public/resume.pdf`; currency unconfirmed by the user).
- Absent and not to be fabricated: testimonials, client logos, metrics/traffic numbers, awards beyond "hackathon runner-up", case-study write-ups beyond what exists in `projects.ts`.

## Product Principles

1. **Show real work first.** The five live products are the proof; the interface exists to present them, not to compete with them.
2. **Make the next step obvious.** Whoever lands, a conversation is always one clear action away, and availability is stated plainly.
3. **Legible in seconds, rewarding at depth.** A recruiter gets stack, role and proof in a scan; a client can go deeper into how each system was thought through.
4. **Earned, not decorated.** Every effect or flourish must carry meaning or feedback; restraint is the voice.
5. **Honest.** Only claims backed by shipped work or confirmed facts.

## Accessibility & Inclusion

Target WCAG 2.2 AA: body and label text legible (no text below ~12px), sufficient contrast, full keyboard operation with visible focus, reduced-motion respected, usable on phones.
