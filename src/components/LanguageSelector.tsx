'use client';

import React, { useEffect, useRef, useState } from 'react';
import type { Lang } from './LandingContext';

interface LanguageOption {
  code: Lang;
  label: string;
}

const LANGUAGES: LanguageOption[] = [
  { code: 'id', label: 'Indonesia' },
  { code: 'en', label: 'English' },
];

interface LanguageSelectorProps {
  lang: Lang;
  onSelect: (next: Lang) => void;
  variant?: 'desktop' | 'mobile';
  forceClose?: boolean;
  theme?: 'light' | 'dark';
}

export default function LanguageSelector({
  lang,
  onSelect,
  variant = 'desktop',
  forceClose = false,
  theme = 'light',
}: LanguageSelectorProps) {
  const isDark = theme === 'dark';
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const current = LANGUAGES.find((item) => item.code === lang) ?? LANGUAGES[0];
  const otherOptions = LANGUAGES.filter((item) => item.code !== lang);

  // Close when parent navbar hides on scroll
  useEffect(() => {
    if (forceClose && open) {
      setOpen(false);
    }
  }, [forceClose, open]);

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, [open]);

  const handleSelectOption = (next: Lang) => {
    const savedScrollY = window.scrollY;
    onSelect(next);
    setOpen(false);
    triggerRef.current?.focus({ preventScroll: true });
    // Keep exact scroll position stable across any minor ID/EN line-wrap differences
    window.requestAnimationFrame(() => {
      if (Math.abs(window.scrollY - savedScrollY) > 1) {
        window.scrollTo({ top: savedScrollY, behavior: 'instant' as ScrollBehavior });
      }
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape' && open) {
      e.preventDefault();
      setOpen(false);
      triggerRef.current?.focus({ preventScroll: true });
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        window.requestAnimationFrame(() => optionRefs.current[0]?.focus({ preventScroll: true }));
      } else {
        optionRefs.current[0]?.focus({ preventScroll: true });
      }
    } else if (e.key === 'ArrowUp' && open) {
      e.preventDefault();
      triggerRef.current?.focus({ preventScroll: true });
    }
  };

  if (variant === 'mobile') {
    return (
      <div className={`mt-3 border-t pt-3.5 ${isDark ? 'border-white/10' : 'border-[#14102B]/10'}`}>
        <p
          className={`px-1 mb-2 text-[11px] font-semibold uppercase tracking-[0.08em] ${
            isDark ? 'text-[#9A9AA6]' : 'text-[#5E5A73]'
          }`}
        >
          {lang === 'en' ? 'Language' : 'Bahasa'}
        </p>
        <div
          role="radiogroup"
          aria-label={lang === 'en' ? 'Language' : 'Pilih Bahasa'}
          className={`grid grid-cols-2 gap-1 rounded-xl border p-1 ${
            isDark
              ? 'border-white/15 bg-white/[0.04]'
              : 'border-[#14102B]/15 bg-[#F5F5F8]'
          }`}
        >
          {LANGUAGES.map((item) => {
            const isSelected = lang === item.code;
            return (
              <button
                key={item.code}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onSelect(item.code)}
                className={`min-h-[42px] rounded-lg px-3 text-[13.5px] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6C3FF5] ${
                  isSelected
                    ? isDark
                      ? 'bg-white font-semibold text-[#14102B] border border-white'
                      : 'bg-white font-semibold text-[#6C3FF5] shadow-2xs border border-[#6C3FF5]/25'
                    : isDark
                      ? 'bg-transparent font-medium text-[#C8C7D2] hover:text-white border border-transparent'
                      : 'bg-transparent font-medium text-[#5E5A73] hover:text-[#14102B] border border-transparent'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onKeyDown={handleKeyDown}
      className="relative h-[40px] w-[124px] shrink-0"
    >
      {/* Clean at rest -> ETM Violet Hover-Reveal Expanding Card */}
      <div
        data-open={open ? 'true' : 'false'}
        data-theme={isDark ? 'dark' : 'light'}
        className="etm-weglot-box absolute top-0 right-0 left-0 overflow-hidden z-50"
      >
        {/* Top Active Row */}
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-haspopup="menu"
          aria-label={
            lang === 'en'
              ? `Language: ${current.label}. Open language menu`
              : `Bahasa: ${current.label}. Buka menu bahasa`
          }
          className={`flex w-full h-[38px] items-center justify-between gap-2 px-3.5 text-[13px] font-semibold transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#6C3FF5] ${
            isDark
              ? open
                ? 'bg-[#191626] text-[#C4B5FD]'
                : 'bg-[#191626] text-white'
              : open
                ? 'bg-white text-[#6C3FF5]'
                : 'bg-white text-[#14102B]'
          }`}
        >
          <span className="truncate">{current.label}</span>
          <svg
            className={`w-3.5 h-3.5 shrink-0 transition-transform duration-150 ${
              open
                ? isDark
                  ? 'rotate-180 text-[#C4B5FD]'
                  : 'rotate-180 text-[#6C3FF5]'
                : isDark
                  ? 'text-[#A8A6B8]'
                  : 'text-[#5E5A73]'
            }`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.4}
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
          </svg>
        </button>

        {/* Expanded Options Inside the Exact Same Box */}
        <div
          role="menu"
          aria-label={lang === 'en' ? 'Select language' : 'Pilih bahasa'}
          className={`grid transition-[grid-template-rows,opacity] duration-150 ease-out ${
            open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0 pointer-events-none'
          }`}
        >
          <div className="overflow-hidden">
            <div className={`border-t py-1 ${isDark ? 'border-white/10 bg-[#191626]' : 'border-[#14102B]/10 bg-white'}`}>
              {otherOptions.map((item, idx) => (
                <button
                  key={item.code}
                  ref={(el) => {
                    optionRefs.current[idx] = el;
                  }}
                  type="button"
                  role="menuitem"
                  tabIndex={open ? 0 : -1}
                  onClick={() => handleSelectOption(item.code)}
                  className={`flex w-full h-[38px] items-center px-3.5 text-[13px] font-medium transition-colors duration-150 text-left cursor-pointer focus-visible:outline-none ${
                    isDark
                      ? 'text-[#E4E4EC] bg-[#191626] hover:bg-white/[0.08] hover:text-white focus-visible:bg-white/[0.08] focus-visible:text-white'
                      : 'text-[#14102B] bg-white hover:bg-[#6C3FF5]/[0.08] hover:text-[#6C3FF5] focus-visible:bg-[#6C3FF5]/[0.08] focus-visible:text-[#6C3FF5]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
