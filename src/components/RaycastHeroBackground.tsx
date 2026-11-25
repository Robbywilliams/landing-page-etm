'use client';

import { useEffect, useRef } from 'react';

export default function RaycastHeroBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Pure, mathematically smooth Bezier and Arc vector paths (Reference: ETM Symbol)
  // Tangent-continuous C1 contours: perfectly horizontal lines, smooth single cubic Beziers,
  // and a true mathematical circular arc on the bottom capsule to eliminate any bump or dent
  const RIBBON_TOP =
    'M 166 25 C 130 25, 95 65, 74 100 L 355 93 C 385 80, 410 50, 425 25 L 166 25 Z';

  const RIBBON_MID =
    'M 104 125 C 68 145, 45 170, 23 193 L 286 193 C 315 175, 340 150, 356 125 L 104 125 Z';

  const RIBBON_BOT =
    'M 91.5 224 L 436 224 C 418 243, 396 269, 366 289 L 91.5 289 A 32.5 32.5 0 0 1 91.5 224 Z';

  // Raycast-style interactive cursor tracking with auto-sleep when idle to preserve 60/120 FPS during zoom/scroll
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let targetSpotX = window.innerWidth / 2;
    let targetSpotY = window.innerHeight / 2;
    let currentSpotX = targetSpotX;
    let currentSpotY = targetSpotY;
    let rafId: number | null = null;
    let isRunning = false;

    const animate = () => {
      const dx = targetX - currentX;
      const dy = targetY - currentY;
      const dsx = targetSpotX - currentSpotX;
      const dsy = targetSpotY - currentSpotY;

      // Spring-damping interpolation for weighted, buttery-smooth cursor lag
      currentX += dx * 0.055;
      currentY += dy * 0.055;
      currentSpotX += dsx * 0.07;
      currentSpotY += dsy * 0.07;

      if (containerRef.current) {
        containerRef.current.style.setProperty('--mouse-x', currentX.toFixed(4));
        containerRef.current.style.setProperty('--mouse-y', currentY.toFixed(4));
        containerRef.current.style.setProperty('--spot-x', `${currentSpotX.toFixed(1)}px`);
        containerRef.current.style.setProperty('--spot-y', `${currentSpotY.toFixed(1)}px`);
      }

      // If motion has settled, sleep the RAF loop to completely free CPU/GPU during zoom and scroll
      if (
        Math.abs(dx) < 0.0005 &&
        Math.abs(dy) < 0.0005 &&
        Math.abs(dsx) < 0.5 &&
        Math.abs(dsy) < 0.5
      ) {
        isRunning = false;
        rafId = null;
        return;
      }

      rafId = requestAnimationFrame(animate);
    };

    const handlePointerMove = (e: PointerEvent) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      targetX = (e.clientX / w - 0.5) * 2;
      targetY = (e.clientY / h - 0.5) * 2;
      targetSpotX = e.clientX;
      targetSpotY = e.clientY;

      if (!isRunning) {
        isRunning = true;
        rafId = requestAnimationFrame(animate);
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    // Initial run to settle into position
    isRunning = true;
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-none overflow-hidden select-none [contain:paint]"
      aria-hidden="true"
      style={
        {
          '--mouse-x': '0',
          '--mouse-y': '0',
          '--spot-x': '50%',
          '--spot-y': '50%',
        } as React.CSSProperties
      }
    >
      {/* 1. Deep Obsidian Base (#000000 / Raycast token color.surface.base) */}
      <div className="absolute inset-0 bg-[#04020a]" />

      {/* 2. Primary Deep Volumetric Ambient Glow Pool (GPU-accelerated blur) */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] sm:w-[820px] lg:w-[1020px] h-[440px] sm:h-[560px] bg-gradient-to-b from-[#7C3AED]/28 via-[#6C3FF5]/18 to-transparent blur-[110px] rounded-full pointer-events-none transform-gpu will-change-transform"
        style={{ animation: 'ambientPulse 8s ease-in-out infinite alternate' }}
      />

      {/* 3. Secondary Cyan-Violet Luminous Shimmer */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[360px] sm:w-[540px] h-[280px] bg-[#9333EA]/20 blur-[85px] rounded-full pointer-events-none transform-gpu"
      />

      {/* 4. Interactive Cursor Spotlight (Buttery Lag Tracking under Pointer) */}
      <div
        className="absolute w-[480px] sm:w-[640px] h-[480px] sm:h-[640px] rounded-full pointer-events-none transform-gpu -translate-x-1/2 -translate-y-1/2 will-change-transform"
        style={{
          left: 'var(--spot-x, 50%)',
          top: 'var(--spot-y, 50%)',
          background:
            'radial-gradient(circle, rgba(147, 51, 234, 0.20) 0%, rgba(108, 63, 245, 0.10) 38%, transparent 68%)',
          filter: 'blur(50px)',
          mixBlendMode: 'screen',
        }}
      />

      {/* 5. 3D Perspective Tilt Stage for the ETM Ribbons */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-[620px] sm:max-w-[720px] lg:max-w-[820px] aspect-[455/305] flex items-center justify-center transform-gpu will-change-transform"
        style={{
          perspective: '1200px',
          transform:
            'translate(-50%, -50%) rotateX(calc(var(--mouse-y, 0) * -6deg)) rotateY(calc(var(--mouse-x, 0) * 7deg))',
          transformStyle: 'preserve-3d',
        }}
      >
        <svg
          viewBox="0 0 455 305"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full overflow-visible"
        >
          <defs>
            {/* Linear Gradient for Top Ribbon (Slanted Aerodynamic Wing) */}
            <linearGradient id="topRibbonGrad" x1="74" y1="25" x2="425" y2="102" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#C4B5FD" stopOpacity="0.48" />
              <stop offset="30%" stopColor="#9333EA" stopOpacity="0.38" />
              <stop offset="65%" stopColor="#6C3FF5" stopOpacity="0.30" />
              <stop offset="100%" stopColor="#3B0764" stopOpacity="0.08" />
            </linearGradient>

            {/* Linear Gradient for Middle Ribbon (Center Dynamic Slant) */}
            <linearGradient id="midRibbonGrad" x1="23" y1="125" x2="357" y2="193" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#DDD6FE" stopOpacity="0.52" />
              <stop offset="35%" stopColor="#8B5CF6" stopOpacity="0.40" />
              <stop offset="70%" stopColor="#6C3FF5" stopOpacity="0.26" />
              <stop offset="100%" stopColor="#2E1065" stopOpacity="0.06" />
            </linearGradient>

            {/* Linear Gradient for Bottom Ribbon (Rounded Capsule Left, Diagonal Cut Right) */}
            <linearGradient id="botRibbonGrad" x1="59" y1="224" x2="436" y2="289" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#C4B5FD" stopOpacity="0.50" />
              <stop offset="32%" stopColor="#7C3AED" stopOpacity="0.38" />
              <stop offset="68%" stopColor="#6C3FF5" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#1E0A45" stopOpacity="0.05" />
            </linearGradient>

            {/* Luminous Specular Rim Gradient (Razor highlight on curved & diagonal cuts) */}
            <linearGradient id="rimLightGrad" x1="0" y1="0" x2="1" y2="0.8">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
              <stop offset="25%" stopColor="#E9D5FF" stopOpacity="0.75" />
              <stop offset="60%" stopColor="#A855F7" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#6C3FF5" stopOpacity="0.10" />
            </linearGradient>

            {/* Secondary Inner Sheen Gradient */}
            <linearGradient id="sheenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.32" />
              <stop offset="40%" stopColor="#C084FC" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#4C1D95" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* LAYER 1: Floating Ribbon Shapes with Staggered Entrance + Parallax Depth */}

          {/* TOP RIBBON (Background Plane - Parallax depth 1) */}
          <g
            style={{
              transform:
                'translate3d(calc(var(--mouse-x, 0) * 8px), calc(var(--mouse-y, 0) * 6px), 0px)',
            }}
          >
            <g className="ribbon-entrance-top">
              <g style={{ animation: 'floatRibbonTop 9s ease-in-out infinite alternate' }}>
                {/* Translucent Glass Body */}
                <path
                  d={RIBBON_TOP}
                  fill="url(#topRibbonGrad)"
                  style={{ mixBlendMode: 'screen' }}
                />
                {/* Internal Light Sheen */}
                <path d={RIBBON_TOP} fill="url(#sheenGrad)" opacity="0.42" />
                {/* Dual-Stroke Hardware Rim Glow (Outer Soft + Inner Razor) */}
                <path
                  d={RIBBON_TOP}
                  stroke="url(#rimLightGrad)"
                  strokeWidth="3.2"
                  strokeLinejoin="round"
                  opacity="0.35"
                />
                <path
                  d={RIBBON_TOP}
                  stroke="url(#rimLightGrad)"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                  opacity="0.95"
                />
              </g>
            </g>
          </g>

          {/* MIDDLE RIBBON (Mid-ground Plane - Parallax depth 2) */}
          <g
            style={{
              transform:
                'translate3d(calc(var(--mouse-x, 0) * 15px), calc(var(--mouse-y, 0) * 11px), 16px)',
            }}
          >
            <g className="ribbon-entrance-mid">
              <g style={{ animation: 'floatRibbonMid 10.5s ease-in-out infinite alternate 1.2s' }}>
                {/* Translucent Glass Body */}
                <path
                  d={RIBBON_MID}
                  fill="url(#midRibbonGrad)"
                  style={{ mixBlendMode: 'screen' }}
                />
                {/* Internal Light Sheen */}
                <path d={RIBBON_MID} fill="url(#sheenGrad)" opacity="0.48" />
                {/* Dual-Stroke Hardware Rim Glow (Outer Soft + Inner Razor) */}
                <path
                  d={RIBBON_MID}
                  stroke="url(#rimLightGrad)"
                  strokeWidth="3.2"
                  strokeLinejoin="round"
                  opacity="0.40"
                />
                <path
                  d={RIBBON_MID}
                  stroke="url(#rimLightGrad)"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                  opacity="0.98"
                />
              </g>
            </g>
          </g>

          {/* BOTTOM RIBBON (Foreground Plane - Parallax depth 3, Closest to Camera) */}
          <g
            style={{
              transform:
                'translate3d(calc(var(--mouse-x, 0) * 23px), calc(var(--mouse-y, 0) * 17px), 32px)',
            }}
          >
            <g className="ribbon-entrance-bot">
              <g style={{ animation: 'floatRibbonBot 9.6s ease-in-out infinite alternate 2.4s' }}>
                {/* Translucent Glass Body */}
                <path
                  d={RIBBON_BOT}
                  fill="url(#botRibbonGrad)"
                  style={{ mixBlendMode: 'screen' }}
                />
                {/* Internal Light Sheen */}
                <path d={RIBBON_BOT} fill="url(#sheenGrad)" opacity="0.40" />
                {/* Dual-Stroke Hardware Rim Glow (Outer Soft + Inner Razor) */}
                <path
                  d={RIBBON_BOT}
                  stroke="url(#rimLightGrad)"
                  strokeWidth="3.2"
                  strokeLinejoin="round"
                  opacity="0.35"
                />
                <path
                  d={RIBBON_BOT}
                  stroke="url(#rimLightGrad)"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                  opacity="0.92"
                />
              </g>
            </g>
          </g>
        </svg>
      </div>

      {/* 6. Static Pre-rendered Film Grain Texture (Replaces slow dynamic SVG feTurbulence) */}
      <div
        className="absolute inset-0 opacity-[0.07] mix-blend-overlay pointer-events-none bg-repeat"
        style={{
          backgroundImage: 'url(/brand/noise.png)',
        }}
      />

      {/* 7. Smooth Bottom Atmospheric Vignette */}
      <div className="absolute bottom-0 left-0 right-0 h-44 bg-gradient-to-t from-[#080516] to-transparent pointer-events-none" />

      {/* Inline styles for Raycast entrance reveal, floating loops & accessibility */}
      <style jsx>{`
        @keyframes ambientPulse {
          0% {
            opacity: 0.75;
            transform: translate(-50%, -50%) scale(0.96);
          }
          100% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1.04);
          }
        }

        /* Staggered entrance animation on page load */
        @keyframes ribbonEntrance {
          0% {
            opacity: 0;
            transform: translateY(24px) scale(0.94);
          }
          100% {
            opacity: 1;
            transform: translateY(0px) scale(1);
          }
        }

        .ribbon-entrance-top {
          animation: ribbonEntrance 850ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .ribbon-entrance-mid {
          opacity: 0;
          animation: ribbonEntrance 850ms cubic-bezier(0.16, 1, 0.3, 1) 160ms forwards;
        }

        .ribbon-entrance-bot {
          opacity: 0;
          animation: ribbonEntrance 850ms cubic-bezier(0.16, 1, 0.3, 1) 320ms forwards;
        }

        /* Continuous subtle breathing float */
        @keyframes floatRibbonTop {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(2px, -6px, 0);
          }
        }
        @keyframes floatRibbonMid {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-3px, 6px, 0);
          }
        }
        @keyframes floatRibbonBot {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(3px, -5px, 0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          div,
          g {
            animation: none !important;
            transform: none !important;
            opacity: 1 !important;
          }
        }
      `}</style>
    </div>
  );
}
