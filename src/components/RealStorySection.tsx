'use client';

import React, { useEffect, useRef, useState } from 'react';

interface SilhouetteMeta {
  cols: number;
  rows: number;
  frameCount: number;
}

interface LatticeCell {
  g: string;
  r: number;
}

interface SilhouetteData {
  meta: SilhouetteMeta;
  lattice: LatticeCell[][];
  data: Uint8Array;
}

let cachedSilhouettePromise: Promise<SilhouetteData> | null = null;
const animationListeners = new Set<{
  fn: (frameIndex: number) => void;
  frameCount: number;
}>();

let animFrameId: number | null = null;
let currentFrameStep = 0;
let lastTimestamp = 0;

function animationLoop(timestamp: number) {
  if (timestamp - lastTimestamp >= 83.33333333333333) {
    lastTimestamp = timestamp;
    currentFrameStep++;
    animationListeners.forEach(({ fn, frameCount }) => {
      fn(currentFrameStep % frameCount);
    });
  }
  animFrameId = requestAnimationFrame(animationLoop);
}

function registerAnimationListener(
  frameCount: number,
  callback: (frame: number) => void
) {
  const listener = { fn: callback, frameCount };
  animationListeners.add(listener);
  callback(currentFrameStep % frameCount);
  if (animFrameId === null) {
    animFrameId = requestAnimationFrame(animationLoop);
  }
  return () => {
    animationListeners.delete(listener);
    if (animationListeners.size === 0 && animFrameId !== null) {
      cancelAnimationFrame(animFrameId);
      animFrameId = null;
      currentFrameStep = 0;
      lastTimestamp = 0;
    }
  };
}

function DanceSilhouette({
  className,
  style,
  fit = 'contain',
  focusY = 0.5,
}: {
  className?: string;
  style?: React.CSSProperties;
  fit?: 'contain' | 'cover';
  focusY?: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [data, setData] = useState<SilhouetteData | null>(null);

  useEffect(() => {
    let isCancelled = false;
    if (!cachedSilhouettePromise) {
      cachedSilhouettePromise = Promise.all([
        fetch('/silhouette/dance-meta.json').then((res) => res.json()),
        fetch('/silhouette/dance-lattice.json').then((res) => res.json()),
        fetch('/silhouette/dance.bin').then((res) => res.arrayBuffer()),
      ]).then(([meta, latticeJson, bin]) => ({
        meta,
        lattice: latticeJson.cells,
        data: new Uint8Array(bin),
      }));
    }

    cachedSilhouettePromise.then((loaded) => {
      if (!isCancelled) {
        setData(loaded);
      }
    });

    return () => {
      isCancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!data) return;
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { meta, lattice, data: binaryData } = data;
    const flatLattice = lattice.flat();
    const frameByteLength = meta.cols * meta.rows * 2;
    const fontStack = 'ui-monospace, monospace';

    let width = 0;
    let height = 0;
    let dpr = 1;

    const handleResize = () => {
      const rect = container.getBoundingClientRect();
      dpr = window.devicePixelRatio || 1;
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
    };

    handleResize();
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const unregister = registerAnimationListener(meta.frameCount, (frame) => {
      if (!width || !height) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const cellSize =
        fit === 'cover'
          ? Math.max(width / meta.cols, height / meta.rows)
          : Math.min(width / meta.cols, height / meta.rows);

      const offsetX = (width - cellSize * meta.cols) / 2;
      const offsetY =
        (height - cellSize * meta.rows) * (fit === 'cover' ? focusY : 0.5);

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `500 ${0.84 * cellSize}px ${fontStack}`;

      const frameOffset = frame * frameByteLength;

      for (let row = 0; row < meta.rows; row++) {
        for (let col = 0; col < meta.cols; col++) {
          const idx = row * meta.cols + col;
          const byte1 = binaryData[frameOffset + 2 * idx] / 255;
          const byte2 = binaryData[frameOffset + 2 * idx + 1] / 255;
          const latticeRatio = flatLattice[idx]?.r ?? 0;
          const glyphChar = flatLattice[idx]?.g ?? ' ';

          let styleObj: { block: boolean; color: string; size?: number };

          if (byte1 < 0.18) {
            if (latticeRatio < 0.34) {
              styleObj = { block: false, color: '#3d1677' };
            } else {
              styleObj = { block: true, color: '#331066', size: 0.18 };
            }
          } else if (byte1 < 0.55) {
            styleObj = {
              block: false,
              color: latticeRatio < 0.4 ? '#8E43FF' : '#6a22d8',
            };
          } else if (latticeRatio < 0.14) {
            styleObj = { block: true, color: '#8E43FF', size: 0.62 };
          } else if (byte2 > 0.5) {
            styleObj = {
              block: true,
              color: latticeRatio < 0.55 ? '#ffffff' : '#e9dcff',
              size: 0.62,
            };
          } else if (byte2 > 0.34) {
            styleObj = { block: false, color: '#e9dcff' };
          } else if (byte2 > 0.22) {
            styleObj = { block: false, color: '#c4a3ff' };
          } else {
            styleObj = { block: false, color: '#7c3aed' };
          }

          const posX = offsetX + col * cellSize + cellSize / 2;
          const posY = offsetY + row * cellSize + cellSize / 2;

          ctx.fillStyle = styleObj.color;
          if (styleObj.block) {
            const sz = cellSize * (styleObj.size || 0.5);
            ctx.fillRect(posX - sz / 2, posY - sz / 2, sz, sz);
          } else {
            ctx.fillText(glyphChar, posX, posY);
          }
        }
      }
    });

    return () => {
      unregister();
      resizeObserver.disconnect();
    };
  }, [data, fit, focusY]);

  if (!data) {
    return (
      <div
        className={`mx-auto w-full select-none overflow-hidden ${className || 'relative max-w-[420px]'}`}
        style={{ aspectRatio: '48 / 68', ...style }}
        aria-hidden="true"
      />
    );
  }

  const { cols, rows } = data.meta;
  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`mx-auto w-full select-none overflow-hidden ${className || 'relative max-w-[420px]'}`}
      style={{ aspectRatio: `${cols} / ${rows}`, ...style }}
    >
      <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" />
    </div>
  );
}

