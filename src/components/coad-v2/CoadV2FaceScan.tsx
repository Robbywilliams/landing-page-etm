'use client';

import { useEffect, useRef } from 'react';

const COLS = 46;
const ROWS = 50;
const SCAN_MS = 1500;
const GLYPHS = '01/\\<>+=:;.xX#';

// Deterministic per-cell noise, so the portrait never changes between renders.
const noise = (i: number, seed = 0) => {
  const v = Math.sin((i + 1) * 127.1 + seed * 311.7) * 43758.5453;
  return v - Math.floor(v);
};

const TONES = {
  success: { bright: '#D1FAE5', mid: '#34D399', low: '#0F766E', line: '#6EE7B7' },
  error: { bright: '#FEE2E2', mid: '#F87171', low: '#991B1B', line: '#FCA5A5' },
  warn: { bright: '#FFEDD5', mid: '#FB923C', low: '#9A3412', line: '#FDBA74' },
} as const;

/** Brightness (0 to 1) of a simple lit portrait, sampled once at grid resolution. */
function samplePortrait(): Float32Array {
  const S = 6;
  const c = document.createElement('canvas');
  c.width = COLS * S;
  c.height = ROWS * S;
  const out = new Float32Array(COLS * ROWS);
  const g = c.getContext('2d', { willReadFrequently: true });
  if (!g) return out;
  g.scale((COLS * S) / 230, (ROWS * S) / 250);
  const oval = (x: number, y: number, rx: number, ry: number, fill: string | CanvasGradient, rot = 0) => {
    g.beginPath();
    g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
    g.fillStyle = fill;
    g.fill();
  };
  const grey = (v: number) => `rgb(${v},${v},${v})`;

  // Shoulders and neck
  const body = g.createLinearGradient(20, 210, 210, 250);
  body.addColorStop(0, grey(120));
  body.addColorStop(1, grey(45));
  g.beginPath();
  g.moveTo(8, 250);
  g.bezierCurveTo(14, 214, 62, 208, 92, 196);
  g.lineTo(138, 196);
  g.bezierCurveTo(168, 208, 216, 214, 222, 250);
  g.closePath();
  g.fillStyle = body;
  g.fill();
  g.fillStyle = grey(88);
  g.fillRect(92, 160, 46, 44);
  oval(115, 172, 40, 18, grey(40));

  // Ears, hair, and face
  oval(56, 112, 9, 17, grey(120));
  oval(174, 112, 9, 17, grey(70));
  oval(115, 82, 62, 62, grey(62));
  const skin = g.createRadialGradient(92, 86, 8, 115, 112, 92);
  skin.addColorStop(0, grey(250));
  skin.addColorStop(0.38, grey(185));
  skin.addColorStop(0.72, grey(112));
  skin.addColorStop(1, grey(58));
  g.beginPath();
  g.moveTo(63, 92);
  g.bezierCurveTo(62, 132, 74, 160, 98, 178);
  g.bezierCurveTo(108, 185, 122, 185, 132, 178);
  g.bezierCurveTo(156, 160, 168, 132, 167, 92);
  g.bezierCurveTo(160, 66, 142, 60, 124, 66);
  g.bezierCurveTo(100, 72, 78, 66, 63, 92);
  g.closePath();
  g.fillStyle = skin;
  g.fill();

  // Brows, eyes, nose, and mouth
  g.lineCap = 'round';
  g.strokeStyle = grey(38);
  g.lineWidth = 6.5;
  g.beginPath();
  g.moveTo(76, 95);
  g.quadraticCurveTo(89, 88, 102, 94);
  g.moveTo(128, 94);
  g.quadraticCurveTo(141, 88, 154, 95);
  g.stroke();
  [90, 140].forEach((x) => {
    oval(x, 110, 12, 7, grey(235));
    oval(x, 110, 6, 6.5, grey(20));
  });
  g.strokeStyle = grey(95);
  g.lineWidth = 5;
  g.beginPath();
  g.moveTo(118, 104);
  g.lineTo(122, 136);
  g.quadraticCurveTo(115, 143, 105, 138);
  g.stroke();
  g.strokeStyle = grey(45);
  g.lineWidth = 6;
  g.beginPath();
  g.moveTo(96, 157);
  g.quadraticCurveTo(115, 165, 134, 156);
  g.stroke();

  const px = g.getImageData(0, 0, c.width, c.height).data;
  for (let r = 0; r < ROWS; r++) {
    for (let col = 0; col < COLS; col++) {
      let sum = 0;
      for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) sum += px[((r * S + y) * c.width + col * S + x) * 4];
      out[r * COLS + col] = sum / (S * S * 255);
    }
  }
  return out;
}

