'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const PATH = 'M 0 138 Q 720 20 1440 138';
const STEPS = 4;
const COLORS = { success: '#FB923C', error: '#F87171', warn: '#FBBF24' } as const;

/** Height of the arc at horizontal position t (0 to 1), as a share of the 160-unit viewBox. */
const arcY = (t: number) => (138 * (1 - t) ** 2 + 40 * t * (1 - t) + 138 * t ** 2) / 160;

/**
 * Light that travels along the entry steps while the page scrolls and stops at the step that refuses the member.
 * Full bleed: the parent has to span the viewport. `gridRef` is the four-column step list below it.
 */
export default function CoadV2EntryArc({
  reached,
  failedAt,
  tone,
  gridRef,
}: {
  reached: number;
  failedAt?: number;
  tone: keyof typeof COLORS;
  gridRef: React.RefObject<HTMLElement>;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<SVGPathElement>(null);
  const bloomRef = useRef<SVGPathElement>(null);
  const raysRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const motion = useRef({ scroll: 1, stop: 1 });
  const color = COLORS[tone];

  const render = useRef(() => {});
  render.current = () => {
    const at = Math.max(0, Math.min(1, motion.current.scroll * motion.current.stop));
    [trailRef.current, bloomRef.current].forEach((p) => p?.setAttribute('stroke-dasharray', `${at * 100} 200`));
    if (raysRef.current) {
      raysRef.current.style.transform = `translate(${(at - 0.5) * 100}%, ${(arcY(at) - 1) * 100}%)`;
      raysRef.current.style.opacity = String(Math.min(1, (1 - at) * 6));
    }
    if (headRef.current) {
      headRef.current.style.left = `${at * 100}%`;
      headRef.current.style.top = `${arcY(at) * 100}%`;
      headRef.current.style.opacity = at > 0.985 ? '0' : '1';
    }
    nodeRefs.current.forEach((node) => {
      if (node) node.dataset.lit = String(Number(node.dataset.at) <= at + 0.004);
    });
  };

  // Horizontal centre of a step column, measured against the full-bleed arc.
  const stepAt = useRef((step: number) => (step - 0.5) / STEPS);
  stepAt.current = (step: number) => {
    const root = rootRef.current?.getBoundingClientRect();
    const grid = gridRef.current?.getBoundingClientRect();
    if (!root?.width || !grid) return (step - 0.5) / STEPS;
    return (grid.left - root.left + ((step - 0.5) / STEPS) * grid.width) / root.width;
  };

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const place = () => {
      nodeRefs.current.forEach((node, i) => {
        if (!node) return;
        const t = stepAt.current(i + 1);
        node.dataset.at = String(t);
        node.style.left = `${t * 100}%`;
        node.style.top = `${arcY(t) * 100}%`;
      });
      render.current();
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(root);

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      motion.current.scroll = 0;
      gsap.to(motion.current, {
        scroll: 1,
        ease: 'none',
        onUpdate: () => render.current(),
        scrollTrigger: { trigger: root, start: 'top 92%', end: 'top 38%', scrub: 0.6 },
      });
      render.current();
      return () => {
        motion.current.scroll = 1;
        render.current();
      };
    });
    return () => {
      ro.disconnect();
      mm.revert();
    };
  }, []);

  useEffect(() => {
    const stop = failedAt ? stepAt.current(failedAt) : reached >= STEPS ? 1 : stepAt.current(reached);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      motion.current.stop = stop;
      render.current();
      return;
    }
    // Start over from the terminal, so each condition reads as a new member walking in.
    const tween = gsap.fromTo(
      motion.current,
      { stop: 0 },
      { stop, duration: 1.1, ease: 'power2.inOut', onUpdate: () => render.current() }
    );
    return () => {
      tween.kill();
    };
  }, [reached, failedAt, tone]);

  return (
    <div ref={rootRef} aria-hidden="true" className="pointer-events-none relative h-[96px] w-full select-none overflow-x-clip sm:h-[136px]">
      <svg width="0" height="0" className="absolute">
        <defs>
          <clipPath id="coad-v2-arc-above" clipPathUnits="objectBoundingBox">
            <path d="M 0 -1 L 1 -1 L 1 0.8625 Q 0.5 0.125 0 0.8625 Z" />
          </clipPath>
        </defs>
      </svg>
      <div className="absolute inset-0" style={{ clipPath: 'url(#coad-v2-arc-above)' }}>
        <div ref={raysRef} className="absolute inset-0">
          <div
            className="absolute inset-0 transition-[background] duration-500"
            style={{ background: `radial-gradient(24% 92% at 50% 100%, ${color}59 0%, transparent 100%)` }}
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: 'repeating-linear-gradient(-45deg, rgba(255,255,255,0.2) 0 3px, transparent 3px 7px)',
              WebkitMaskImage: 'radial-gradient(18% 88% at 50% 100%, #000 0%, transparent 100%)',
              maskImage: 'radial-gradient(18% 88% at 50% 100%, #000 0%, transparent 100%)',
            }}
          />
        </div>
      </div>
      <svg viewBox="0 0 1440 160" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible" fill="none">
        <path d={PATH} stroke="#3F3F46" strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
        <path ref={bloomRef} d={PATH} pathLength={100} stroke={color} strokeWidth={14} strokeOpacity={0.45} vectorEffect="non-scaling-stroke" className="transition-[stroke] duration-300" style={{ filter: 'blur(12px)' }} />
        <path ref={trailRef} d={PATH} pathLength={100} stroke={color} strokeWidth={2.5} vectorEffect="non-scaling-stroke" className="transition-[stroke] duration-300" />
      </svg>
      {Array.from({ length: STEPS }, (_, i) => (
        <span
          key={i}
          ref={(el) => {
            nodeRefs.current[i] = el;
          }}
          style={{ '--node': failedAt === i + 1 ? COLORS.error : color } as React.CSSProperties}
          className="absolute hidden h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#52525B] bg-[#111111] transition-colors duration-200 data-[lit=true]:border-[var(--node)] data-[lit=true]:bg-[var(--node)] lg:block"
        />
      ))}
      <div ref={headRef} className="absolute h-0 w-0">
        <span className="absolute -left-10 -top-10 h-20 w-20 rounded-full" style={{ background: `radial-gradient(circle, ${color}B3 0%, ${color}33 35%, transparent 70%)` }} />
        <span className="absolute -left-[5px] -top-[5px] h-2.5 w-2.5 rounded-full bg-white" />
      </div>
    </div>
  );
}
