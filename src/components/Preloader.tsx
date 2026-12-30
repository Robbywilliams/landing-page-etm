'use client';

import { useEffect, useLayoutEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';
import Image from 'next/image';

interface PreloaderProps {
  onComplete?: () => void;
}

const CIRCLE_COLORS = ['#9A7CFF', '#7C3AED', '#4C1D95', '#080516'];

export default function Preloader({ onComplete }: PreloaderProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const circleRefs = useRef<(HTMLDivElement | null)[]>([]);

  const setCircleRef = useCallback((el: HTMLDivElement | null, i: number) => {
    circleRefs.current[i] = el;
  }, []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(logoRef.current, { opacity: 0, visibility: 'hidden', scale: 0.4 });
      gsap.set(circleRefs.current.filter(Boolean), { scale: 0 });
    });
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const overlay = overlayRef.current;
    const logo = logoRef.current;
    if (!overlay || !logo) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReduced) {
      gsap.to(overlay, {
        opacity: 0,
        duration: 0.15,
        onComplete: () => {
          overlay.style.display = 'none';
          overlay.setAttribute('aria-hidden', 'true');
          document.body.style.overflow = '';
          onComplete?.();
        },
      });
      return;
    }

    const circles = circleRefs.current.filter(Boolean) as HTMLDivElement[];

    const tl = gsap.timeline({
      onComplete: () => {
        if (overlay) {
          overlay.style.display = 'none';
          overlay.setAttribute('aria-hidden', 'true');
          overlay.style.pointerEvents = 'none';
        }
        document.body.style.overflow = '';
        onComplete?.();
      },
    });

    // ── PHASE 1: Snappy concentric circle wipe (0.0s - 0.48s) ──
    tl.to(circles, {
      scale: 1,
      duration: 0.36,
      stagger: 0.06,
      ease: 'power3.inOut',
    });

    // ── PHASE 2: Logo lockup appears (0.34s - 0.68s) ──
    tl.set(logo, { visibility: 'visible' }, 0.34);
    tl.to(
      logo,
      {
        scale: 1,
        opacity: 1,
        duration: 0.34,
        ease: 'back.out(1.4)',
      },
      0.34
    );

    // ── PHASE 3: Brief brand settle (0.68s - 0.94s) ──
    tl.to({}, { duration: 0.26 }, 0.68);

    // ── PHASE 4: Fast crisp exit fade (0.94s - 1.24s) ──
    tl.to(
      logo,
      {
        scale: 0.9,
        opacity: 0,
        duration: 0.26,
        ease: 'power2.inOut',
      },
      0.94
    );

    tl.to(
      overlay,
      {
        opacity: 0,
        duration: 0.28,
        ease: 'power2.inOut',
      },
      0.96
    );

    return () => {
      tl.kill();
      document.body.style.overflow = '';
    };
  }, [onComplete]);

  return (
    <div
      ref={overlayRef}
      className="preloader-overlay"
      aria-live="polite"
      aria-label="Memuat ETM Indonesia"
    >
      <div className="preloader-circles">
        {CIRCLE_COLORS.map((color, i) => (
          <div
            key={i}
            ref={(el) => setCircleRef(el, i)}
            className="preloader-circle"
            style={{ backgroundColor: color, zIndex: i + 1 }}
          />
        ))}
      </div>

      <div className="preloader-stage" style={{ zIndex: 10 }}>
        <div
          ref={logoRef}
          className="preloader-logo"
          style={{ opacity: 0, visibility: 'hidden' }}
        >
          <Image
            src="/brand/etm-logo-white.png"
            alt="ETM Indonesia"
            width={200}
            height={48}
            priority
            className="h-10 sm:h-12 md:h-14 w-auto object-contain"
            style={{ filter: 'drop-shadow(0 4px 24px rgba(108,63,245,0.5))' }}
            unoptimized
          />
        </div>
      </div>
    </div>
  );
}
