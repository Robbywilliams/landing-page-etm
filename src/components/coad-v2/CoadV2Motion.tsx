'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface ParsedStat {
  prefix: string;
  target: number;
  separator: '.' | ',' | null;
  suffix: string;
}

function parseStatText(raw: string): ParsedStat | null {
  const match = raw.match(/^([^0-9]*)([0-9][0-9.,]*)(.*)$/);
  if (!match) return null;
  const [, prefix, numStr, suffix] = match;
  const separator: '.' | ',' | null = numStr.includes('.') ? '.' : numStr.includes(',') ? ',' : null;
  const target = parseInt(numStr.replace(/[.,]/g, ''), 10);
  if (Number.isNaN(target)) return null;
  return { prefix, target, separator, suffix };
}

function formatWithSeparator(value: number, separator: '.' | ',' | null): string {
  const str = String(Math.round(value));
  if (!separator) return str;
  return str.replace(/\B(?=(\d{3})+(?!\d))/g, separator);
}

function setElementTextPreservingNode(el: HTMLElement, nextText: string) {
  const first = el.firstChild;
  if (first && first.nodeType === Node.TEXT_NODE) {
    first.nodeValue = nextText;
  } else {
    el.textContent = nextText;
  }
}

export default function CoadV2Motion({ children }: { children: React.ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    let refreshRaf = 0;
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // 1. Hero entrance (above the fold, plays once immediately on mount)
      const heroItems = Array.from(root.querySelectorAll<HTMLElement>('[data-v2-hero-item]'));

      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      if (heroItems.length) {
        heroTl.from(heroItems, {
          opacity: 0,
          y: 16,
          duration: 0.55,
          stagger: 0.075,
          clearProps: 'transform,opacity',
        });
      }

      // The hero recedes as the next section scrolls over it
      const heroInner = root.querySelector<HTMLElement>('[data-v2-hero-inner]');
      if (heroInner) {
        gsap.to(heroInner, {
          opacity: 0,
          scale: 0.95,
          transformOrigin: '50% 100%',
          ease: 'none',
          scrollTrigger: { trigger: heroInner, start: 'top+=30% top+=64', end: 'bottom top+=64', scrub: true },
        });
      }

      // 2. Generic section headers and intros
      const reveals = Array.from(root.querySelectorAll<HTMLElement>('[data-v2-reveal]'));
      reveals.forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 18,
          duration: 0.55,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
            fastScrollEnd: true,
          },
        });
      });

      // 3. Advantages: flagship panels + hairline draw left-to-right + staggered content
      const advFlagship = root.querySelector<HTMLElement>('[data-v2-adv-flagship]');
      if (advFlagship) {
        const panels = Array.from(advFlagship.querySelectorAll<HTMLElement>('[data-v2-adv-panel]'));
        if (panels.length) {
          gsap.from(panels, {
            opacity: 0,
            y: 18,
            duration: 0.55,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: advFlagship,
              start: 'top 86%',
              once: true,
              fastScrollEnd: true,
            },
          });
        }
      }

      const advGrid = root.querySelector<HTMLElement>('[data-v2-adv-grid]');
      if (advGrid) {
        const lines = Array.from(advGrid.querySelectorAll<HTMLElement>('[data-v2-adv-line]'));
        const items = Array.from(advGrid.querySelectorAll<HTMLElement>('[data-v2-adv-content]'));
        const advTl = gsap.timeline({
          scrollTrigger: {
            trigger: advGrid,
            start: 'top 86%',
            once: true,
            fastScrollEnd: true,
          },
        });
        if (lines.length) {
          advTl.from(lines, {
            scaleX: 0,
            transformOrigin: 'left center',
            duration: 0.55,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'transform',
          });
        }
        if (items.length) {
          advTl.from(
            items,
            {
              opacity: 0,
              y: 14,
              duration: 0.5,
              stagger: 0.08,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            0.12
          );
        }
      }

      // 4. QA load-test stats: staggered cells + one-shot count-up on real figures
      const statGrid = root.querySelector<HTMLElement>('[data-v2-stat-grid]');
      if (statGrid) {
        const cells = Array.from(statGrid.querySelectorAll<HTMLElement>('[data-v2-stat-cell]'));
        const values = Array.from(statGrid.querySelectorAll<HTMLElement>('[data-v2-stat-value]'));

        const statTl = gsap.timeline({
          scrollTrigger: {
            trigger: statGrid,
            start: 'top 88%',
            once: true,
            fastScrollEnd: true,
          },
        });

        if (cells.length) {
          statTl.from(cells, {
            opacity: 0,
            y: 14,
            duration: 0.48,
            stagger: 0.07,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          });
        }

        values.forEach((el, idx) => {
          const initialRaw = el.dataset.v2StatValue || el.textContent || '';
          const parsed = parseStatText(initialRaw);
          if (!parsed || parsed.target === 0) return;

          const counter = { current: 0 };
          statTl.to(
            counter,
            {
              current: parsed.target,
              duration: 0.85,
              ease: 'power2.out',
              onUpdate: () => {
                const liveRaw = el.dataset.v2StatValue || initialRaw;
                const live = parseStatText(liveRaw) || parsed;
                const formatted = `${live.prefix}${formatWithSeparator(counter.current, live.separator)}${live.suffix}`;
                setElementTextPreservingNode(el, formatted);
              },
              onComplete: () => {
                const finalText = el.dataset.v2StatValue || initialRaw;
                setElementTextPreservingNode(el, finalText);
              },
            },
            0.08 + idx * 0.06
          );
        });
      }

      // 5. V1 vs V2 comparison table rows
      const compareTable = root.querySelector<HTMLElement>('[data-v2-compare-table]');
      if (compareTable) {
        const rows = Array.from(compareTable.querySelectorAll<HTMLElement>('[data-v2-compare-row]'));
        if (rows.length) {
          gsap.from(rows, {
            opacity: 0,
            y: 10,
            duration: 0.42,
            stagger: 0.045,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: compareTable,
              start: 'top 86%',
              once: true,
              fastScrollEnd: true,
            },
          });
        }
      }

      // 6. App preview frame gentle lift + settle
      const previewFrame = root.querySelector<HTMLElement>('[data-v2-preview-frame]');
      if (previewFrame) {
        gsap.from(previewFrame, {
          opacity: 0,
          y: 22,
          scale: 0.985,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: previewFrame,
            start: 'top 86%',
            once: true,
            fastScrollEnd: true,
          },
        });
      }

      // 7. Modules list sequential rows
      const moduleList = root.querySelector<HTMLElement>('[data-v2-module-list]');
      if (moduleList) {
        const moduleRows = Array.from(moduleList.querySelectorAll<HTMLElement>('[data-v2-module-row]'));
        if (moduleRows.length) {
          gsap.from(moduleRows, {
            opacity: 0,
            y: 16,
            duration: 0.48,
            stagger: 0.055,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: moduleList,
              start: 'top 86%',
              once: true,
              fastScrollEnd: true,
            },
          });
        }
      }

      // 8. Daily highlights cards staggered reveal
      const highlightCard = root.querySelector<HTMLElement>('[data-v2-highlight-card]');
      if (highlightCard) {
        const highlightRows = Array.from(highlightCard.querySelectorAll<HTMLElement>('[data-v2-highlight-row]'));
        if (highlightRows.length) {
          gsap.from(highlightRows, {
            opacity: 0,
            y: 16,
            duration: 0.48,
            stagger: 0.06,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: highlightCard,
              start: 'top 86%',
              once: true,
              fastScrollEnd: true,
            },
          });
        }
      }

      // 9. Face ID & Gate: sequential 4-step flow with orange top-border sweep
      const gateSteps = root.querySelector<HTMLElement>('[data-v2-gate-steps]');
      if (gateSteps) {
        const bars = Array.from(gateSteps.querySelectorAll<HTMLElement>('[data-v2-gate-bar]'));
        const bodies = Array.from(gateSteps.querySelectorAll<HTMLElement>('[data-v2-gate-step-body]'));
        const gateTl = gsap.timeline({
          scrollTrigger: {
            trigger: gateSteps,
            start: 'top 85%',
            once: true,
            fastScrollEnd: true,
          },
        });
        if (bars.length) {
          gateTl.from(bars, {
            scaleX: 0,
            transformOrigin: 'left center',
            duration: 0.45,
            stagger: 0.11,
            ease: 'power2.out',
            clearProps: 'transform',
          });
        }
        if (bodies.length) {
          gateTl.from(
            bodies,
            {
              opacity: 0,
              y: 14,
              duration: 0.46,
              stagger: 0.11,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            0.06
          );
        }
      }

      const gateDetails = root.querySelector<HTMLElement>('[data-v2-gate-details]');
      if (gateDetails) {
        const rules = Array.from(gateDetails.querySelectorAll<HTMLElement>('[data-v2-gate-rule]'));
        const devices = gateDetails.querySelector<HTMLElement>('[data-v2-gate-devices]');
        const detailsTl = gsap.timeline({
          scrollTrigger: {
            trigger: gateDetails,
            start: 'top 88%',
            once: true,
            fastScrollEnd: true,
          },
        });
        if (rules.length) {
          detailsTl.from(rules, {
            opacity: 0,
            y: 12,
            duration: 0.42,
            stagger: 0.07,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          });
        }
        if (devices) {
          detailsTl.from(
            devices,
            {
              opacity: 0,
              y: 14,
              duration: 0.48,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
            },
            0.12
          );
        }
      }

      // 10. Footer reveal (scoped strictly while /coad-v2 is mounted)
      const footer = document.querySelector<HTMLElement>('footer#kontak');
      if (footer) {
        const cols = Array.from(footer.querySelectorAll<HTMLElement>('[data-v2-footer-col]'));
        const bottom = footer.querySelector<HTMLElement>('[data-v2-footer-bottom]');
        const wordmark = footer.querySelector<HTMLElement>('[data-v2-footer-wordmark]');

        if (cols.length) {
          gsap.from(cols, {
            opacity: 0,
            y: 16,
            duration: 0.52,
            stagger: 0.07,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: footer,
              start: 'top 90%',
              once: true,
              fastScrollEnd: true,
            },
          });
        }
        if (bottom) {
          gsap.from(bottom, {
            opacity: 0,
            y: 10,
            duration: 0.45,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: bottom,
              start: 'top 95%',
              once: true,
              fastScrollEnd: true,
            },
          });
        }
        if (wordmark) {
          gsap.from(wordmark, {
            opacity: 0,
            y: 28,
            duration: 0.8,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: wordmark,
              start: 'top 98%',
              once: true,
              fastScrollEnd: true,
            },
          });
        }
      }

      refreshRaf = window.requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    });

    return () => {
      if (refreshRaf) window.cancelAnimationFrame(refreshRaf);
      mm.revert();
    };
  }, []);

  return (
    <div ref={rootRef} data-coad-v2-page="true">
      {children}
    </div>
  );
}
