'use client';

import { useEffect, useRef, useState } from 'react';
import { useLanding } from './LandingContext';

const IMG_W = 1344;
const IMG_H = 521;
const MASK_W = 336;
const MASK_H = 130;
const RIG_W = 128;
const RIG_H = 160;
const RIG_FOOT_Y = 154;
const REVEAL_DURATION_MS = 2200;
const REVEAL_DELAY_MS = 100;

interface Waypoint {
  x: number;
  y: number;
  scale: number;
  alpha: number;
  climbing?: boolean;
}

interface WalkerSpec {
  waypoints: Waypoint[];
  durationSec: number;
  phaseOffset: number;
  heightMul: number;
  character: 0 | 1; // 0 = male tech professional (with briefcase), 1 = female tech professional
}

type ModuleKind = 'pane' | 'etmBar' | 'tile';

interface ArchModule {
  x: number;
  y: number;
  nx: number;
  driftX: number;
  driftY: number;
  w: number;
  h: number;
  rot: number;
  alpha: number;
  kind: ModuleKind;
}

interface PoolRipple {
  x: number;
  y: number;
  w: number;
  speed: number;
  phase: number;
  baseAlpha: number;
}

// Calibrated to exact 1344x521 coordinates of public/brand/etm-footer-engraving.png:
// - Main glass lobby doors: x = 700..778, y = 401..403
// - Wide entrance steps: x = 588..955, top y = 404, bottom y = 429..434
// - Open front plaza: behind reflecting pool (top edge y = 452..480)
const WALKERS: WalkerSpec[] = [
  // 1. Enter from left plaza -> ascend center-left steps -> fade into central glass lobby door
  {
    waypoints: [
      { x: 185, y: 451, scale: 1.03, alpha: 0 },
      { x: 245, y: 454, scale: 1.02, alpha: 1 },
      { x: 410, y: 453, scale: 0.99, alpha: 1 },
      { x: 585, y: 442, scale: 0.94, alpha: 1 },
      { x: 678, y: 432, scale: 0.9, alpha: 1 },
      { x: 716, y: 405, scale: 0.77, alpha: 0.95, climbing: true },
      { x: 730, y: 401, scale: 0.74, alpha: 0, climbing: true },
    ],
    durationSec: 21,
    phaseOffset: 0.08,
    heightMul: 1.03,
    character: 0,
  },
  // 2. Exit from central-right glass lobby door -> descend steps -> stroll across right plaza
  {
    waypoints: [
      { x: 750, y: 401, scale: 0.74, alpha: 0 },
      { x: 760, y: 405, scale: 0.77, alpha: 0.95 },
      { x: 814, y: 431, scale: 0.89, alpha: 1 },
      { x: 955, y: 442, scale: 0.95, alpha: 1 },
      { x: 1115, y: 459, scale: 1.02, alpha: 1 },
      { x: 1245, y: 472, scale: 1.06, alpha: 0 },
    ],
    durationSec: 20,
    phaseOffset: 0.24,
    heightMul: 0.98,
    character: 1,
  },
  // 3. Enter from right plaza -> ascend right-center steps -> enter center-right lobby door
  {
    waypoints: [
      { x: 1225, y: 468, scale: 1.05, alpha: 0 },
      { x: 1145, y: 460, scale: 1.02, alpha: 1 },
      { x: 985, y: 444, scale: 0.96, alpha: 1 },
      { x: 845, y: 432, scale: 0.9, alpha: 1 },
      { x: 774, y: 405, scale: 0.77, alpha: 0.95, climbing: true },
      { x: 760, y: 401, scale: 0.74, alpha: 0, climbing: true },
    ],
    durationSec: 22,
    phaseOffset: 0.48,
    heightMul: 1.05,
    character: 0,
  },
  // 4. Exit from left-center lobby door -> descend steps -> walk across left plaza
  {
    waypoints: [
      { x: 714, y: 401, scale: 0.74, alpha: 0 },
      { x: 704, y: 405, scale: 0.77, alpha: 0.95 },
      { x: 646, y: 434, scale: 0.9, alpha: 1 },
      { x: 495, y: 447, scale: 0.97, alpha: 1 },
      { x: 315, y: 455, scale: 1.01, alpha: 1 },
      { x: 175, y: 449, scale: 1.03, alpha: 0 },
    ],
    durationSec: 23,
    phaseOffset: 0.66,
    heightMul: 0.97,
    character: 1,
  },
  // 5. Enter from far-right walkway -> ascend right edge of stairs -> enter right door
  {
    waypoints: [
      { x: 1150, y: 434, scale: 0.87, alpha: 0 },
      { x: 1085, y: 435, scale: 0.88, alpha: 1 },
      { x: 960, y: 435, scale: 0.89, alpha: 1 },
      { x: 878, y: 430, scale: 0.88, alpha: 1 },
      { x: 782, y: 405, scale: 0.77, alpha: 0.92, climbing: true },
      { x: 766, y: 401, scale: 0.74, alpha: 0, climbing: true },
    ],
    durationSec: 19,
    phaseOffset: 0.82,
    heightMul: 1.0,
    character: 0,
  },
  // 6. Exit from main center door -> stroll calmly toward front-right terrace
  {
    waypoints: [
      { x: 736, y: 401, scale: 0.74, alpha: 0 },
      { x: 740, y: 405, scale: 0.77, alpha: 0.95 },
      { x: 758, y: 434, scale: 0.91, alpha: 1 },
      { x: 895, y: 445, scale: 0.96, alpha: 1 },
      { x: 1060, y: 458, scale: 1.01, alpha: 1 },
      { x: 1185, y: 470, scale: 1.05, alpha: 0 },
    ],
    durationSec: 20,
    phaseOffset: 0.36,
    heightMul: 0.96,
    character: 1,
  },
];