/** Dot-matrix portrait that is read line by line, then takes the color of the gate's decision. */
export default function CoadV2FaceScan({ tone, recognised }: { tone: keyof typeof TONES; recognised: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const portrait = samplePortrait();
    const colors = TONES[tone];
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let startedAt = 0;
    let progress = reduced ? 1 : 0;

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const { width, height } = canvas.getBoundingClientRect();
      if (!width) return;
      const w = Math.round(width * dpr);
      const h = Math.round(height * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      ctx.clearRect(0, 0, w, h);
      const cell = Math.min(w / COLS, h / ROWS);
      const ox = (w - cell * COLS) / 2;
      const oy = h - cell * ROWS;
      const scanRow = progress * (ROWS + 4) - 2;
      const tick = Math.floor(progress * 24);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `500 ${cell * 0.92}px ui-monospace, monospace`;

      for (let r = 0; r < ROWS; r++) {
        const read = r <= scanRow;
        const nearScan = progress < 1 && Math.abs(r - scanRow) < 2.2;
        for (let c = 0; c < COLS; c++) {
          const i = r * COLS + c;
          let v = portrait[i];
          // An unknown face never resolves: its rows stay displaced and patchy.
          if (!recognised && v > 0.05) {
            const shift = Math.round((noise(r, 3) - 0.5) * 9);
            v = portrait[r * COLS + Math.max(0, Math.min(COLS - 1, c + shift))] * (noise(i, 5) > 0.42 ? 0.9 : 0.25);
          }
          const x = ox + (c + 0.5) * cell;
          const y = oy + (r + 0.5) * cell;
          if (v < 0.06) {
            if (noise(i) > 0.8) {
              ctx.fillStyle = '#27272A';
              ctx.fillRect(x - cell * 0.09, y - cell * 0.09, cell * 0.18, cell * 0.18);
            }
            continue;
          }
          const lit = nearScan ? Math.min(1, v + 0.35) : v;
          if (!read) ctx.fillStyle = v > 0.5 ? '#52525B' : '#3F3F46';
          else ctx.fillStyle = lit > 0.74 ? colors.bright : lit > 0.32 ? colors.mid : colors.low;
          if (read && lit > 0.42) {
            const size = cell * (0.36 + lit * 0.44);
            ctx.fillRect(x - size / 2, y - size / 2, size, size);
          } else {
            const glyph = GLYPHS[Math.floor(noise(i, read ? 1 : 1 + tick) * GLYPHS.length)];
            ctx.fillText(glyph, x, y);
          }
        }
      }
      if (progress > 0 && progress < 1) {
        const y = oy + scanRow * cell;
        const glow = ctx.createLinearGradient(0, y - cell * 5, 0, y);
        glow.addColorStop(0, 'rgba(251,146,60,0)');
        glow.addColorStop(1, 'rgba(251,146,60,0.28)');
        ctx.fillStyle = glow;
        ctx.fillRect(0, y - cell * 5, w, cell * 5);
        ctx.fillStyle = '#FB923C';
        ctx.fillRect(0, y - dpr, w, 2 * dpr);
      }
    };

    const step = (now: number) => {
      if (!startedAt) startedAt = now;
      progress = Math.min(1, (now - startedAt) / SCAN_MS);
      draw();
      raf = progress < 1 ? requestAnimationFrame(step) : 0;
    };

    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(canvas);
    let io: IntersectionObserver | null = null;
    if (!reduced) {
      io = new IntersectionObserver(
        (entries) => {
          if (!entries.some((e) => e.isIntersecting)) return;
          io?.disconnect();
          raf = requestAnimationFrame(step);
        },
        { threshold: 0.45 }
      );
      io.observe(canvas);
    }
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io?.disconnect();
    };
  }, [tone, recognised]);

  const corner = 'absolute h-5 w-5 transition-colors duration-500';
  return (
    <div aria-hidden="true" className="relative mx-auto aspect-[46/50] w-full max-w-[280px]" style={{ color: TONES[tone].line }}>
      <canvas ref={canvasRef} className="absolute inset-[14px] h-[calc(100%-28px)] w-[calc(100%-28px)]" />
      <span className={`${corner} left-0 top-0 rounded-tl-[6px] border-l-2 border-t-2 border-current`} />
      <span className={`${corner} right-0 top-0 rounded-tr-[6px] border-r-2 border-t-2 border-current`} />
      <span className={`${corner} bottom-0 left-0 rounded-bl-[6px] border-b-2 border-l-2 border-current`} />
      <span className={`${corner} bottom-0 right-0 rounded-br-[6px] border-b-2 border-r-2 border-current`} />
    </div>
  );
}
