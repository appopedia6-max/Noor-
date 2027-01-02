import { ASPECT_PRESETS, STUDIO_BG_IMAGES, STUDIO_GRADIENTS } from './studioAssets';
import type {
  FrameStyle,
  OrnamentType,
  ParticleStyle,
  PatternStyle,
  StudioLayer,
  StudioScene,
} from './studioTypes';

const imageCache = new Map<string, HTMLImageElement>();

export function getImageElement(src: string, onLoad?: () => void): HTMLImageElement | null {
  if (!src) return null;
  const cached = imageCache.get(src);
  if (cached) {
    if (cached.complete && cached.naturalWidth > 0) return cached;
    return null;
  }
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    onLoad?.();
  };
  img.src = src;
  imageCache.set(src, img);
  return null;
}

export function getCanvasSize(aspect: StudioScene['aspect']): { width: number; height: number } {
  const p = ASPECT_PRESETS.find((x) => x.id === aspect) ?? ASPECT_PRESETS[0];
  return { width: p.width, height: p.height };
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function easeOutBounce(x: number): number {
  const n1 = 7.5625;
  const d1 = 2.75;
  if (x < 1 / d1) return n1 * x * x;
  if (x < 2 / d1) {
    const t = x - 1.5 / d1;
    return n1 * t * t + 0.75;
  }
  if (x < 2.5 / d1) {
    const t = x - 2.25 / d1;
    return n1 * t * t + 0.9375;
  }
  const t = x - 2.625 / d1;
  return n1 * t * t + 0.984375;
}

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const paragraphs = text.split('\n');
  const result: string[] = [];
  for (const para of paragraphs) {
    const words = para.trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      result.push('');
      continue;
    }
    let line = '';
    for (const w of words) {
      const test = line ? `${line} ${w}` : w;
      if (ctx.measureText(test).width > maxWidth && line) {
        result.push(line);
        line = w;
      } else {
        line = test;
      }
    }
    if (line) result.push(line);
  }
  return result.length ? result : [''];
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  W: number,
  H: number,
  zoom = 1,
  panX = 0,
  panY = 0
) {
  const imgRatio = img.naturalWidth / img.naturalHeight;
  const canvasRatio = W / H;
  let drawW = W;
  let drawH = H;
  if (imgRatio > canvasRatio) {
    drawH = H * zoom;
    drawW = drawH * imgRatio;
  } else {
    drawW = W * zoom;
    drawH = drawW / imgRatio;
  }
  const dx = (W - drawW) / 2 + panX;
  const dy = (H - drawH) / 2 + panY;
  ctx.drawImage(img, dx, dy, drawW, drawH);
}

