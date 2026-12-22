# COAD V2 Page Motion Implementation Plan

> **For agentic workers:** Executing natively in this session right after user approval of the design spec.

**Goal:** Add purposeful, content-matched GSAP + ScrollTrigger entrance, scroll-reveal, and micro-interaction animations across `/coad-v2` from Hero through Footer without affecting `/` or `/coad-v1`.

**Architecture:** A single scoped client orchestrator (`src/components/coad-v2/CoadV2Motion.tsx`) wraps `/coad-v2` sections in `src/app/coad-v2/page.tsx`, registering `ScrollTrigger` once inside `gsap.matchMedia()` for `(prefers-reduced-motion: no-preference)`. Passive `data-v2-*` hooks in COAD V2 components and `Footer.tsx` target each section's choreography cleanly with zero SSR opacity traps and zero side effects on other pages.

**Tech Stack:** Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, GSAP 3 (`gsap`, `gsap/ScrollTrigger`).

**Spec:** [docs/superpowers/specs/2026-12-22-coad-v2-motion-design.md](../specs/2026-12-22-coad-v2-motion-design.md)

## Global Constraints

- Design Read: B2B SaaS product landing page (COAD V2), dial ENERGY 2 / RHYTHM 2 / MOTION 2.
- Zero new npm dependencies; use existing `gsap` and `gsap/ScrollTrigger`.
- Zero em dashes (`—`) in any new or modified copy/comments.
- Strict `prefers-reduced-motion: reduce` compliance via `gsap.matchMedia()`.
- Keep all real QA load-test figures exact (`< 41 ms`, `0`, `1.000` / `1,000`, `2 GB`).
- Preserve mobile tap targets (>= 44px on touch breakpoints), WCAG AA contrast, keyboard focus rings, and zero impact on `/` and `/coad-v1`.

## Review Focus

1. Switching language (`id` <-> `en`) mid-page or after stat count-up must update stat text cleanly without detached React text nodes.
2. Deep-linking directly to `/coad-v2#tampilan`, `/coad-v2#modul`, or `/coad-v2#face-id` must never leave sections stuck at `opacity: 0`.
3. `prefers-reduced-motion: reduce` must keep every element immediately visible with zero animation setup.
4. `Footer.tsx` wordmark animation must not override the existing `-translate-x-1/2 translate-y-[32%]` positioning.
5. Navigating away from `/coad-v2` to `/` or `/coad-v1` must cleanly revert all `ScrollTrigger` instances and inline styles.

---

### Task 1: Build `CoadV2Motion.tsx` Orchestrator

**Files:**
- Create: `src/components/coad-v2/CoadV2Motion.tsx`

- [x] Implement scoped GSAP + `ScrollTrigger` orchestrator with `gsap.matchMedia()`, safe `firstChild.nodeValue` numeric count-up helper, per-section choreography (Hero, Advantages, App Preview, Modules, Highlights, Face ID & Gate, Footer), `clearProps` cleanup, and full unmount teardown.

### Task 2: Wire `data-v2-*` Hooks and Subtle Micro-Interactions

**Files:**
- Modify: `src/app/coad-v2/page.tsx`
- Modify: `src/components/coad-v2/CoadV2Hero.tsx`
- Modify: `src/components/coad/CoadAdvantages.tsx`
- Modify: `src/components/coad-v2/CoadV2AppPreview.tsx`
- Modify: `src/components/coad-v2/CoadV2Modules.tsx`
- Modify: `src/components/coad-v2/CoadV2Highlights.tsx`
- Modify: `src/components/coad-v2/CoadV2FaceGate.tsx`
- Modify: `src/components/Footer.tsx`

- [x] Wrap `/coad-v2` page sections in `<CoadV2Motion>`.
- [x] Add passive `data-v2-*` attributes and subtle CSS hover/focus transitions across each section without altering copy, colors, or other routes.
- [x] Ensure Hero CTA buttons and AppPreview mobile tabs meet 44px touch target height on mobile (`h-[44px]` / `h-11 sm:h-9`).

### Task 3: Verification and Delivery Gate

- [x] Run `npx tsc --noEmit`, `npm run lint`, contrast checks via `contrast-check.py`, and verify live `/coad-v2`, `/`, and `/coad-v1` responses and build integrity.