export default function RealStorySection() {
  useEffect(() => {
    if (window.location.hash === '#cerita-nyata') {
      document.getElementById('cerita-nyata')?.scrollIntoView();
    }
  }, []);

  return (
    <section
      id="cerita-nyata"
      className="relative overflow-hidden font-sans"
      style={{
        backgroundColor: '#5900BA',
        paddingBottom: '6rem',
      }}
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="rounded-[28px] overflow-hidden"
          style={{
            backgroundColor: '#24004A',
            border: '1px solid rgba(255, 255, 255, 0.15)',
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Left Story Column */}
            <div className="px-6 sm:px-10 lg:px-12 py-10 lg:py-14 flex flex-col justify-center">
              <p className="font-serif text-sm text-white/50">Cerita Nyata</p>
              <h3 className="mt-2 text-2xl sm:text-3xl lg:text-[32px] font-serif font-normal leading-[1.25] text-white">
                Ratusan Pemilik Gym dengan Keluhan yang Sama
              </h3>

              <div className="mt-6 space-y-3 text-sm leading-relaxed text-white/70">
                <p>
                  Banyak pemilik gym dan studio kebugaran yang menghubungi kami dengan{' '}
                  <span className="font-semibold text-white">keluhan yang hampir persis sama.</span>
                </p>
                <p>
                  Kebanyakan masih pakai cara manual, dicatat di Excel atau buku absensi kertas, atau sudah coba pakai software lain yang kurang fleksibel, banyak juga buatan luar negeri sehingga tidak nyambung dengan alur operasional gym di Indonesia.
                </p>
                <p>
                  Reminder iuran tidak nyambung ke WhatsApp, tidak terintegrasi gate access, dan harga langganan dalam dolar.{' '}
                  <span className="font-semibold text-white">Karena itu mereka beralih ke COAD buatan ETM</span>, karena sistem ini dirancang khusus sesuai kebutuhan bisnis kebugaran lokal.
                </p>
              </div>

              <blockquote
                className="mt-8 pl-5 font-serif text-lg sm:text-xl leading-snug text-white"
                style={{ borderLeft: '2px solid #8E43FF' }}
              >
                “Akhirnya ada sistem yang benar-benar paham alur operasional gym kami.”
              </blockquote>
            </div>

            {/* Right Matrix ASCII Canvas Animation Column */}
            <div
              className="relative min-h-[360px] sm:min-h-[440px] border-t lg:border-t-0"
              style={{ borderColor: 'rgba(255, 255, 255, 0.15)' }}
            >
              <div
                className="absolute inset-0 lg:border-l"
                style={{ borderColor: 'rgba(255, 255, 255, 0.15)' }}
              >
                <DanceSilhouette
                  className="absolute inset-0 max-w-none"
                  style={{ aspectRatio: 'auto' }}
                  fit="cover"
                  focusY={0}
                />
              </div>
            </div>
          </div>

          {/* Bottom Card Summary Bar */}
          <div
            className="px-6 sm:px-10 lg:px-12 py-6"
            style={{ borderTop: '1px solid rgba(255, 255, 255, 0.15)' }}
          >
            <p className="text-sm sm:text-base leading-relaxed text-white">
              Inilah mengapa COAD ada, dibangun langsung dari keluhan asli pemilik bisnis gym &amp; kebugaran di Indonesia.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