function drawPattern(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  style: PatternStyle,
  opacity: number
) {
  if (style === 'none' || opacity <= 0) return;
  ctx.save();
  ctx.globalAlpha = opacity;
  ctx.strokeStyle = '#FFFFFF';
  ctx.fillStyle = '#FFFFFF';
  ctx.lineWidth = 1.4;

  const step = 110;
  if (style === 'grid') {
    for (let x = 0; x <= W; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = 0; y <= H; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }
  } else if (style === 'diamonds') {
    for (let y = 0; y <= H + step; y += step) {
      for (let x = 0; x <= W + step; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, y - step / 2);
        ctx.lineTo(x + step / 2, y);
        ctx.lineTo(x, y + step / 2);
        ctx.lineTo(x - step / 2, y);
        ctx.closePath();
        ctx.stroke();
      }
    }
  } else if (style === 'rings') {
    for (let y = 0; y <= H + step; y += step) {
      for (let x = 0; x <= W + step; x += step) {
        ctx.beginPath();
        ctx.arc(x, y, step * 0.42, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
  } else if (style === 'stars') {
    for (let y = 40; y <= H + step; y += 130) {
      for (let x = 40; x <= W + step; x += 130) {
        ctx.save();
        ctx.translate(x, y);
        ctx.strokeRect(-20, -20, 40, 40);
        ctx.rotate(Math.PI / 4);
        ctx.strokeRect(-20, -20, 40, 40);
        ctx.restore();
      }
    }
  }
  ctx.restore();
}

function drawFrame(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  frame: FrameStyle,
  color: string,
  opacity: number
) {
  if (frame === 'none' || opacity <= 0) return;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.globalAlpha = opacity;

  const pad = Math.min(W, H) * 0.05;
  if (frame === 'minimal') {
    ctx.lineWidth = 2.5;
    ctx.strokeRect(pad, pad, W - pad * 2, H - pad * 2);
  } else if (frame === 'double') {
    ctx.lineWidth = 3;
    ctx.strokeRect(pad, pad, W - pad * 2, H - pad * 2);
    ctx.globalAlpha = opacity * 0.55;
    ctx.lineWidth = 1.4;
    ctx.strokeRect(pad + 14, pad + 14, W - (pad + 14) * 2, H - (pad + 14) * 2);
  } else if (frame === 'corners') {
    ctx.lineWidth = 2.5;
    ctx.strokeRect(pad, pad, W - pad * 2, H - pad * 2);
    const arm = 64;
    ctx.lineWidth = 5;
    const corners = [
      [pad - 8, pad - 8, 1, 1],
      [W - pad + 8, pad - 8, -1, 1],
      [pad - 8, H - pad + 8, 1, -1],
      [W - pad + 8, H - pad + 8, -1, -1],
    ];
    for (const [cx, cy, sx, sy] of corners) {
      ctx.beginPath();
      ctx.moveTo(cx + sx * arm, cy);
      ctx.lineTo(cx, cy);
      ctx.lineTo(cx, cy + sy * arm);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx + sx * 18, cy + sy * 18, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (frame === 'arch') {
    const left = pad + 10;
    const right = W - pad - 10;
    const top = pad + 10;
    const bottom = H - pad - 10;
    const midX = W / 2;
    const archShoulder = top + (right - left) * 0.34;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(left, bottom);
    ctx.lineTo(left, archShoulder);
    ctx.quadraticCurveTo(left, top + 60, midX, top);
    ctx.quadraticCurveTo(right, top + 60, right, archShoulder);
    ctx.lineTo(right, bottom);
    ctx.closePath();
    ctx.stroke();
    ctx.globalAlpha = opacity * 0.45;
    ctx.lineWidth = 1.4;
    ctx.strokeRect(pad - 6, pad - 6, W - (pad - 6) * 2, H - (pad - 6) * 2);
  }
  ctx.restore();
}

function drawParticles(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  style: ParticleStyle,
  color: string,
  t: number
) {
  if (style === 'none') return;
  const count = style === 'bokeh' ? 18 : 34;
  ctx.save();
  ctx.fillStyle = color;
  for (let i = 0; i < count; i++) {
    const seed = i * 9301 + 49297;
    const rx = ((seed % 997) / 997);
    const ry = (((seed * 7) % 991) / 991);
    const speed = 0.04 + (i % 5) * 0.015;
    const phase = i * 1.13;

    let x = rx * W + Math.sin(t * 0.9 + phase) * (style === 'bokeh' ? 40 : 22);
    let y = ((ry - t * speed) % 1 + 1) % 1;
    if (style === 'starlight') {
      y = ry;
    }
    const py = y * H;
    const pulse = 0.5 + 0.5 * Math.sin(t * 2.2 + phase);

    if (style === 'bokeh') {
      ctx.globalAlpha = 0.08 + pulse * 0.1;
      ctx.beginPath();
      ctx.arc(x, py, 26 + (i % 4) * 18, 0, Math.PI * 2);
      ctx.fill();
    } else if (style === 'noor-orbs') {
      ctx.globalAlpha = 0.16 + pulse * 0.25;
      ctx.shadowBlur = 22;
      ctx.shadowColor = color;
      ctx.beginPath();
      ctx.arc(x, py, 6 + (i % 3) * 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    } else if (style === 'starlight') {
      ctx.globalAlpha = 0.2 + pulse * 0.72;
      const s = 3 + (i % 3) * 2.5;
      ctx.beginPath();
      ctx.moveTo(x, py - s * 2);
      ctx.lineTo(x + s * 0.5, py - s * 0.5);
      ctx.lineTo(x + s * 2, py);
      ctx.lineTo(x + s * 0.5, py + s * 0.5);
      ctx.lineTo(x, py + s * 2);
      ctx.lineTo(x - s * 0.5, py + s * 0.5);
      ctx.lineTo(x - s * 2, py);
      ctx.lineTo(x - s * 0.5, py - s * 0.5);
      ctx.closePath();
      ctx.fill();
    } else {
      // gold-dust
      ctx.globalAlpha = 0.22 + pulse * 0.55;
      ctx.beginPath();
      ctx.arc(x, py, 2 + (i % 3) * 2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawOrnamentVector(
  ctx: CanvasRenderingContext2D,
  orn: OrnamentType,
  w: number,
  h: number,
  color: string
) {
  ctx.fillStyle = color;
  ctx.strokeStyle = color;
  const r = Math.min(w, h) / 2;

  switch (orn) {
    case 'crescent': {
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.85, 0.25 * Math.PI, 1.85 * Math.PI, false);
      ctx.arc(r * 0.34, -r * 0.14, r * 0.68, 1.7 * Math.PI, 0.42 * Math.PI, true);
      ctx.closePath();
      ctx.fill();
      // Small star beside crescent
      ctx.save();
      ctx.translate(r * 0.38, -r * 0.28);
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const ang = (i * Math.PI) / 5 - Math.PI / 2;
        const rad = i % 2 === 0 ? r * 0.23 : r * 0.1;
        if (i === 0) ctx.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
        else ctx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      break;
    }
    case 'star8': {
      ctx.save();
      const s = r * 1.1;
      ctx.lineWidth = Math.max(3, r * 0.08);
      ctx.strokeRect(-s / 2, -s / 2, s, s);
      ctx.rotate(Math.PI / 4);
      ctx.strokeRect(-s / 2, -s / 2, s, s);
      ctx.rotate(Math.PI / 8);
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.26, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      break;
    }
    case 'rosette': {
      for (let i = 0; i < 12; i++) {
        ctx.save();
        ctx.rotate((i * Math.PI) / 6);
        ctx.beginPath();
        ctx.ellipse(0, -r * 0.55, r * 0.14, r * 0.34, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.24, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'lantern': {
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, -r);
      ctx.lineTo(0, -r * 0.65);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-r * 0.22, -r * 0.62);
      ctx.lineTo(r * 0.22, -r * 0.62);
      ctx.lineTo(r * 0.42, -r * 0.22);
      ctx.lineTo(r * 0.3, r * 0.68);
      ctx.lineTo(0, r * 0.92);
      ctx.lineTo(-r * 0.3, r * 0.68);
      ctx.lineTo(-r * 0.42, -r * 0.22);
      ctx.closePath();
      ctx.stroke();
      ctx.globalAlpha *= 0.35;
      ctx.fill();
      ctx.globalAlpha /= 0.35;
      ctx.beginPath();
      ctx.arc(0, r * 0.1, r * 0.18, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'dome': {
      ctx.beginPath();
      ctx.moveTo(-r * 0.9, r * 0.65);
      ctx.lineTo(r * 0.9, r * 0.65);
      ctx.lineTo(r * 0.9, r * 0.2);
      ctx.quadraticCurveTo(r * 0.85, -r * 0.4, 0, -r * 0.82);
      ctx.quadraticCurveTo(-r * 0.85, -r * 0.4, -r * 0.9, r * 0.2);
      ctx.closePath();
      ctx.fill();
      ctx.fillRect(-3, -r * 1.05, 6, r * 0.28);
      break;
    }
    case 'arch': {
      ctx.lineWidth = Math.max(4, r * 0.08);
      ctx.beginPath();
      ctx.moveTo(-w * 0.42, h * 0.46);
      ctx.lineTo(-w * 0.42, -h * 0.02);
      ctx.quadraticCurveTo(-w * 0.42, -h * 0.36, 0, -h * 0.48);
      ctx.quadraticCurveTo(w * 0.42, -h * 0.36, w * 0.42, -h * 0.02);
      ctx.lineTo(w * 0.42, h * 0.46);
      ctx.stroke();
      break;
    }
    case 'divider': {
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(-w / 2, 0);
      ctx.lineTo(-22, 0);
      ctx.moveTo(22, 0);
      ctx.lineTo(w / 2, 0);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, -14);
      ctx.lineTo(14, 0);
      ctx.lineTo(0, 14);
      ctx.lineTo(-14, 0);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.arc(-w / 2, 0, 4, 0, Math.PI * 2);
      ctx.arc(w / 2, 0, 4, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'diamond': {
      ctx.beginPath();
      ctx.moveTo(0, -r);
      ctx.lineTo(r * 0.8, 0);
      ctx.lineTo(0, r);
      ctx.lineTo(-r * 0.8, 0);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'sparkle': {
      ctx.beginPath();
      ctx.moveTo(0, -r);
      ctx.quadraticCurveTo(r * 0.14, -r * 0.14, r, 0);
      ctx.quadraticCurveTo(r * 0.14, r * 0.14, 0, r);
      ctx.quadraticCurveTo(-r * 0.14, r * 0.14, -r, 0);
      ctx.quadraticCurveTo(-r * 0.14, -r * 0.14, 0, -r);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'bismillah': {
      ctx.font = `600 ${Math.round(h * 0.72)}px "Amiri", "Traditional Arabic", serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ', 0, 0);
      break;
    }
  }
}

function easeOutElastic(x: number): number {
  const c4 = (2 * Math.PI) / 3;
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  return Math.pow(2, -10 * x) * Math.sin((x * 10 - 0.75) * c4) + 1;
}

interface AnimTransform {
  alpha: number;
  tx: number;
  ty: number;
  scaleX: number;
  scaleY: number;
  rotDeg: number;
  skewX: number;
  typeProgress: number; // 0..1 for typewriter
  shimmerPhase: number; // -1..2
  blurPx: number;
  glowBoost: number;
  wipe?: 'right' | 'left' | 'up' | 'down' | 'curtain';
  wipeProgress: number; // 0..1
}

function computeLayerAnimation(
  layer: StudioLayer,
  timeSec: number,
  animate: boolean,
  W: number,
  H: number
): AnimTransform {
  const base: AnimTransform = {
    alpha: 1,
    tx: 0,
    ty: 0,
    scaleX: 1,
    scaleY: 1,
    rotDeg: 0,
    skewX: 0,
    typeProgress: 1,
    shimmerPhase: -1,
    blurPx: 0,
    glowBoost: 0,
    wipeProgress: 1,
  };
  if (!animate) return base;

  const { entrance, emphasis, duration, delay } = layer.animation;
  const dur = Math.max(0.2, duration || 0.8);
  const elapsed = timeSec - (delay || 0);
  const p = clamp01(elapsed / dur);
  const ep = easeOutCubic(p);

  if (entrance !== 'none') {
    if (elapsed < 0) {
      base.alpha = 0;
      base.typeProgress = 0;
      base.wipeProgress = 0;
    } else if (p < 1) {
      switch (entrance) {
        case 'fade':
          base.alpha = ep;
          break;
        case 'rise-soft':
          base.alpha = ep;
          base.ty = (1 - ep) * (H * 0.05);
          break;
        case 'fly-up':
          base.alpha = ep;
          base.ty = (1 - ep) * (H * 0.16);
          break;
        case 'fly-down':
          base.alpha = ep;
          base.ty = -(1 - ep) * (H * 0.16);
          break;
        case 'fly-left':
          base.alpha = ep;
          base.tx = (1 - ep) * (W * 0.22);
          break;
        case 'fly-right':
          base.alpha = ep;
          base.tx = -(1 - ep) * (W * 0.22);
          break;
        case 'fly-tl':
          base.alpha = ep;
          base.tx = -(1 - ep) * (W * 0.18);
          base.ty = -(1 - ep) * (H * 0.14);
          break;
        case 'fly-tr':
          base.alpha = ep;
          base.tx = (1 - ep) * (W * 0.18);
          base.ty = -(1 - ep) * (H * 0.14);
          break;
        case 'fly-bl':
          base.alpha = ep;
          base.tx = -(1 - ep) * (W * 0.18);
          base.ty = (1 - ep) * (H * 0.14);
          break;
        case 'fly-br':
          base.alpha = ep;
          base.tx = (1 - ep) * (W * 0.18);
          base.ty = (1 - ep) * (H * 0.14);
          break;
        case 'slide-rubber':
          base.alpha = clamp01(p * 3);
          base.tx = -(1 - easeOutElastic(p)) * (W * 0.22);
          base.skewX = (1 - ep) * -0.35;
          break;
        case 'zoom-in':
          base.alpha = ep;
          base.scaleX = 0.25 + 0.75 * ep;
          base.scaleY = 0.25 + 0.75 * ep;
          break;
        case 'zoom-out':
          base.alpha = ep;
          base.scaleX = 1.9 - 0.9 * ep;
          base.scaleY = 1.9 - 0.9 * ep;
          break;
        case 'pop-snap': {
          const s = p < 0.7 ? 0.2 + (p / 0.7) * 0.96 : 1.16 - ((p - 0.7) / 0.3) * 0.16;
          base.alpha = clamp01(p * 4);
          base.scaleX = s;
          base.scaleY = s;
          break;
        }
        case 'bounce': {
          const b = easeOutBounce(p);
          base.alpha = clamp01(p * 3);
          base.scaleX = 0.35 + 0.65 * b;
          base.scaleY = 0.35 + 0.65 * b;
          break;
        }
        case 'drop': {
          const b = easeOutBounce(p);
          base.alpha = clamp01(p * 3);
          base.ty = -(1 - b) * (H * 0.28);
          break;
        }
        case 'elastic-scale': {
          const el = easeOutElastic(p);
          base.alpha = clamp01(p * 3);
          base.scaleX = 0.2 + 0.8 * el;
          base.scaleY = 0.2 + 0.8 * el;
          break;
        }
        case 'spin-3d':
          base.alpha = ep;
          base.scaleX = Math.cos((1 - ep) * Math.PI * 2);
          base.rotDeg = (1 - ep) * 18;
          break;
        case 'spin-in-left':
          base.alpha = ep;
          base.rotDeg = -(1 - ep) * 180;
          base.scaleX = 0.4 + 0.6 * ep;
          base.scaleY = 0.4 + 0.6 * ep;
          break;
        case 'spin-in-right':
          base.alpha = ep;
          base.rotDeg = (1 - ep) * 180;
          base.scaleX = 0.4 + 0.6 * ep;
          base.scaleY = 0.4 + 0.6 * ep;
          break;
        case 'flip-x':
          base.alpha = clamp01(p * 2);
          base.scaleY = Math.max(0.05, Math.abs(Math.cos((1 - ep) * Math.PI * 0.5)));
          break;
        case 'flip-y':
          base.alpha = clamp01(p * 2);
          base.scaleX = Math.max(0.05, Math.abs(Math.cos((1 - ep) * Math.PI * 0.5)));
          break;
        case 'flip-coin':
          base.alpha = clamp01(p * 2.5);
          base.scaleX = Math.max(0.08, Math.abs(Math.cos((1 - ep) * Math.PI * 3)));
          base.ty = -(1 - ep) * 60;
          break;
        case 'tilt-in':
          base.alpha = ep;
          base.skewX = (1 - ep) * 0.55;
          base.rotDeg = (1 - ep) * -14;
          base.ty = (1 - ep) * 45;
          break;
        case 'swirl-in':
          base.alpha = ep;
          base.rotDeg = (1 - ep) * 360;
          base.scaleX = 0.1 + 0.9 * ep;
          base.scaleY = 0.1 + 0.9 * ep;
          base.tx = Math.cos((1 - ep) * Math.PI * 2) * (1 - ep) * 120;
          break;
        case 'spiral-zoom':
          base.alpha = ep;
          base.rotDeg = (1 - ep) * -270;
          base.scaleX = 2.2 - 1.2 * ep;
          base.scaleY = 2.2 - 1.2 * ep;
          break;
        case 'blur-reveal':
          base.alpha = ep;
          base.blurPx = (1 - ep) * 20;
          base.scaleX = 1.15 - 0.15 * ep;
          base.scaleY = 1.15 - 0.15 * ep;
          break;
        case 'glitch-in':
          base.alpha = p > 0.15 ? (Math.sin(p * 55) > -0.25 ? 1 : 0.45) : p * 3;
          base.tx = (1 - ep) * Math.sin(p * 90) * 48;
          base.skewX = (1 - ep) * Math.cos(p * 70) * 0.3;
          break;
        case 'flash-in':
          base.alpha = Math.min(1, p * 2.2);
          base.glowBoost = (1 - ep) * 46;
          base.scaleX = 0.85 + 0.15 * ep;
          base.scaleY = 0.85 + 0.15 * ep;
          break;
        case 'typewriter':
          base.alpha = 1;
          base.typeProgress = p;
          break;
        case 'wipe-right':
          base.alpha = 1;
          base.wipe = 'right';
          base.wipeProgress = ep;
          break;
        case 'wipe-left':
          base.alpha = 1;
          base.wipe = 'left';
          base.wipeProgress = ep;
          break;
        case 'wipe-up':
          base.alpha = 1;
          base.wipe = 'up';
          base.wipeProgress = ep;
          break;
        case 'wipe-down':
          base.alpha = 1;
          base.wipe = 'down';
          base.wipeProgress = ep;
          break;
        case 'curtain-open':
          base.alpha = 1;
          base.wipe = 'curtain';
          base.wipeProgress = ep;
          break;
      }
    }
  }

  // Continuous emphasis effects (24 distinct motions)
  if (emphasis !== 'none' && (entrance === 'none' || elapsed >= 0)) {
    switch (emphasis) {
      case 'float':
        base.ty += Math.sin(timeSec * 2.1) * 14;
        break;
      case 'float-wide':
        base.tx += Math.cos(timeSec * 1.3) * 18;
        base.ty += Math.sin(timeSec * 2.0) * 12;
        break;
      case 'hover-tilt':
        base.ty += Math.sin(timeSec * 2.0) * 10;
        base.rotDeg += Math.cos(timeSec * 1.6) * 2.5;
        base.skewX += Math.sin(timeSec * 1.6) * 0.06;
        break;
      case 'pulse': {
        const sc = 1 + Math.sin(timeSec * 3.2) * 0.055;
        base.scaleX *= sc;
        base.scaleY *= sc;
        break;
      }
      case 'heartbeat': {
        const beat = Math.pow(Math.max(0, Math.sin(timeSec * 4.5)), 6);
        const sc = 1 + beat * 0.14;
        base.scaleX *= sc;
        base.scaleY *= sc;
        break;
      }
      case 'breathe': {
        const sc = 1 + Math.sin(timeSec * 1.4) * 0.04;
        base.scaleX *= sc;
        base.scaleY *= sc;
        base.alpha *= 0.88 + Math.sin(timeSec * 1.4) * 0.12;
        break;
      }
      case 'swing':
        base.rotDeg += Math.sin(timeSec * 2.4) * 4.5;
        break;
      case 'pendulum':
        base.rotDeg += Math.sin(timeSec * 1.8) * 9;
        base.tx += Math.sin(timeSec * 1.8) * 14;
        break;
      case 'wobble':
        base.skewX += Math.sin(timeSec * 4.2) * 0.12;
        base.tx += Math.sin(timeSec * 4.2) * 8;
        break;
      case 'shake-soft':
        base.tx += Math.sin(timeSec * 24) * 3.5;
        base.ty += Math.cos(timeSec * 20) * 2.2;
        break;
      case 'shimmer':
        base.shimmerPhase = ((timeSec * 0.5) % 2) - 0.5;
        break;
      case 'glow-pulse':
        base.glowBoost += 14 + Math.sin(timeSec * 3.0) * 14;
        break;
      case 'spin-slow':
        base.rotDeg += timeSec * 24;
        break;
      case 'spin-reverse':
        base.rotDeg -= timeSec * 24;
        break;
      case 'orbit-sm':
        base.tx += Math.cos(timeSec * 2.1) * 16;
        base.ty += Math.sin(timeSec * 2.1) * 16;
        break;
      case 'figure8':
        base.tx += Math.sin(timeSec * 1.7) * 24;
        base.ty += Math.sin(timeSec * 3.4) * 11;
        break;
      case 'bounce-loop':
        base.ty -= Math.abs(Math.sin(timeSec * 3.3)) * 22;
        break;
      case 'flash-blink':
        base.alpha *= 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(timeSec * 5.0));
        break;
      case 'jello':
        base.scaleX *= 1 + Math.sin(timeSec * 4.8) * 0.08;
        base.scaleY *= 1 - Math.sin(timeSec * 4.8) * 0.08;
        break;
      case 'tilt-rock':
        base.scaleX *= 0.88 + Math.abs(Math.cos(timeSec * 1.6)) * 0.12;
        base.rotDeg += Math.sin(timeSec * 1.6) * 5;
        break;
      case 'flip-loop':
        base.scaleX *= Math.cos(timeSec * 1.5);
        break;
      case 'zoom-breathe': {
        const sc = 1 + Math.sin(timeSec * 1.2) * 0.11;
        base.scaleX *= sc;
        base.scaleY *= sc;
        break;
      }
      case 'wave-glide':
        base.ty += Math.sin(timeSec * 2.6 + layer.y * 5) * 14;
        base.rotDeg += Math.sin(timeSec * 2.6 + layer.x * 4) * 3;
        break;
    }
  }

  return base;
}

export interface RenderOptions {
  timeSec?: number;
  animate?: boolean;
  selectedLayerId?: string | null;
  onAssetLoad?: () => void;
}

export interface LayerBounds {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

export function renderStudioScene(
  ctx: CanvasRenderingContext2D,
  scene: StudioScene,
  options: RenderOptions = {}
): LayerBounds[] {
  const { timeSec = 0, animate = false, selectedLayerId = null, onAssetLoad } = options;
  const { width: W, height: H } = getCanvasSize(scene.aspect);
  const bounds: LayerBounds[] = [];

  ctx.save();
  ctx.clearRect(0, 0, W, H);

  // 1. Background
  const bg = scene.background;
  if (bg.mode === 'solid') {
    ctx.fillStyle = bg.solidColor || '#0D2922';
    ctx.fillRect(0, 0, W, H);
  } else if (bg.mode === 'gradient') {
    const preset = STUDIO_GRADIENTS.find((g) => g.id === bg.gradientId);
    const c1 = bg.customGrad1 || preset?.c1 || '#06201A';
    const c2 = bg.customGrad2 || preset?.c2 || '#1D6A5F';
    const angleRad = ((bg.gradAngle ?? preset?.angle ?? 135) * Math.PI) / 180;
    const gx = Math.cos(angleRad) * W;
    const gy = Math.sin(angleRad) * H;
    const grad = ctx.createLinearGradient(W / 2 - gx / 2, H / 2 - gy / 2, W / 2 + gx / 2, H / 2 + gy / 2);
    grad.addColorStop(0, c1);
    grad.addColorStop(1, c2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
  } else {
    // image mode
    ctx.fillStyle = bg.solidColor || '#0B1E19';
    ctx.fillRect(0, 0, W, H);
    const presetImg = STUDIO_BG_IMAGES.find((x) => x.id === bg.imageId);
    const src = bg.customImageSrc || presetImg?.src || '';
    const imgEl = getImageElement(src, onAssetLoad);
    if (imgEl) {
      ctx.save();
      const filterStr = `brightness(${bg.brightness}%) contrast(${bg.contrast}%) saturate(${bg.saturation}%) blur(${bg.blur}px)`;
      try {
        ctx.filter = filterStr;
      } catch {
        // older Safari safe fallback
      }
      let zoom = 1.03;
      let panX = 0;
      let panY = 0;
      if (animate && bg.motion === 'ken-burns') {
        zoom = 1.05 + Math.sin(timeSec * 0.4) * 0.06;
        panX = Math.sin(timeSec * 0.28) * 18;
        panY = Math.cos(timeSec * 0.22) * 14;
      } else if (animate && bg.motion === 'drift') {
        zoom = 1.08;
        panX = Math.sin(timeSec * 0.5) * 26;
      }
      drawCoverImage(ctx, imgEl, W, H, zoom, panX, panY);
      ctx.restore();
    }
  }

  // Tint overlay
  if (bg.overlayOpacity > 0) {
    ctx.save();
    ctx.fillStyle = bg.overlayColor || '#000000';
    ctx.globalAlpha = bg.overlayOpacity;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
  }

  // Geometric pattern
  drawPattern(ctx, W, H, bg.pattern, bg.patternOpacity);

  // Vignette
  if (bg.vignette > 0) {
    ctx.save();
    const rad = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.24, W / 2, H / 2, Math.max(W, H) * 0.72);
    rad.addColorStop(0, 'rgba(0,0,0,0)');
    rad.addColorStop(1, `rgba(0,0,0,${bg.vignette})`);
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
  }

  // Animated light particles behind layers
  drawParticles(ctx, W, H, scene.particles, scene.particleColor || '#F3D892', animate ? timeSec : 0.6);

  // Outer luxury frame
  drawFrame(ctx, W, H, scene.frame, scene.frameColor || '#E8C97E', scene.frameOpacity ?? 0.5);

  // 2. Layers in z-order
  for (const layer of scene.layers) {
    if (!layer.visible) continue;
    const anim = computeLayerAnimation(layer, timeSec, animate, W, H);
    if (anim.alpha <= 0.005) continue;

    ctx.save();
    const cx = layer.x * W + anim.tx;
    const cy = layer.y * H + anim.ty;
    ctx.translate(cx, cy);
    ctx.rotate(((layer.rotation + anim.rotDeg) * Math.PI) / 180);
    if (layer.tiltX || layer.tiltY || anim.skewX) {
      ctx.transform(1, layer.tiltY || 0, (layer.tiltX || 0) + anim.skewX, 1, 0, 0);
    }
    ctx.scale(layer.scale * anim.scaleX, layer.scale * anim.scaleY);
    ctx.globalAlpha = clamp01(layer.opacity * anim.alpha);

    if (anim.blurPx > 0.2) {
      try {
        ctx.filter = `blur(${anim.blurPx.toFixed(1)}px)`;
      } catch {
        // safe fallback on older WebKit
      }
    }

    if (anim.wipe && anim.wipeProgress < 1) {
      const wp = anim.wipeProgress;
      const rw = W * 1.1;
      const rh = H * 0.6;
      ctx.beginPath();
      if (anim.wipe === 'right') ctx.rect(-rw / 2, -rh / 2, rw * wp, rh);
      else if (anim.wipe === 'left') ctx.rect(rw / 2 - rw * wp, -rh / 2, rw * wp, rh);
      else if (anim.wipe === 'down') ctx.rect(-rw / 2, -rh / 2, rw, rh * wp);
      else if (anim.wipe === 'up') ctx.rect(-rw / 2, rh / 2 - rh * wp, rw, rh * wp);
      else ctx.rect(-(rw * wp) / 2, -rh / 2, rw * wp, rh);
      ctx.clip();
    }

    let boxW = 160;
    let boxH = 80;

    if (layer.kind === 'text') {
      const fontSize = layer.fontSize || 48;
      const fontWeight = layer.fontWeight || 600;
      const fontFamily = layer.fontFamily || '"DM Sans", sans-serif';
      const italic = layer.italic ? 'italic ' : '';
      ctx.font = `${italic}${fontWeight} ${fontSize}px ${fontFamily}`;
      ctx.textAlign = layer.align || 'center';
      ctx.textBaseline = 'middle';
      ctx.direction = layer.isRtl ? 'rtl' : 'ltr';

      const rawText = layer.text || '';
      const visibleText =
        anim.typeProgress < 1
          ? rawText.slice(0, Math.max(1, Math.floor(rawText.length * anim.typeProgress)))
          : rawText;

      const maxW = W * (layer.maxWidthRatio || 0.82);
      const lines = wrapLines(ctx, visibleText, maxW);
      const lh = fontSize * (layer.lineHeight || 1.35);
      const totalH = lines.length * lh;

      let widest = 0;
      for (const l of lines) {
        widest = Math.max(widest, ctx.measureText(l).width);
      }
      boxW = Math.max(80, Math.min(maxW, widest) + (layer.backdropPadding || 24) * 1.4);
      boxH = Math.max(fontSize, totalH + (layer.backdropPadding || 16));

      // Glass pill/card backdrop behind text
      if (layer.backdropEnabled) {
        const pad = layer.backdropPadding ?? 24;
        const bw = Math.min(W * 0.94, widest + pad * 2.2);
        const bh = totalH + pad * 1.4;
        ctx.save();
        ctx.fillStyle = layer.backdropColor || '#000000';
        ctx.globalAlpha *= layer.backdropOpacity ?? 0.35;
        roundRectPath(ctx, -bw / 2, -bh / 2, bw, bh, layer.backdropRadius ?? 20);
        ctx.fill();
        ctx.restore();
      }

      const startY = -((lines.length - 1) * lh) / 2;
      const extrudeDepth = Math.round(layer.extrudeDepth || 0);
      const extRad = ((layer.extrudeAngle ?? 135) * Math.PI) / 180;
      const exStepX = Math.cos(extRad);
      const exStepY = Math.sin(extRad);
      const extColor = layer.extrudeColor || '#1A1408';

      // Build fill style (solid or gradient or shimmer)
      let fillStyle: string | CanvasGradient = layer.color || '#FFFFFF';
      if (layer.useGradient && layer.gradientColor2) {
        const g = ctx.createLinearGradient(-widest / 2, -totalH / 2, widest / 2, totalH / 2);
        g.addColorStop(0, layer.color || '#FCE8B2');
        if (anim.shimmerPhase > -0.4 && anim.shimmerPhase < 1.4) {
          const mid = clamp01(anim.shimmerPhase);
          g.addColorStop(Math.max(0, mid - 0.12), layer.color || '#FCE8B2');
          g.addColorStop(mid, '#FFFFFF');
          g.addColorStop(Math.min(1, mid + 0.12), layer.gradientColor2);
        }
        g.addColorStop(1, layer.gradientColor2);
        fillStyle = g;
      } else if (anim.shimmerPhase > -0.4 && anim.shimmerPhase < 1.4) {
        const g = ctx.createLinearGradient(-widest / 2, 0, widest / 2, 0);
        const mid = clamp01(anim.shimmerPhase);
        g.addColorStop(0, layer.color);
        g.addColorStop(Math.max(0, mid - 0.14), layer.color);
        g.addColorStop(mid, '#FFFFFF');
        g.addColorStop(Math.min(1, mid + 0.14), layer.color);
        g.addColorStop(1, layer.color);
        fillStyle = g;
      }

      // Draw each line with 3D stacked extrusion -> shadow/glow -> outline -> face
      const alignOffset =
        layer.align === 'left' ? -widest / 2 : layer.align === 'right' ? widest / 2 : 0;

      // Cast drop shadow behind deepest layer
      if ((layer.shadowBlur || 0) > 0) {
        ctx.save();
        ctx.shadowColor = layer.shadowColor || 'rgba(0,0,0,0.6)';
        ctx.shadowBlur = layer.shadowBlur || 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = (layer.shadowOffsetY ?? 10) + extrudeDepth * 0.6;
        ctx.fillStyle = extrudeDepth > 0 ? extColor : layer.color;
        lines.forEach((line, idx) => {
          ctx.fillText(line, alignOffset + exStepX * extrudeDepth, startY + idx * lh + exStepY * extrudeDepth);
        });
        ctx.restore();
      }

      // 3D Extrusion stack
      if (extrudeDepth > 0) {
        ctx.fillStyle = extColor;
        for (let d = extrudeDepth; d >= 1; d--) {
          const lx = alignOffset + exStepX * d;
          lines.forEach((line, idx) => {
            ctx.fillText(line, lx, startY + idx * lh + exStepY * d);
          });
        }
      }

      // Glow aura on face
      const totalGlow = (layer.glowBlur || 0) + anim.glowBoost;
      if (totalGlow > 0) {
        ctx.save();
        ctx.shadowColor = layer.glowColor || layer.color;
        ctx.shadowBlur = totalGlow;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
        ctx.fillStyle = fillStyle;
        lines.forEach((line, idx) => {
          ctx.fillText(line, alignOffset, startY + idx * lh);
        });
        ctx.restore();
      }

      // Stroke / Outline
      if ((layer.strokeWidth || 0) > 0) {
        ctx.lineWidth = layer.strokeWidth || 0;
        ctx.strokeStyle = layer.strokeColor || '#000000';
        ctx.lineJoin = 'round';
        lines.forEach((line, idx) => {
          ctx.strokeText(line, alignOffset, startY + idx * lh);
        });
      }

      // Crisp Front Face
      ctx.fillStyle = fillStyle;
      lines.forEach((line, idx) => {
        ctx.fillText(line, alignOffset, startY + idx * lh);
      });
    } else if (layer.kind === 'ornament' && layer.ornament) {
      const ow = layer.width || 120;
      const oh = layer.height || 120;
      boxW = ow;
      boxH = oh;
      const extD = Math.round(layer.extrudeDepth || 0);
      if ((layer.glowBlur || 0) > 0) {
        ctx.shadowColor = layer.glowColor || layer.color;
        ctx.shadowBlur = layer.glowBlur || 0;
      }
      if (extD > 0) {
        ctx.save();
        ctx.translate(extD * 0.6, extD * 0.6);
        drawOrnamentVector(ctx, layer.ornament, ow, oh, layer.extrudeColor || '#1D1508');
        ctx.restore();
      }
      drawOrnamentVector(ctx, layer.ornament, ow, oh, layer.color);
    } else if (layer.kind === 'shape' && layer.shape) {
      const sw = layer.width || 300;
      const sh = layer.height || 180;
      boxW = sw;
      boxH = sh;
      if (layer.shape === 'card') {
        ctx.fillStyle = layer.color;
        roundRectPath(ctx, -sw / 2, -sh / 2, sw, sh, layer.backdropRadius ?? 28);
        ctx.fill();
        if ((layer.borderWidth || 0) > 0) {
          ctx.lineWidth = layer.borderWidth || 2;
          ctx.strokeStyle = layer.borderColor || '#E8C97E';
          ctx.stroke();
        }
      } else if (layer.shape === 'circle') {
        ctx.fillStyle = layer.color;
        ctx.beginPath();
        ctx.arc(0, 0, Math.min(sw, sh) / 2, 0, Math.PI * 2);
        ctx.fill();
      } else if (layer.shape === 'ring') {
        ctx.strokeStyle = layer.color;
        ctx.lineWidth = layer.borderWidth || 8;
        ctx.beginPath();
        ctx.arc(0, 0, Math.min(sw, sh) / 2, 0, Math.PI * 2);
        ctx.stroke();
      } else if (layer.shape === 'bar') {
        ctx.fillStyle = layer.color;
        roundRectPath(ctx, -sw / 2, -sh / 2, sw, sh, sh / 2);
        ctx.fill();
      } else if (layer.shape === 'glow') {
        const g = ctx.createRadialGradient(0, 0, 0, 0, 0, Math.max(sw, sh) / 2);
        g.addColorStop(0, layer.color);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(0, 0, Math.max(sw, sh) / 2, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (layer.kind === 'image' && layer.imageSrc) {
      const iw = layer.width || 280;
      const ih = layer.height || 280;
      boxW = iw;
      boxH = ih;
      const img = getImageElement(layer.imageSrc, onAssetLoad);
      if (img) {
        ctx.save();
        roundRectPath(ctx, -iw / 2, -ih / 2, iw, ih, layer.backdropRadius ?? 18);
        ctx.clip();
        ctx.drawImage(img, -iw / 2, -ih / 2, iw, ih);
        ctx.restore();
      }
    }

    ctx.restore();

    bounds.push({
      id: layer.id,
      x: cx - (boxW * layer.scale) / 2,
      y: cy - (boxH * layer.scale) / 2,
      w: boxW * layer.scale,
      h: boxH * layer.scale,
    });

    // Selection guide box (on-screen editor only)
    if (selectedLayerId && selectedLayerId === layer.id) {
      ctx.save();
      ctx.strokeStyle = '#55D6BE';
      ctx.lineWidth = 3;
      ctx.setLineDash([10, 7]);
      ctx.strokeRect(
        cx - (boxW * layer.scale) / 2 - 8,
        cy - (boxH * layer.scale) / 2 - 8,
        boxW * layer.scale + 16,
        boxH * layer.scale + 16
      );
      ctx.restore();
    }
  }

  ctx.restore();
  return bounds;
}
