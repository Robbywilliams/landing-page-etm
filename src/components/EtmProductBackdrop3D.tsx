'use client';

import React, { useEffect, useRef } from 'react';

interface EtmProductBackdrop3DProps {
  progressRef: React.MutableRefObject<number>;
  motionDisabled: boolean;
  /** Optional ref that parent triggers whenever scroll progress changes */
  kickRef?: React.MutableRefObject<(() => void) | null>;
}

interface RibbonSpec {
  strands: number;
  samples: number;
  yOffset: number;
  waveAmp: number;
  ribbonWidth: number;
  twistFreq: number;
  phaseSpeed: number;
  phaseShift: number;
  zBase: number;
  isPrimary: boolean;
}

const MAX_STRANDS = 24;
const MAX_SAMPLES = 56;

function mix(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export default function EtmProductBackdrop3D({
  progressRef,
  motionDisabled,
  kickRef,
}: EtmProductBackdrop3DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const auraRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    // Pre-allocated flat typed buffers (ZERO per-frame garbage collection!)
    const bufX = new Float32Array(MAX_STRANDS * MAX_SAMPLES);
    const bufY = new Float32Array(MAX_STRANDS * MAX_SAMPLES);
    const uCoords = new Float32Array(MAX_SAMPLES);

    let rafId = 0;
    let width = 0;
    let height = 0;
    let isVisible = true;

    const anim = {
      curP: progressRef.current,
      targetMx: 0,
      targetMy: 0,
      curMx: 0,
      curMy: 0,
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth || window.innerWidth;
      height = parent.clientHeight || window.innerHeight;
      // Render soft optical ribbons at 1x native CSS resolution (4x less GPU fill-rate than 2x DPR!)
      canvas.width = Math.max(1, Math.round(width));
      canvas.height = Math.max(1, Math.round(height));
    };

    const drawRibbon = (cfg: RibbonSpec, p: number, mx: number, my: number) => {
      const cx = width * 0.5;
      const cy = height * (0.52 + cfg.yOffset);
      const spanX = width * 0.62;
      const fov = 920;
      const phase = p * Math.PI * cfg.phaseSpeed + cfg.phaseShift;
      const coadWarmth = Math.max(0, 1 - p * 2.2);

      const camYaw = mx * 0.14;
      const camPitch = my * 0.12;
      const cosYaw = Math.cos(camYaw);
      const sinYaw = Math.sin(camYaw);
      const cosPitch = Math.cos(camPitch);
      const sinPitch = Math.sin(camPitch);

      const { strands, samples } = cfg;
      for (let i = 0; i < samples; i++) {
        uCoords[i] = (i / (samples - 1)) * 2 - 1;
      }

      // Compute projected 3D coordinates into flat pre-allocated buffers
      for (let i = 0; i < samples; i++) {
        const u = uCoords[i];
        const xWorld = u * spanX;
        const spineY =
          Math.sin(u * 2.35 + phase) * cfg.waveAmp +
          Math.cos(u * 1.15 - phase * 0.65) * (cfg.waveAmp * 0.42);
        const spineZ =
          cfg.zBase +
          Math.cos(u * 2.0 + phase * 0.9) * 150 +
          Math.sin(u * 1.4 - phase * 0.5) * 80;
        const twist = u * cfg.twistFreq + phase * 0.85 + Math.sin(u * 1.8 - phase) * 0.45;
        const halfW = cfg.ribbonWidth * (0.78 + 0.22 * Math.cos(u * 1.6 + phase * 0.5));
        const cosTw = Math.cos(twist) * halfW;
        const sinTw = Math.sin(twist) * halfW * 1.35;

        for (let s = 0; s < strands; s++) {
          const v = strands > 1 ? (s / (strands - 1)) * 2 - 1 : 0;
          const wy = spineY + v * cosTw;
          const wz = spineZ + v * sinTw;

          const rx = xWorld * cosYaw + wz * sinYaw;
          const rz1 = -xWorld * sinYaw + wz * cosYaw;
          const ry = wy * cosPitch - rz1 * sinPitch;
          const rz = wy * sinPitch + rz1 * cosPitch;

          const persp = fov / (fov + rz > 180 ? fov + rz : 180);
          const idx = s * MAX_SAMPLES + i;
          bufX[idx] = cx + rx * persp;
          bufY[idx] = cy + ry * persp;
        }
      }

      // 1. Soft silk envelope fill (single draw call, zero gradient allocation)
      ctx.beginPath();
      ctx.moveTo(bufX[0], bufY[0]);
      for (let i = 1; i < samples; i++) {
        ctx.lineTo(bufX[i], bufY[i]);
      }
      const lastRow = (strands - 1) * MAX_SAMPLES;
      for (let i = samples - 1; i >= 0; i--) {
        ctx.lineTo(bufX[lastRow + i], bufY[lastRow + i]);
      }
      ctx.closePath();
      const fillR = Math.round(mix(124, 232, coadWarmth * 0.55));
      const fillG = Math.round(mix(77, 130, coadWarmth * 0.55));
      const fillB = Math.round(mix(248, 86, coadWarmth * 0.55));
      ctx.fillStyle = `rgba(${fillR}, ${fillG}, ${fillB}, ${cfg.isPrimary ? 0.085 : 0.04})`;
      ctx.fill();

      // 2. Subtle transverse 3D curvature ribs (1 batched draw call!)
      if (cfg.isPrimary && width >= 640) {
        ctx.beginPath();
        for (let i = 4; i < samples - 4; i += 5) {
          ctx.moveTo(bufX[i], bufY[i]);
          for (let s = 2; s < strands; s += 2) {
            ctx.lineTo(bufX[s * MAX_SAMPLES + i], bufY[s * MAX_SAMPLES + i]);
          }
          ctx.lineTo(bufX[lastRow + i], bufY[lastRow + i]);
        }
        ctx.strokeStyle = 'rgba(216, 208, 245, 0.07)';
        ctx.lineWidth = 0.7;
        ctx.stroke();
      }

      // 3. Batch silk strands into ONLY 3 GPU stroke calls (outer edges, mid body, luminous platinum core!)
      // Tier A: Mid violet body strands
      ctx.beginPath();
      for (let s = 1; s < strands - 1; s++) {
        const v = (s / (strands - 1)) * 2 - 1;
        if (Math.abs(v) < 0.36) continue;
        const row = s * MAX_SAMPLES;
        ctx.moveTo(bufX[row], bufY[row]);
        for (let i = 1; i < samples; i++) {
          ctx.lineTo(bufX[row + i], bufY[row + i]);
        }
      }
      const midR = Math.round(mix(142, 244, coadWarmth * 0.45));
      const midG = Math.round(mix(104, 154, coadWarmth * 0.45));
      const midB = Math.round(mix(248, 108, coadWarmth * 0.45));
      ctx.strokeStyle = `rgba(${midR}, ${midG}, ${midB}, ${cfg.isPrimary ? 0.24 : 0.13})`;
      ctx.lineWidth = cfg.isPrimary ? 1.0 : 0.85;
      ctx.stroke();

      // Tier B: Bright platinum-lavender core strands (center 35% of ribbon)
      ctx.beginPath();
      for (let s = 1; s < strands - 1; s++) {
        const v = (s / (strands - 1)) * 2 - 1;
        if (Math.abs(v) >= 0.36) continue;
        const row = s * MAX_SAMPLES;
        ctx.moveTo(bufX[row], bufY[row]);
        for (let i = 1; i < samples; i++) {
          ctx.lineTo(bufX[row + i], bufY[row + i]);
        }
      }
      ctx.strokeStyle = cfg.isPrimary
        ? `rgba(${Math.round(mix(232, 255, coadWarmth * 0.35))}, ${Math.round(
            mix(226, 224, coadWarmth * 0.35)
          )}, ${Math.round(mix(252, 200, coadWarmth * 0.35))}, 0.46)`
        : 'rgba(196, 181, 253, 0.22)';
      ctx.lineWidth = cfg.isPrimary ? 1.15 : 0.9;
      ctx.stroke();

      // Tier C: Razor-sharp luminous specular rim edges (first & last strand)
      ctx.beginPath();
      ctx.moveTo(bufX[0], bufY[0]);
      for (let i = 1; i < samples; i++) {
        ctx.lineTo(bufX[i], bufY[i]);
      }
      ctx.moveTo(bufX[lastRow], bufY[lastRow]);
      for (let i = 1; i < samples; i++) {
        ctx.lineTo(bufX[lastRow + i], bufY[lastRow + i]);
      }
      const edgeR = Math.round(mix(198, 251, coadWarmth * 0.85));
      const edgeG = Math.round(mix(178, 162, coadWarmth * 0.85));
      const edgeB = Math.round(mix(255, 88, coadWarmth * 0.85));
      ctx.strokeStyle = `rgba(${edgeR}, ${edgeG}, ${edgeB}, ${cfg.isPrimary ? 0.68 : 0.34})`;
      ctx.lineWidth = cfg.isPrimary ? 1.55 : 1.05;
      ctx.stroke();
    };

    const renderFrame = (p: number, mx: number, my: number) => {
      ctx.clearRect(0, 0, width, height);

      // Update lightweight CSS GPU-composited aura transform (zero canvas radial gradient cost!)
      if (auraRef.current) {
        const tx = Math.sin(p * Math.PI * 1.8) * 56 + mx * 28;
        const ty = Math.cos(p * Math.PI * 1.4) * 28 + my * 18;
        auraRef.current.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0)`;
      }

      const isCompact = width < 768;

      // Secondary deeper harmonic silk ribbon
      drawRibbon(
        {
          strands: isCompact ? 8 : 14,
          samples: isCompact ? 34 : 44,
          yOffset: -0.04,
          waveAmp: isCompact ? 95 : 155,
          ribbonWidth: isCompact ? 78 : 132,
          twistFreq: 2.35,
          phaseSpeed: -1.7,
          phaseShift: 1.35,
          zBase: 140,
          isPrimary: false,
        },
        p,
        mx * 0.75,
        my * 0.75
      );

      // Primary luminous 3D silk light ribbon
      drawRibbon(
        {
          strands: isCompact ? 14 : 22,
          samples: isCompact ? 40 : 52,
          yOffset: 0.03,
          waveAmp: isCompact ? 115 : 180,
          ribbonWidth: isCompact ? 96 : 168,
          twistFreq: 2.75,
          phaseSpeed: 2.15,
          phaseShift: 0.25,
          zBase: 20,
          isPrimary: true,
        },
        p,
        mx,
        my
      );
    };

    const tick = () => {
      rafId = 0;
      if (!isVisible) return;

      const targetP = progressRef.current;

      if (motionDisabled) {
        anim.curP = targetP;
        anim.curMx = 0;
        anim.curMy = 0;
        renderFrame(anim.curP, 0, 0);
        return;
      }

      anim.curP += (targetP - anim.curP) * 0.16;
      anim.curMx += (anim.targetMx - anim.curMx) * 0.1;
      anim.curMy += (anim.targetMy - anim.curMy) * 0.1;

      renderFrame(anim.curP, anim.curMx, anim.curMy);

      const settled =
        Math.abs(targetP - anim.curP) < 0.0012 &&
        Math.abs(anim.targetMx - anim.curMx) < 0.004 &&
        Math.abs(anim.targetMy - anim.curMy) < 0.004;

      if (!settled) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const kick = () => {
      if (!isVisible) return;
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    if (kickRef) {
      kickRef.current = kick;
    }

    // Only animate when #produk is actually in or near the viewport!
    let io: IntersectionObserver | null = null;
    const observeTarget = canvas.closest('section') || canvas.parentElement;
    if (typeof IntersectionObserver !== 'undefined' && observeTarget) {
      io = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          isVisible = Boolean(entry && entry.isIntersecting);
          if (isVisible) {
            kick();
          } else if (rafId) {
            window.cancelAnimationFrame(rafId);
            rafId = 0;
          }
        },
        { rootMargin: '120px 0px' }
      );
      io.observe(observeTarget);
    }

    const onResize = () => {
      resize();
      if (isVisible) {
        renderFrame(anim.curP, anim.curMx, anim.curMy);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isVisible || motionDisabled || e.pointerType === 'touch' || width <= 0 || height <= 0) {
        return;
      }
      anim.targetMx = Math.max(-1, Math.min(1, (e.clientX / width - 0.5) * 2));
      anim.targetMy = Math.max(-1, Math.min(1, (e.clientY / height - 0.5) * 2));
      kick();
    };

    resize();
    renderFrame(progressRef.current, 0, 0);

    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    return () => {
      if (kickRef) kickRef.current = null;
      if (io) io.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [progressRef, motionDisabled, kickRef]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* Static GPU-composited optical backlight aura (0ms canvas fill cost) */}
      <div
        ref={auraRef}
        className="absolute left-1/2 top-1/2 -ml-[360px] -mt-[300px] w-[720px] h-[600px] rounded-full opacity-90 will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgba(124,77,255,0.22) 0%, rgba(91,44,224,0.10) 46%, rgba(11,10,16,0) 74%)',
        }}
      />

      {/* Soft CSS edge mask replaces 48 per-frame LinearGradient allocations! */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{
          WebkitMaskImage:
            'linear-gradient(90deg, transparent 0%, black 13%, black 87%, transparent 100%)',
          maskImage:
            'linear-gradient(90deg, transparent 0%, black 13%, black 87%, transparent 100%)',
        }}
      />
    </div>
  );
}
