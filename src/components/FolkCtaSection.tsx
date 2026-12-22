'use client';

import { useEffect, useRef, useState } from 'react';
import { siteConfig } from '@/config/site';
import { useLanding, type Lang } from './LandingContext';

// ETM brand-matched violet/indigo tint palette and COAD V2 terracotta tint palette
const PALETTES = {
  violet: ['#6c3ff5', '#9a7cff', '#5b21b6', '#818cf8', '#a78bfa', '#4f46e5', '#c4b5fd'],
  orange: ['#c2410c', '#ea580c', '#fb923c', '#9a3412', '#f97316', '#fdba74', '#7c2d12'],
} as const;
const DECAY = 1.4; // 'stages' mode decay duration (seconds)

interface Wave {
  x: number;
  y: number;
  t: number;
  c: number;
}

/**
 * Generates an offscreen subtle paper grain pattern canvas matching folk.app's 0.28 alpha overlay.
 */
function createGrainCanvas(): HTMLCanvasElement {
  const size = 128;
  const off = document.createElement('canvas');
  off.width = size;
  off.height = size;
  const octx = off.getContext('2d');
  if (octx) {
    const img = octx.createImageData(size, size);
    const data = img.data;
    let seed = 1337;
    for (let i = 0; i < data.length; i += 4) {
      seed = (seed * 16807) % 2147483647;
      const v = (seed & 0xff) > 128 ? 255 : 0;
      data[i] = v;
      data[i + 1] = v;
      data[i + 2] = v;
      data[i + 3] = 36;
    }
    octx.putImageData(img, 0, 0);
  }
  return off;
}

export interface CtaCopy {
  lines: [string, string];
  button: string;
  whatsappMessage: string;
}

const DEFAULT_CTA_COPY: Record<Lang, CtaCopy> = {
  id: {
    lines: ['Seluruh operasional gym.', 'Satu platform.'],
    button: 'Konsultasi Sekarang',
    whatsappMessage: 'Halo ETM Indonesia, saya ingin berkonsultasi mengenai COAD Sistem Manajemen Gym.',
  },
  en: {
    lines: ['All gym operations.', 'One unified platform.'],
    button: 'Free Consultation',
    whatsappMessage:
      'Hello ETM Indonesia, I would like to schedule a free consultation regarding the COAD Gym Management System.',
  },
};

