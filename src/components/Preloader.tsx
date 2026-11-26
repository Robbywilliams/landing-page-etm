'use client';

import { useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';
import Image from 'next/image';

interface PreloaderProps {
  onComplete?: () => void;
}

/*
 * ════════════════════════════════════════════════════════════════
 *  ETM Preloader — Bucks Sauce-inspired GSAP concentric reveal
 * ════════════════════════════════════════════════════════════════
 *
 *  Phase 1 (0.0s–0.6s)  Concentric circles scale from center
 *  Phase 2 (0.6s–2.2s)  Logo enters + floating orbit elements
 *  Phase 3 (2.2s–3.0s)  Overlay slides up, DOM cleanup
 *
 *  GPU-only: animates transform + opacity exclusively.
 *  Reduced-motion: skips to instant close (150ms).
 */

export default function Preloader({ onComplete }: PreloaderProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const orbitRefs = useRef<(HTMLDivElement | null)[]>([]);
  const circleRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const setOrbitRef = useCallback((el: HTMLDivElement | null, i: number) => {
    orbitRefs.current[i] = el;
  }, []);

  const setCircleRef = useCallback((el: HTMLDivElement | null, i: number) => {
    circleRefs.current[i] = el;
  }, []);

  useEffect(() => {
    // Lock scroll while preloader is active
    document.body.style.overflow = 'hidden';

    const overlay = overlayRef.current;
    if (!overlay) return;

    // ── Reduced motion: skip everything ──
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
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

    // ── Master GSAP Timeline ──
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
    tlRef.current = tl;

    const circles = circleRefs.current.filter(Boolean) as HTMLDivElement[];
    const orbits = orbitRefs.current.filter(Boolean) as HTMLDivElement[];

    // ────────────────────────────────────────────
    //  PHASE 1 — Concentric Circle Reveal (0–0.6s)
    // ────────────────────────────────────────────
    // 4 circles scale from center outward with stagger
    gsap.set(circles, { scale: 0, opacity: 1 });

    tl.to(circles, {
      scale: 2.8,
      duration: 0.55,
      stagger: 0.08,
      ease: 'power2.inOut',
    });

    // ────────────────────────────────────────────
    //  PHASE 2 — Logo + Floating Orbit (0.6s–2.2s)
    // ────────────────────────────────────────────

    // Logo entrance
    gsap.set(logoRef.current, { scale: 0.7, opacity: 0 });
    tl.to(
      logoRef.current,
      {
        scale: 1,
        opacity: 1,
        duration: 0.6,
        ease: 'back.out(1.7)',
      },
      '-=0.1'
    );

    // Orbit elements fly in from outside
    orbits.forEach((el, i) => {
      const angle = (i / orbits.length) * Math.PI * 2;
      const startRadius = 400;
      const orbitRadius = 130;
      const startX = Math.cos(angle) * startRadius;
      const startY = Math.sin(angle) * startRadius;
      const endX = Math.cos(angle) * orbitRadius;
      const endY = Math.sin(angle) * orbitRadius;

      gsap.set(el, {
        x: startX,
        y: startY,
        opacity: 0,
        scale: 0.3,
        rotation: gsap.utils.random(-90, 90),
      });

      tl.to(
        el,
        {
          x: endX,
          y: endY,
          opacity: 1,
          scale: 1,
          rotation: 0,
          duration: 0.5,
          ease: 'power3.out',
        },
        '-=0.42'
      );
    });

    // Ambient float loop on orbit elements
    orbits.forEach((el, i) => {
      gsap.to(el, {
        y: `+=${gsap.utils.random(6, 14)}`,
        duration: gsap.utils.random(1.4, 2.2),
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: i * 0.12,
      });
    });

    // Hold the logo + orbits for a beat
    tl.to({}, { duration: 0.7 });

    // ────────────────────────────────────────────
    //  PHASE 3 — Exit & Reveal (2.2s–3.0s)
    // ────────────────────────────────────────────

    // Fade logo + orbits
    tl.to(
      [logoRef.current, ...orbits],
      {
        opacity: 0,
        scale: 0.85,
        duration: 0.3,
        ease: 'power2.in',
      },
    );

    // Slide entire overlay up
    tl.to(
      overlay,
      {
        yPercent: -100,
        duration: 0.65,
        ease: 'power4.inOut',
      },
      '-=0.15'
    );

    return () => {
      tl.kill();
      gsap.killTweensOf(orbits);
      document.body.style.overflow = '';
    };
  }, [onComplete]);

  /* ── Concentric circle color tokens (ETM-adapted) ── */
  const circleColors = [
    'var(--preloader-ring-1)', // #9A7CFF soft lavender
    'var(--preloader-ring-2)', // #7C3AED brand violet
    'var(--preloader-ring-3)', // #4C1D95 deep purple
    'var(--preloader-ring-4)', // #080516 obsidian (match base)
  ];

  /*
   * ── Floating orbit elements ──
   * Replace these with your own brand icons/images.
   * Currently uses ETM brand assets as small floating cards.
   */
  const orbitItems = [
    { src: '/brand/coad-card-pemasukan.png', alt: 'Pemasukan', size: 56 },
    { src: '/brand/coad-card-checkin.png', alt: 'Check-in', size: 52 },
    { src: '/brand/etm-symbol-white.png', alt: 'ETM', size: 36 },
    { src: '/brand/coad-app-icon.png', alt: 'COAD', size: 48 },
    { src: '/brand/coad-card-followup.png', alt: 'Follow Up', size: 52 },
  ];

  return (
    <div
      ref={overlayRef}
      className="preloader-overlay"
      aria-live="polite"
      aria-label="Memuat ETM Indonesia"
    >
      {/* Phase 1: Concentric Circles */}
      <div className="preloader-circles">
        {circleColors.map((bg, i) => (
          <div
            key={i}
            ref={(el) => setCircleRef(el, i)}
            className="preloader-circle"
            style={{ backgroundColor: bg, zIndex: 10 - i }}
          />
        ))}
      </div>

      {/* Phase 2: Logo + Orbits */}
      <div className="preloader-stage">
        {/* ── LOGO SLOT: Replace src with your brand logo ── */}
        <div ref={logoRef} className="preloader-logo">
          <Image
            src="/brand/etm-logo-white.png"
            alt="ETM Indonesia"
            width={200}
            height={48}
            priority
            className="h-10 sm:h-12 md:h-14 w-auto object-contain"
            style={{ filter: 'drop-shadow(0 4px 20px rgba(108, 63, 245, 0.5))' }}
            unoptimized
          />
        </div>

        {/* ── ORBIT ELEMENTS: Replace with your own icons/images ── */}
        {orbitItems.map((item, i) => (
          <div
            key={i}
            ref={(el) => setOrbitRef(el, i)}
            className="preloader-orbit-item"
          >
            <Image
              src={item.src}
              alt={item.alt}
              width={item.size}
              height={item.size}
              className="rounded-lg object-contain"
              style={{
                width: item.size,
                height: item.size,
                filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.5))',
              }}
              unoptimized
            />
          </div>
        ))}
      </div>
    </div>
  );
}