// Deterministic hash for fast procedural organic noise (no Math.random flicker across SSR/CSR)
function hash2d(ix: number, iy: number): number {
  let n = Math.imul(ix, 374761393) + Math.imul(iy, 668265263);
  n = (n ^ (n >>> 13)) * 1274126177;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}

function valueNoise(x: number, y: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = hash2d(ix, iy);
  const b = hash2d(ix + 1, iy);
  const c = hash2d(ix, iy + 1);
  const d = hash2d(ix + 1, iy + 1);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

// Builds an architectural stepped-module + fine etching threshold map so the facade locks in like panels
function buildNoiseField(w: number, h: number): Float32Array {
  const field = new Float32Array(w * h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      // Crisp rectangular architectural tile cells (6x4 and 11x6 in mask space) blended with fine etching grain
      const cellBig = hash2d(Math.floor(x / 10), Math.floor(y / 6));
      const cellMed = hash2d(Math.floor(x / 5) + 31, Math.floor(y / 3) + 17);
      const organic = valueNoise(x * 0.11 + 7.3, y * 0.14 + 13.7);
      const grain = hash2d(x, y);
      const raw = cellBig * 0.36 + cellMed * 0.3 + organic * 0.24 + grain * 0.1;
      field[y * w + x] = raw * raw * (3 - 2 * raw);
    }
  }
  return field;
}

function buildPoolRipples(): PoolRipple[] {
  const ripples: PoolRipple[] = [];
  for (let i = 0; i < 14; i++) {
    const t = i / 14;
    const y = 463 + t * 52;
    const minX = 25 + (i % 3) * 140;
    const maxX = y < 476 ? 890 : 760 - (y - 476) * 4.5;
    const x = minX + hash2d(i, 7) * Math.max(120, maxX - minX);
    ripples.push({
      x,
      y,
      w: 32 + hash2d(i, 19) * 58,
      speed: 4.5 + hash2d(i, 31) * 5.5,
      phase: hash2d(i, 43) * Math.PI * 2,
      baseAlpha: 0.06 + hash2d(i, 59) * 0.08,
    });
  }
  return ripples;
}

interface WalkerSample {
  x: number;
  y: number;
  scale: number;
  alpha: number;
  facing: number; // +1 right, -1 left
  climbing: boolean;
  distTraveled: number;
}