export default function FolkCtaSection({
  copy: copyByLang = DEFAULT_CTA_COPY,
  accent = 'violet',
}: {
  copy?: Record<Lang, CtaCopy>;
  accent?: 'violet' | 'orange';
}) {
  const gridRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const actionRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);
  const { lang } = useLanding();
  const copy = copyByLang[lang];
  const whatsappMessage = copy.whatsappMessage;
  const isOrange = accent === 'orange';

  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  useEffect(() => {
    const el = gridRef.current;
    const cv = canvasRef.current;
    if (!el || !cv) return;

    const ctx = cv.getContext('2d');
    if (!ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canHover = window.matchMedia('(hover: hover)').matches;

    if (reduce) {
      setRevealed(true);
    }

    const tints = PALETTES[accent];
    const grainCanvas = createGrainCanvas();
    const grainPattern = ctx.createPattern(grainCanvas, 'repeat');

    let cols = 0;
    let rows = 0;
    let n = 0;
    let xs = [0];
    let ys = [0];
    let lvl = new Float32Array(0);
    let col = new Uint8Array(0);
    let quick = new Uint8Array(0);
    let mask = new Uint8Array(0);
    let W = 0;
    let H = 0;
    let dpr = 1;
    let raf = 0;
    let last = 0;
    let visible = false;
    let hasPlayedEntranceWave = false;
    let lastCell = -1;
    let tick = 0;
    let waves: Wave[] = [];

    const edges = (list: string, count: number, size: number): number[] => {
      const out = [0];
      let acc = 0;
      const parts = list && list !== 'none' ? list.trim().split(/\s+/) : [];
      if (parts.length > 1 && parts.every((p) => /px$/.test(p))) {
        parts.forEach((p) => {
          acc += parseFloat(p);
          out.push(acc);
        });
        return out;
      }
      for (let i = 1; i <= count; i++) out.push((size * i) / count);
      return out;
    };

    const rest = () => {
      let s = 7;
      const rnd = () => {
        s = (s * 16807) % 2147483647;
        return s / 2147483647;
      };
      lvl.fill(0);
      for (let k = 0; k < Math.round(n * 0.06); k++) {
        const i = (rnd() * n) | 0;
        if (mask[i]) continue;
        lvl[i] = 0.45 + rnd() * 0.55;
        col[i] = (rnd() * 5) | 0;
      }
    };

    const draw = () => {
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, cv.width, cv.height);
      let any = false;
      for (let i = 0; i < n; i++) {
        const a = lvl[i];
        if (a < 0.004 || mask[i]) continue;
        const x = i % cols;
        const y = (i / cols) | 0;
        const x0 = Math.round(xs[x] * dpr);
        const y0 = Math.round(ys[y] * dpr);
        ctx.globalAlpha = (a > 1 ? 1 : a) * 0.42;
        ctx.fillStyle = tints[col[i]];
        ctx.fillRect(x0, y0, Math.round(xs[x + 1] * dpr) - x0, Math.round(ys[y + 1] * dpr) - y0);
        any = true;
      }
      if (any && grainPattern) {
        ctx.globalAlpha = 0.22;
        ctx.globalCompositeOperation = 'source-atop';
        ctx.fillStyle = grainPattern;
        ctx.fillRect(0, 0, cv.width, cv.height);
      }
    };

    const measure = () => {
      const cs = getComputedStyle(el);
      const b = el.getBoundingClientRect();
      W = b.width;
      H = b.height;
      let c = 0;
      let r = 0;
      if (/grid/.test(cs.display)) {
        xs = edges(cs.gridTemplateColumns, 0, W);
        ys = edges(cs.gridTemplateRows, 0, H);
        c = xs.length - 1;
        r = ys.length - 1;
      } else {
        c = parseInt(cs.getPropertyValue('--grid-cols'), 10) || 32;
        r = parseInt(cs.getPropertyValue('--grid-rows'), 10) || 10;
        xs = edges('', c, W);
        ys = edges('', r, H);
      }
      if (c < 1 || r < 1) return;
      if (c !== cols || r !== rows) {
        cols = c;
        rows = r;
        n = c * r;
        lvl = new Float32Array(n);
        col = new Uint8Array(n);
        quick = new Uint8Array(n);
        lastCell = -1;
        waves = [];
      }
      mask = new Uint8Array(n);
      Array.prototype.forEach.call(el.children, (k: Element) => {
        if (k === cv) return;
        const kr = k.getBoundingClientRect();
        if (!kr.width || !kr.height) return;
        const l = kr.left - b.left;
        const t = kr.top - b.top;
        const rr = l + kr.width;
        const bb = t + kr.height;
        for (let y = 0; y < rows; y++) {
          const cy = (ys[y] + ys[y + 1]) / 2;
          if (cy < t || cy > bb) continue;
          for (let x = 0; x < cols; x++) {
            const cx = (xs[x] + xs[x + 1]) / 2;
            if (cx >= l && cx <= rr) mask[y * cols + x] = 1;
          }
        }
      });
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.max(1, Math.round(W * dpr));
      cv.height = Math.max(1, Math.round(H * dpr));
      if (!canHover) rest();
      draw();
    };

    const stage = (x: number) => Math.min(4, ((x / cols) * 5) | 0);

    const set = (i: number, a: number, c: number, q?: number) => {
      if (i < 0 || i >= n || mask[i]) return;
      if (a >= lvl[i]) {
        lvl[i] = a;
        col[i] = c;
        quick[i] = q ? 1 : 0;
      }
    };

    const run = () => {
      if (!raf && visible && n) {
        last = performance.now();
        raf = requestAnimationFrame(step);
      }
    };

    const step = (now: number) => {
      raf = 0;
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;
      let live = false;

      for (let w = waves.length - 1; w >= 0; w--) {
        const wv = waves[w];
        wv.t += dt;
        const r = wv.t * 22;
        const max = Math.max(cols, rows) * 0.75;
        if (r > max) {
          waves.splice(w, 1);
          continue;
        }
        const a = 0.95 * (1 - r / max);
        const y0 = Math.max(0, Math.floor(wv.y - r - 1));
        const y1 = Math.min(rows - 1, Math.ceil(wv.y + r + 1));
        for (let y = y0; y <= y1; y++) {
          for (let x = 0; x < cols; x++) {
            const dx = x + 0.5 - wv.x;
            const dy = y + 0.5 - wv.y;
            if (Math.abs(Math.sqrt(dx * dx + dy * dy) - r) < 0.6) {
              set(y * cols + x, a, wv.c, 1);
            }
          }
        }
        live = true;
      }

      for (let i = 0; i < n; i++) {
        if (lvl[i] > 0 && canHover) {
          lvl[i] -= dt / (quick[i] ? 0.14 : DECAY);
          if (lvl[i] < 0) lvl[i] = 0;
          else live = true;
        }
      }

      draw();
      if (live && visible) run();
    };

    const hit = (i: number) => {
      const x = i % cols;
      tick++;
      if (reduce) {
        lvl.fill(0);
      }
      set(i, 1, stage(x));
      if (reduce) draw();
      else run();
    };

    const wave = (px: number, py: number) => {
      if (reduce || !n) return;
      let gx = 0;
      let gy = 0;
      while (gx < cols - 1 && xs[gx + 1] < px) gx++;
      while (gy < rows - 1 && ys[gy + 1] < py) gy++;
      const fx = gx + (px - xs[gx]) / (xs[gx + 1] - xs[gx] || 1);
      const fy = gy + (py - ys[gy]) / (ys[gy + 1] - ys[gy] || 1);
      waves.push({ x: fx, y: fy, t: 0, c: tick++ % 5 });
      run();
    };

    const cellAt = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      const px = e.clientX - b.left;
      const py = e.clientY - b.top;
      if (px < 0 || py < 0 || px >= W || py >= H) return -1;
      let x = 0;
      let y = 0;
      while (x < cols - 1 && xs[x + 1] <= px) x++;
      while (y < rows - 1 && ys[y + 1] <= py) y++;
      return y * cols + x;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch' || !n) return;
      const i = cellAt(e);
      if (i < 0 || i === lastCell) return;
      lastCell = i;
      if (!mask[i]) hit(i);
    };

    const onPointerLeave = () => {
      if (!n) return;
      lastCell = -1;
      if (reduce) {
        lvl.fill(0);
        draw();
      } else {
        run();
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.button > 0) return;
      if ((e.target as HTMLElement)?.closest?.('.folk-cta-action')) return;
      const b = el.getBoundingClientRect();
      wave(e.clientX - b.left, e.clientY - b.top);
    };

    const onPointerOver = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const target = (e.target as HTMLElement)?.closest?.('.folk-cta-action');
      if (!target || !el.contains(target)) return;
      if (e.relatedTarget && target.contains(e.relatedTarget as Node)) return;
      const b = el.getBoundingClientRect();
      const r = target.getBoundingClientRect();
      wave(r.left + r.width / 2 - b.left, r.top + r.height / 2 - b.top);
    };

    el.addEventListener('pointermove', onPointerMove);
    el.addEventListener('pointerleave', onPointerLeave);
    el.addEventListener('pointerdown', onPointerDown);
    el.addEventListener('pointerover', onPointerOver);

    const ro = new ResizeObserver(measure);
    ro.observe(el);

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0].isIntersecting;
        if (visible) {
          setRevealed(true);
          run();
          if (!hasPlayedEntranceWave && !reduce && actionRef.current) {
            hasPlayedEntranceWave = true;
            setTimeout(() => {
              if (!el || !actionRef.current) return;
              const b = el.getBoundingClientRect();
              const r = actionRef.current.getBoundingClientRect();
              wave(r.left + r.width / 2 - b.left, r.top + r.height / 2 - b.top);
            }, 350);
          }
        } else if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);

    measure();

    return () => {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      el.removeEventListener('pointermove', onPointerMove);
      el.removeEventListener('pointerleave', onPointerLeave);
      el.removeEventListener('pointerdown', onPointerDown);
      el.removeEventListener('pointerover', onPointerOver);
    };
  }, [accent]);

  return (
    <section
      id="cta"
      data-nav-theme="dark"
      className="relative w-full py-12 sm:py-16 md:py-20"
      style={{
        background: isOrange
          ? 'linear-gradient(180deg, #111111 0%, #171412 55%, #1f1f1f 100%)'
          : 'linear-gradient(180deg, #0F0D15 0%, #15131E 55%, #1f1f1f 100%)',
      }}
    >
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6">
        <div className="folk-cta-grid-wrap">
          <div
            ref={gridRef}
            className={`folk-cta-grid ${isOrange ? 'folk-cta-grid--orange' : ''} transition-opacity duration-700`}
            style={{
              opacity: revealed ? 1 : 0.01,
            }}
          >
            {/* Interactive ETM Violet Canvas Overlay (folk.app grid.js) */}
            <canvas
              ref={canvasRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 w-full h-full z-[1]"
              style={{ mixBlendMode: 'screen' }}
            />

            {/* Left Boxed Headline Snapped to Grid Cells */}
            <div className="folk-cta-text">
              <h2
                className="font-display font-semibold tracking-[-0.02em] text-[#F5F5F8] m-0 select-none"
                style={{
                  fontSize: 'clamp(1.2rem, 2.2cqw, 1.95rem)',
                  lineHeight: 1.18,
                  textWrap: 'balance',
                }}
              >
                <span
                  className="block md:whitespace-nowrap transition-all duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{
                    opacity: revealed ? 1 : 0,
                    transform: revealed ? 'translateY(0)' : 'translateY(0.35em)',
                  }}
                >
                  {copy.lines[0]}
                </span>
                <span
                  className="block md:whitespace-nowrap transition-all duration-[1100ms] delay-100 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{
                    opacity: revealed ? 1 : 0,
                    transform: revealed ? 'translateY(0)' : 'translateY(0.35em)',
                  }}
                >
                  {copy.lines[1]}
                </span>
              </h2>
            </div>

            {/* Right Solid ETM Brand CTA Button Snapped to Grid Cells */}
            <div
              ref={actionRef}
              className="folk-cta-action transition-all duration-[1100ms] delay-150 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{
                opacity: revealed ? 1 : 0,
                transform: revealed ? 'translateY(0)' : 'translateY(1rem)',
              }}
            >
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full h-full flex items-center justify-center text-white font-sans font-semibold text-sm sm:text-base tracking-[-0.01em] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
                  isOrange
                    ? 'bg-[#C2410C] hover:bg-[#EA580C] shadow-[0_0_24px_rgba(194,65,12,0.35)] hover:shadow-[0_0_32px_rgba(234,88,12,0.55)] focus-visible:ring-[#FB923C]'
                    : 'bg-[#6C3FF5] hover:bg-[#7E57FF] shadow-[0_0_24px_rgba(108,63,245,0.35)] hover:shadow-[0_0_32px_rgba(108,63,245,0.55)] focus-visible:ring-[#9A7CFF]'
                }`}
              >
                {copy.button}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
