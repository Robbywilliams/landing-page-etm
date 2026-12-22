# COAD V2 Page Motion Design

**Date:** 2026-12-22
**Page:** `/coad-v2`
**Size:** Small change (motion layer only; layout, copy, and other routes stay unchanged)
**Design Read:** Reading this as: B2B SaaS product landing page (COAD V2) for gym owners in Indonesia, in a crisp operational-console editorial style, dial ENERGY 2 / RHYTHM 2 / MOTION 2.

## Intent and Why

The `/coad-v2` page currently presents complete product proof (menu map, QA load-test stats, V1 vs V2 comparison, real captured app preview, 7 modules, daily scenarios, Face ID & Gate flow), but every section from Hero through Footer feels static except `FolkCtaSection`. Adding purposeful, content-matched motion from Hero to Footer makes the page feel responsive and alive while keeping its operational clarity intact.

## Goals, Non-Goals, Anti-Goals

- **Goals:**
  - Add purposeful entrance, scroll-reveal, and micro-interaction animations across `/coad-v2` from `CoadV2Hero` through `Footer`.
  - Match each animation to the structure of its section (ordered menu scan, drawn hairlines, real load-test number count-up, sequential 4-step gate flow, smooth frame entrance).
  - Respect `prefers-reduced-motion: reduce` cleanly so reduced-motion users see all content immediately with zero animation.
  - Keep `/` and `/coad-v1` untouched.
- **Non-Goals:**
  - Changing page structure, copy, colors, typography, or replacing the Hero menu map with a new widget.
  - Adding new npm animation libraries (`gsap` and `gsap/ScrollTrigger` are already installed).
- **Anti-Goals:**
  - Generic stacked animations (floating, bouncing, endless pulsing loops) or uniform fade-up on every block.
  - Elements getting stuck invisible (`opacity: 0`) on deep-link anchor navigation (e.g. `/coad-v2#tampilan`) or slow mobile scrolls.

## Constraints

- Use existing `gsap` (`^3.15.1`) + `gsap/ScrollTrigger` compatible with the global `Lenis` smooth scroll in `SmoothScroll.tsx`.
- Preserve SSR visibility (no initial CSS `opacity: 0` traps), WCAG AA contrast, keyboard focus rings, tap targets (>= 44px on mobile where applicable), and bilingual (`id` / `en`) rendering.
- Keep all real QA load-test metrics exact (`< 41 ms`, `0`, `1.000` / `1,000`, `2 GB`); animate only the numeric presentation once on scroll entry.

## Approaches Considered

1. **Option A: Purposeful Scroll-Reveal and Micro-Interactions (MOTION 2, Selected)**
   - One-shot GSAP timelines and `ScrollTrigger` reveals tailored per section, plus tactile CSS hover/tab transitions.
   - *Trade-off:* Animations play once as sections enter view rather than scrubbing continuously with scroll position; lightweight and consistent across desktop and mobile.
2. **Option B: Scroll-Scrubbed Dynamic Motion and Subtle Parallax (MOTION 3)**
   - Everything in Option A plus continuous `ScrollTrigger` `scrub` parallax on Hero menu tray, App Preview frame perspective, Face ID progress bar, and Footer wordmark.
   - *Trade-off:* More expressive during scroll, but heavier on mobile/low-RAM devices and noticeably louder than `/` and `/coad-v1`.

**Decision:** User selected **Option A** for a clean, responsive, lightweight feel from Hero to Footer.

## Architecture and Section Choreography

Add one scoped client motion orchestrator `src/components/coad-v2/CoadV2Motion.tsx` wrapping `/coad-v2` page sections in `src/app/coad-v2/page.tsx`, using a single `gsap.matchMedia()` check (`(prefers-reduced-motion: no-preference)`) and a single `gsap.context()` cleanup on unmount. Attach lightweight `data-v2-anim` attributes to the target elements so `/` and `/coad-v1` are unaffected.

1. **Hero (`CoadV2Hero.tsx`):**
   - Immediate mount stagger on logo + `V2` badge, H1, subheadline, and CTA group (`y: 14 -> 0`, `power3.out`).
   - Right menu tray enters, followed by top-to-bottom stagger of the 8 menu groups; CSS hover tint on each menu row improves scannability.
2. **Advantages (`CoadAdvantages.tsx` -> `CoadV2Advantages` only):**
   - Section heading + intro reveal cleanly.
   - 4 advantage items: top hairline draws left-to-right (`scaleX: 0 -> 1`) paired with staggered content reveal.
   - 4 QA load-test stat cells: cells reveal with a one-shot numeric count-up (`< 41 ms`, `0`, `1.000`/`1,000`, `2 GB`) upon scroll entry.
   - V1 vs V2 comparison table: rows stagger sequentially (`0.045s`) to guide top-to-bottom comparison.
3. **App Preview (`CoadV2AppPreview.tsx`):**
   - Header and tab strip reveal cleanly; preview frame enters with subtle lift and scale (`y: 20 -> 0`, `scale: 0.985 -> 1`).
   - Smooth tab transition and hint text fade on domain switch.
4. **Modules (`CoadV2Modules.tsx`):**
   - 7 module rows reveal sequentially on scroll with subtle hover background tint per row.
5. **Daily Highlights (`CoadV2Highlights.tsx`):**
   - Container enters, followed by staggered reveal of the 6 situation/response rows with subtle row hover highlight.
6. **Face ID & Gate (`CoadV2FaceGate.tsx`):**
   - Section header reveals cleanly.
   - 4 entry steps (`1 -> 2 -> 3 -> 4`) reveal left-to-right sequentially with an orange top-border sweep per step to illustrate the gate validation sequence.
   - Rules list and Devices column reveal cleanly right after.
7. **CTA (`FolkCtaSection.tsx`):**
   - Retains existing interactive canvas wave and scroll-reveal behavior unchanged.
8. **Footer (`Footer.tsx`, animated only when `CoadV2Motion` is mounted on `/coad-v2`):**
   - Columns reveal softly on scroll, copyright bar fades in, and the `"Easy to Manage"` wordmark rises smoothly at the bottom.

## Left to the Builder

- Fine-tune GSAP durations (`0.45s` to `0.75s`), stagger timings (`0.04s` to `0.09s`), and `ScrollTrigger` start offsets (`top 86%`) so fast scrolling feels crisp and never laggy.
- Ensure `ScrollTrigger.refresh()` runs after mount and clean `clearProps: 'transform,opacity'` after animations finish.
- Verify TypeScript (`npx tsc --noEmit`), production build (`npm run build`), lint, and reduced-motion behavior.