function sampleWalkerPath(waypoints: Waypoint[], progress: number): WalkerSample {
  const segLengths: number[] = [];
  let totalLen = 0;
  for (let i = 0; i < waypoints.length - 1; i++) {
    const dx = waypoints[i + 1].x - waypoints[i].x;
    const dy = waypoints[i + 1].y - waypoints[i].y;
    const len = Math.hypot(dx, dy);
    segLengths.push(len);
    totalLen += len;
  }

  const targetDist = Math.max(0, Math.min(1, progress)) * totalLen;
  let acc = 0;
  for (let i = 0; i < segLengths.length; i++) {
    const len = segLengths[i];
    if (acc + len >= targetDist || i === segLengths.length - 1) {
      const localT = len > 0 ? Math.max(0, Math.min(1, (targetDist - acc) / len)) : 0;
      const a = waypoints[i];
      const b = waypoints[i + 1];
      return {
        x: a.x + (b.x - a.x) * localT,
        y: a.y + (b.y - a.y) * localT,
        scale: a.scale + (b.scale - a.scale) * localT,
        alpha: a.alpha + (b.alpha - a.alpha) * localT,
        facing: b.x >= a.x ? 1 : -1,
        climbing: Boolean(b.climbing),
        distTraveled: targetDist,
      };
    }
    acc += len;
  }

  const last = waypoints[waypoints.length - 1];
  return {
    x: last.x,
    y: last.y,
    scale: last.scale,
    alpha: last.alpha,
    facing: 1,
    climbing: false,
    distTraveled: totalLen,
  };
}

