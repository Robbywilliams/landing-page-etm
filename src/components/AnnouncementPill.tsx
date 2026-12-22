'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useLanding } from './LandingContext';

interface AnnouncementPillProps {
  href?: string;
  className?: string;
  customText?: string;
  isPaused?: boolean;
}

const PILL_COPY = {
  id: {
    text: 'ETM Indonesia · Easy to Manage ›',
    label: 'ETM Indonesia: Easy to Manage',
  },
  en: {
    text: 'ETM Indonesia · Easy to Manage ›',
    label: 'ETM Indonesia: Easy to Manage',
  },
} as const;

/**
 * AnnouncementPill - Attio-inspired interactive capsule badge.
 * Uses ResizeObserver to measure exact border-box pixel dimensions so the single
 * soft cyan-blue SVG <rect> beam travels 360deg along the rounded capsule border
 * at constant linear velocity without corner distortion.
 */
export function AnnouncementPill({
  href = '#demo-showcase',
  className = '',
  customText,
  isPaused = false,
}: AnnouncementPillProps) {
  const { lang } = useLanding();
  const copy = PILL_COPY[lang];
  const displayText = customText || copy.text;

  const containerRef = useRef<HTMLAnchorElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      setSize((prev) =>
        prev.width === rect.width && prev.height === rect.height
          ? prev
          : { width: rect.width, height: rect.height }
      );
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const strokeWidth = 1.1;
  const w = Math.max(0, size.width - strokeWidth);
  const h = Math.max(0, size.height - strokeWidth);
  const radius = h / 2;

  return (
    <a
      ref={containerRef}
      href={href}
      aria-label={customText ? customText.replace(/\s*›$/, '') : copy.label}
      className={`group relative inline-flex items-center gap-x-2 rounded-full border border-[#E5E7EB] bg-white px-3.5 py-1 font-inter text-[12px] sm:text-[12.5px] leading-[16px] tracking-[-0.01em] font-medium text-[#111111] select-none transition-colors duration-150 active:scale-[0.98] hover:bg-[#F9FAFB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] shadow-[0_1px_2px_rgba(0,0,0,0.03)] cursor-pointer ${className}`}
    >
      <span className="relative z-10 text-balance">{displayText}</span>

      {size.width > 0 && size.height > 0 && (
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute -inset-[1px] h-[calc(100%+2px)] w-[calc(100%+2px)] overflow-visible"
          viewBox={`0 0 ${size.width} ${size.height}`}
        >
          <defs>
            <linearGradient id="attio-beam" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#93C5FD" stopOpacity="0" />
              <stop offset="35%" stopColor="#60A5FA" stopOpacity="0.45" />
              <stop offset="70%" stopColor="#38BDF8" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#67E8F9" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect
            x={strokeWidth / 2}
            y={strokeWidth / 2}
            width={w}
            height={h}
            rx={radius}
            ry={radius}
            fill="none"
            stroke="url(#attio-beam)"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray="6 94"
            className={isPaused ? undefined : 'animate-attio-beam'}
            style={isPaused ? { animation: 'none' } : undefined}
          />
        </svg>
      )}
    </a>
  );
}

export default AnnouncementPill;