// Draws a smooth 60fps crosshatched engraved trouser leg + sculpted shoe in 128x160 rig units
function drawEngravedRigLeg(
  ctx: CanvasRenderingContext2D,
  hipX: number,
  hipY: number,
  kneeX: number,
  kneeY: number,
  ankleX: number,
  ankleY: number,
  shoePitch: number,
  isFront: boolean
) {
  const thighW = 8.4;
  const kneeW = 6.2;
  const cuffW = 4.9;
  const stroke = isFront ? 'rgba(232, 228, 248, 0.94)' : 'rgba(220, 216, 240, 0.6)';
  const hatch = isFront ? 'rgba(224, 220, 242, 0.42)' : 'rgba(220, 216, 240, 0.24)';
  const fill = isFront ? 'rgba(18, 17, 25, 0.96)' : 'rgba(15, 14, 20, 0.92)';

  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // 1. Volumetric tapered trouser silhouette
  ctx.fillStyle = fill;
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(hipX + thighW, hipY);
  ctx.quadraticCurveTo(kneeX + kneeW * 1.12, kneeY, ankleX + cuffW, ankleY);
  ctx.lineTo(ankleX - cuffW, ankleY);
  ctx.quadraticCurveTo(kneeX - kneeW * 1.08, kneeY + 1.5, hipX - thighW, hipY);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // 2. Fine steel-engraving crosshatch shading along trouser back & crease
  ctx.strokeStyle = hatch;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(hipX + 1.5, hipY + 5);
  ctx.lineTo(kneeX + 1.2, kneeY);
  ctx.lineTo(ankleX + 0.8, ankleY - 2);
  ctx.moveTo(hipX - 3.2, hipY + 8);
  ctx.lineTo(kneeX - 2.4, kneeY + 1);
  ctx.lineTo(ankleX - 2.0, ankleY - 3);
  ctx.stroke();

  // 3. Sculpted leather dress shoe / flat pivoted at ankle with natural toe pitch
  ctx.save();
  ctx.translate(ankleX, ankleY + 0.5);
  ctx.rotate(shoePitch);
  ctx.fillStyle = fill;
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 2.3;
  ctx.beginPath();
  ctx.moveTo(-cuffW - 1.2, -1);
  ctx.lineTo(cuffW, -1);
  ctx.quadraticCurveTo(cuffW + 6.5, 1.5, cuffW + 10.5, 4.2);
  ctx.quadraticCurveTo(cuffW + 11.2, 6.8, cuffW + 6.5, 7.2);
  ctx.lineTo(-cuffW - 2.2, 7.0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  ctx.restore();
}

// Draws a realistic 60fps skeletal-rigged walker combining:
// - Real hand-engraved upper body (head, facial profile, hair, tailored blazer) & briefcase from atlas
// - Smooth continuous 60fps inverse-kinematic legs, shoes, far-arm swing, torso bounce, and briefcase sway
function drawSpriteWalker(
  ctx: CanvasRenderingContext2D,
  rigAtlas: HTMLImageElement,
  sample: WalkerSample,
  spec: WalkerSpec
) {
  if (sample.alpha <= 0.01) return;

  // Target architectural height (~44px at foreground scale 1.0, shrinking smoothly to ~32px at lobby door)
  const drawH = 44 * sample.scale * spec.heightMul;
  const s = drawH / RIG_H;

  // Continuous 60fps gait phase locked strictly to ground distance traveled
  const phase = sample.distTraveled * 0.145;
  const sinP = Math.sin(phase);
  const cosP = Math.cos(phase);
  const bob = Math.abs(cosP) * 2.6; // subtle natural rise at mid-stance, settle at heel-strike
  const leanRad = (sample.climbing ? 0.055 : 0.018) + Math.sin(phase * 2) * 0.012;

  // Natural 2-phase human leg kinematics in 128x160 rig space (hip at y=80, floor at y=154)
  const computeGaitLeg = (p: number, hipOffX: number) => {
    const sp = Math.sin(p);
    const cp = Math.cos(p);
    const stride = 25;
    // Foot lifts smoothly only during swing phase (cp > 0), stays planted during stance (cp <= 0)
    const swingLift = cp > 0 ? Math.pow(cp, 0.85) * 9.5 : 0;
    const kneeForward = (cp > 0 ? cp * 11.5 : Math.max(0, sp) * 4.5) + 3.5;
    const ankleX = 64 + hipOffX * 0.4 + sp * stride;
    const ankleY = RIG_FOOT_Y - 7.0 - swingLift;
    const hipX = 64 + hipOffX;
    const hipY = 78 - bob * 0.6;
    const kneeX = hipX * 0.48 + ankleX * 0.52 + kneeForward;
    const kneeY = hipY * 0.46 + ankleY * 0.54 - swingLift * 0.25;
    // Subtle natural ankle pitch: heel-strike (+), flat stance (0), toe push-off (-)
    const shoePitch = cp > 0 ? -0.14 * cp : sp < -0.25 ? 0.22 * (-sp - 0.25) : 0;
    return { hipX, hipY, kneeX, kneeY, ankleX, ankleY, shoePitch };
  };

  const frontLeg = computeGaitLeg(phase, 1.5);
  const backLeg = computeGaitLeg(phase + Math.PI, -2.0);

  ctx.save();
  ctx.globalAlpha = sample.alpha * 0.94;
  ctx.translate(sample.x, sample.y);

  // Soft ground contact shadow under feet (widens subtly with leg stride)
  const shadowW = (18 + Math.abs(sinP) * 9) * s;
  ctx.fillStyle = 'rgba(8, 8, 12, 0.68)';
  ctx.beginPath();
  ctx.ellipse(0, 1.0, shadowW, 3.6 * s, 0, 0, Math.PI * 2);
  ctx.fill();

  // Scale into 128x160 rig units with foot baseline anchored at y=0, centered at x=64
  ctx.scale(sample.facing * s, s);
  ctx.translate(-RIG_W * 0.5, -RIG_FOOT_Y);

  // 1. Far arm swinging naturally in opposition to front leg (emerges from front blazer edge)
  const farHandX = 68 - sinP * 18;
  const farHandY = 86 - bob - Math.max(0, -sinP) * 5;
  const farElX = 67 - sinP * 8;
  const farElY = 66 - bob;
  ctx.save();
  ctx.fillStyle = 'rgba(15, 14, 20, 0.9)';
  ctx.strokeStyle = 'rgba(220, 216, 240, 0.58)';
  ctx.lineWidth = 2.3;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(69, 44 - bob);
  ctx.lineTo(farElX + 3.2, farElY);
  ctx.lineTo(farHandX + 2.4, farHandY);
  ctx.quadraticCurveTo(farHandX, farHandY + 4.5, farHandX - 2.4, farHandY);
  ctx.lineTo(farElX - 3.2, farElY);
  ctx.lineTo(63, 46 - bob);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // 2. Back leg (60fps smooth gait, softer depth ink)
  drawEngravedRigLeg(
    ctx,
    backLeg.hipX,
    backLeg.hipY,
    backLeg.kneeX,
    backLeg.kneeY,
    backLeg.ankleX,
    backLeg.ankleY,
    backLeg.shoePitch,
    false
  );

  // 3. Front leg (60fps smooth gait, crisp foreground ink)
  drawEngravedRigLeg(
    ctx,
    frontLeg.hipX,
    frontLeg.hipY,
    frontLeg.kneeX,
    frontLeg.kneeY,
    frontLeg.ankleX,
    frontLeg.ankleY,
    frontLeg.shoePitch,
    true
  );

  // 4. Real hand-engraved Upper Body (Head + Profile + Hair + Tailored Blazer) with subtle bounce & pitch
  ctx.save();
  ctx.translate(64, 80 - bob);
  ctx.rotate(leanRad);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(
    rigAtlas,
    spec.character * RIG_W,
    0,
    RIG_W,
    RIG_H,
    -64,
    -80,
    RIG_W,
    RIG_H
  );

  // 5. Hand-engraved Leather Briefcase swinging like a weighted pendulum from male's near hand
  if (spec.character === 0) {
    const bagSwayX = sinP * 6.5;
    const bagTilt = -sinP * 0.11;
    ctx.save();
    ctx.translate(-3 + bagSwayX, 5);
    ctx.rotate(bagTilt);
    ctx.drawImage(
      rigAtlas,
      2 * RIG_W,
      0,
      RIG_W,
      RIG_H,
      -64,
      -88,
      RIG_W,
      RIG_H
    );
    ctx.restore();
  }
  ctx.restore();

  ctx.restore();
}

function drawPoolShimmer(
  ctx: CanvasRenderingContext2D,
  ripples: PoolRipple[],
  elapsedSec: number
) {
  ctx.save();
  // Clip strictly to the inner water surface of the reflecting pool
  ctx.beginPath();
  ctx.moveTo(0, 480);
  ctx.lineTo(792, 452);
  ctx.lineTo(1082, 474);
  ctx.lineTo(510, IMG_H);
  ctx.lineTo(0, IMG_H);
  ctx.closePath();
  ctx.clip();

  ctx.lineCap = 'round';
  for (let i = 0; i < ripples.length; i++) {
    const r = ripples[i];
    const drift = Math.sin(elapsedSec * 0.42 + r.phase) * 18;
    const pulse = 0.45 + 0.55 * Math.sin(elapsedSec * 0.9 + r.phase * 1.7);
    ctx.strokeStyle = `rgba(224, 220, 242, ${(r.baseAlpha * pulse).toFixed(3)})`;
    ctx.lineWidth = 1.05;
    ctx.beginPath();
    ctx.moveTo(r.x + drift - r.w * 0.5, r.y);
    ctx.lineTo(r.x + drift + r.w * 0.5, r.y);
    ctx.stroke();
  }
  ctx.restore();
}

// Draws crisp architectural glass panes, slanted ETM bars, and blueprint tiles assembling along the reveal front
function drawArchitecturalModules(
  ctx: CanvasRenderingContext2D,
  modules: ArchModule[],
  waveFront: number
) {
  if (waveFront <= -0.14 || waveFront >= 1.24) return;

  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  for (let i = 0; i < modules.length; i++) {
    const m = modules[i];
    // Distance ahead of waveFront: 0 = locking into building, >0 = gliding in from right
    const dist = m.nx - waveFront;
    if (dist < -0.045 || dist > 0.175) continue;

    // 0 at locked facade edge, 1 at leading arrival tip
    const t = Math.max(0, Math.min(1, (dist + 0.045) / 0.22));
    const envelope = Math.sin(t * Math.PI);
    const alpha = envelope * m.alpha;
    if (alpha <= 0.025) continue;

    const easeIn = t * t;
    const px = m.x + m.driftX * easeIn;
    const py = m.y + m.driftY * t;
    const scale = 0.66 + 0.34 * (1 - t * 0.55);
    const angle = m.rot * t;

    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(angle);
    ctx.scale(scale, scale);
    ctx.globalAlpha = alpha;

    const hw = m.w * 0.5;
    const hh = m.h * 0.5;

    if (m.kind === 'pane') {
      // Engraved glass facade panel with subtle dark core and diagonal glass hatching
      ctx.fillStyle = 'rgba(16, 16, 16, 0.72)';
      ctx.strokeStyle = 'rgba(224, 220, 242, 0.92)';
      ctx.lineWidth = 1.05;
      ctx.fillRect(-hw, -hh, m.w, m.h);
      ctx.strokeRect(-hw, -hh, m.w, m.h);

      // Fine diagonal architectural glass reflection strokes inside panel
      ctx.strokeStyle = 'rgba(224, 220, 242, 0.42)';
      ctx.lineWidth = 0.75;
      ctx.beginPath();
      ctx.moveTo(-hw + m.w * 0.22, hh - 1.5);
      ctx.lineTo(-hw + m.w * 0.56, -hh + 1.5);
      ctx.moveTo(-hw + m.w * 0.52, hh - 1.5);
      ctx.lineTo(-hw + m.w * 0.84, -hh + 1.5);
      ctx.stroke();
    } else if (m.kind === 'etmBar') {
      // Slanted parallelogram bar echoing ETM's 3-bar emblem
      const slant = m.h * 0.55;
      ctx.fillStyle = 'rgba(183, 148, 246, 0.18)';
      ctx.strokeStyle = 'rgba(224, 220, 242, 0.95)';
      ctx.lineWidth = 1.05;
      ctx.beginPath();
      ctx.moveTo(-hw + slant, -hh);
      ctx.lineTo(hw + slant, -hh);
      ctx.lineTo(hw - slant, hh);
      ctx.lineTo(-hw - slant, hh);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else {
      // Blueprint square grid module with delicate internal cross-axis
      ctx.fillStyle = 'rgba(16, 16, 16, 0.62)';
      ctx.strokeStyle = 'rgba(224, 220, 242, 0.82)';
      ctx.lineWidth = 0.95;
      ctx.fillRect(-hw, -hh, m.w, m.h);
      ctx.strokeRect(-hw, -hh, m.w, m.h);

      ctx.strokeStyle = 'rgba(224, 220, 242, 0.36)';
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      ctx.moveTo(-hw, 0);
      ctx.lineTo(hw, 0);
      ctx.moveTo(0, -hh);
      ctx.lineTo(0, hh);
      ctx.stroke();
    }

    ctx.restore();
  }
  ctx.restore();
}

export default function EtmFooterEngraving() {
  const { heroReady, isAnimationsPaused } = useLanding();
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [revealState, setRevealState] = useState<'hidden' | 'revealing' | 'complete'>('hidden');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const motionDisabled = reducedMotion || isAnimationsPaused;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        setInView(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.08 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Reusable asset cache across visibility toggles
  const assetsRef = useRef<{
    img: HTMLImageElement | null;
    walkersImg: HTMLImageElement | null;
    noise: Float32Array | null;
    modules: ArchModule[];
    ripples: PoolRipple[];
    maskCanvas: HTMLCanvasElement | null;
    maskCtx: CanvasRenderingContext2D | null;
    maskImageData: ImageData | null;
    sceneCanvas: HTMLCanvasElement | null;
    sceneCtx: CanvasRenderingContext2D | null;
    loaded: boolean;
  }>({
    img: null,
    walkersImg: null,
    noise: null,
    modules: [],
    ripples: buildPoolRipples(),
    maskCanvas: null,
    maskCtx: null,
    maskImageData: null,
    sceneCanvas: null,
    sceneCtx: null,
    loaded: false,
  });

  const [imgLoaded, setImgLoaded] = useState(false);

  // Load base HQ engraving + hand-engraved walker sprite sheet once
  useEffect(() => {
    if (typeof window === 'undefined') return;
    let cancelled = false;

    const img = new window.Image();
    img.decoding = 'async';
    img.src = '/brand/etm-footer-engraving.png';

    const walkersImg = new window.Image();
    walkersImg.decoding = 'async';
    walkersImg.src = '/brand/etm-footer-walkers.png';

    let readyCount = 0;
    const onAssetReady = () => {
      readyCount += 1;
      if (cancelled || readyCount < 2) return;
      const maskCanvas = document.createElement('canvas');
      maskCanvas.width = MASK_W;
      maskCanvas.height = MASK_H;
      const maskCtx = maskCanvas.getContext('2d');

      const sceneCanvas = document.createElement('canvas');
      sceneCanvas.width = IMG_W;
      sceneCanvas.height = IMG_H;
      const sceneCtx = sceneCanvas.getContext('2d');

      // Sample downscaled PNG to collect authentic building coordinates for architectural panel modules
      const modules: ArchModule[] = [];
      if (maskCtx) {
        maskCtx.clearRect(0, 0, MASK_W, MASK_H);
        maskCtx.drawImage(img, 0, 0, MASK_W, MASK_H);
        const sampled = maskCtx.getImageData(0, 0, MASK_W, MASK_H).data;
        const candidates: Array<{ x: number; y: number }> = [];
        for (let my = 4; my < MASK_H - 2; my += 3) {
          for (let mx = 4; mx < MASK_W - 4; mx += 4) {
            const a = sampled[(my * MASK_W + mx) * 4 + 3];
            if (a > 75) {
              candidates.push({
                x: (mx / MASK_W) * IMG_W,
                y: (my / MASK_H) * IMG_H,
              });
            }
          }
        }
        const targetCount = 195;
        const step = Math.max(1, Math.floor(candidates.length / targetCount));
        for (let i = 0; i < candidates.length && modules.length < targetCount; i += step) {
          const c = candidates[i];
          const r1 = hash2d(i, 11);
          const r2 = hash2d(i, 29);
          const r3 = hash2d(i, 47);
          const r4 = hash2d(i, 71);
          const kind: ModuleKind = r4 < 0.46 ? 'pane' : r4 < 0.76 ? 'etmBar' : 'tile';
          const w =
            kind === 'pane'
              ? 12 + r1 * 14
              : kind === 'etmBar'
              ? 15 + r1 * 14
              : 8 + r1 * 6;
          const h =
            kind === 'pane'
              ? 7 + r3 * 8
              : kind === 'etmBar'
              ? 3.8 + r3 * 2.6
              : w;
          modules.push({
            x: c.x,
            y: c.y,
            nx: c.x / IMG_W,
            driftX: 34 + r1 * 76,
            driftY: (r2 - 0.5) * 42,
            w,
            h,
            rot: (r2 - 0.5) * 0.45,
            alpha: 0.68 + r3 * 0.28,
            kind,
          });
        }
        maskCtx.clearRect(0, 0, MASK_W, MASK_H);
      }

      assetsRef.current.img = img;
      assetsRef.current.walkersImg = walkersImg;
      assetsRef.current.noise = buildNoiseField(MASK_W, MASK_H);
      assetsRef.current.modules = modules;
      assetsRef.current.maskCanvas = maskCanvas;
      assetsRef.current.maskCtx = maskCtx;
      assetsRef.current.maskImageData = maskCtx ? maskCtx.createImageData(MASK_W, MASK_H) : null;
      assetsRef.current.sceneCanvas = sceneCanvas;
      assetsRef.current.sceneCtx = sceneCtx;
      assetsRef.current.loaded = true;
      setImgLoaded(true);
    };

    img.onload = onAssetReady;
    walkersImg.onload = onAssetReady;

    return () => {
      cancelled = true;
    };
  }, []);

  // Main render loop: runs ONLY while footer is visible and animations are enabled
  useEffect(() => {
    if (!imgLoaded) return;
    const canvas = canvasRef.current;
    const assets = assetsRef.current;
    if (!canvas || !assets.img || !assets.loaded) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const renderStaticComplete = () => {
      ctx.clearRect(0, 0, IMG_W, IMG_H);
      ctx.save();
      ctx.globalAlpha = 0.84;
      ctx.drawImage(assets.img!, 0, 0, IMG_W, IMG_H);
      ctx.restore();
      // Place 3 calm static architectural figures in natural mid-plaza positions
      if (assets.walkersImg) {
        drawSpriteWalker(ctx, assets.walkersImg, sampleWalkerPath(WALKERS[0].waypoints, 0.48), WALKERS[0]);
        drawSpriteWalker(ctx, assets.walkersImg, sampleWalkerPath(WALKERS[1].waypoints, 0.38), WALKERS[1]);
        drawSpriteWalker(ctx, assets.walkersImg, sampleWalkerPath(WALKERS[2].waypoints, 0.52), WALKERS[2]);
      }
    };

    if (motionDisabled) {
      setRevealState('complete');
      renderStaticComplete();
      return;
    }

    if (!heroReady || !inView) {
      // Reset to clean blank canvas when scrolled away so returning replays the organic reveal
      ctx.clearRect(0, 0, IMG_W, IMG_H);
      setRevealState('hidden');
      return;
    }

    let rafId = 0;
    const startTs = performance.now();
    let markedRevealing = false;
    let markedComplete = false;

    const updateOrganicMask = (waveFront: number) => {
      const mCtx = assets.maskCtx;
      const mData = assets.maskImageData;
      const noise = assets.noise;
      if (!mCtx || !mData || !noise) return;

      const buf = mData.data;
      // Crisp, high-contrast organic ink-cluster fragmentation (matches Hillrow Tea reveal edge)
      const noiseAmp = 0.29;
      const edgeSoft = 0.022;
      const invW = 1 / MASK_W;

      for (let y = 0; y < MASK_H; y++) {
        const rowOff = y * MASK_W;
        for (let x = 0; x < MASK_W; x++) {
          const idx = rowOff + x;
          const threshold = x * invW + (noise[idx] - 0.5) * noiseAmp;
          const delta = waveFront - threshold;
          let a = 0;
          if (delta >= edgeSoft) {
            a = 255;
          } else if (delta > -edgeSoft) {
            const u = (delta + edgeSoft) / (2 * edgeSoft);
            a = Math.round(u * u * (3 - 2 * u) * 255);
          }
          const p = idx * 4;
          buf[p] = 255;
          buf[p + 1] = 255;
          buf[p + 2] = 255;
          buf[p + 3] = a;
        }
      }
      mCtx.putImageData(mData, 0, 0);
    };

    const drawScene = (targetCtx: CanvasRenderingContext2D, elapsedSec: number) => {
      targetCtx.clearRect(0, 0, IMG_W, IMG_H);
      targetCtx.save();
      targetCtx.globalAlpha = 0.84;
      targetCtx.drawImage(assets.img!, 0, 0, IMG_W, IMG_H);
      targetCtx.restore();

      // Subtle meditative reflecting pool shimmer
      drawPoolShimmer(targetCtx, assets.ripples, elapsedSec);

      // Hand-engraved architectural walkers entering & exiting the glass ETM lobby
      // Sort by Y so closer walkers naturally layer in front of farther walkers
      if (assets.walkersImg) {
        const samples = WALKERS.map((spec) => {
          const raw = (elapsedSec / spec.durationSec + spec.phaseOffset) % 1;
          return { spec, sample: sampleWalkerPath(spec.waypoints, raw) };
        });
        samples.sort((a, b) => a.sample.y - b.sample.y);
        for (let i = 0; i < samples.length; i++) {
          drawSpriteWalker(targetCtx, assets.walkersImg, samples[i].sample, samples[i].spec);
        }
      }
    };

    const frame = (now: number) => {
      if (document.hidden) {
        rafId = window.requestAnimationFrame(frame);
        return;
      }

      const elapsedMs = Math.max(0, now - startTs - REVEAL_DELAY_MS);
      const elapsedSec = (now - startTs) / 1000;
      const rawP = Math.min(1, elapsedMs / REVEAL_DURATION_MS);
      // Smooth balanced ease-in-out sweep across full width so organic ink edge is clearly seen
      const easedP =
        rawP < 0.5 ? 2 * rawP * rawP : 1 - Math.pow(-2 * rawP + 2, 2) / 2;
      // Sweep from -0.20 (fully hidden even with negative noise) to +1.22 (100% locked solid)
      const waveFront = -0.2 + easedP * 1.42;

      if (rawP > 0 && !markedRevealing) {
        markedRevealing = true;
        setRevealState('revealing');
      }

      if (rawP < 1 && assets.sceneCtx && assets.sceneCanvas && assets.maskCanvas) {
        drawScene(assets.sceneCtx, elapsedSec);
        updateOrganicMask(waveFront);

        // Composite masked organic reveal onto visible canvas
        ctx.clearRect(0, 0, IMG_W, IMG_H);
        ctx.drawImage(assets.sceneCanvas, 0, 0);
        ctx.save();
        ctx.globalCompositeOperation = 'destination-in';
        ctx.drawImage(assets.maskCanvas, 0, 0, IMG_W, IMG_H);
        ctx.restore();

        // Draw architectural glass panes, ETM angled bars, and blueprint tiles assembling into the building
        drawArchitecturalModules(ctx, assets.modules, waveFront);
      } else {
        if (!markedComplete) {
          markedComplete = true;
          setRevealState('complete');
        }
        drawScene(ctx, elapsedSec);
      }

      rafId = window.requestAnimationFrame(frame);
    };

    rafId = window.requestAnimationFrame(frame);
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [imgLoaded, heroReady, inView, motionDisabled]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative w-full pt-2 sm:pt-4 select-none pointer-events-none overflow-hidden"
    >
      <div
        className="relative w-full mx-auto max-w-[1520px]"
        data-engraving-state={revealState}
        data-revealed={revealState === 'hidden' ? 'false' : 'true'}
      >
        <canvas
          ref={canvasRef}
          width={IMG_W}
          height={IMG_H}
          className="block w-full h-auto"
          style={{ aspectRatio: `${IMG_W} / ${IMG_H}` }}
        />
      </div>
    </div>
  );
}
