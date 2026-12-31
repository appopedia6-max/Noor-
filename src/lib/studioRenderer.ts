import {
  SOCIAL_PRESETS,
  STUDIO_BACKGROUNDS,
  type StampId,
  type StudioConfig,
  type TextMaterial,
} from '../data/studioData';

function seededRand(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  const n = parseInt(full, 16);
  if (Number.isNaN(n)) return `rgba(255,255,255,${alpha})`;
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return `rgba(${r},${g},${b},${alpha})`;
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const trimmed = text.trim();
  if (!trimmed) return [];
  const rawLines = trimmed.split(/\r?\n/);
  const lines: string[] = [];

  for (const raw of rawLines) {
    const words = raw.split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      lines.push('');
      continue;
    }
    let current = words[0];
    for (let i = 1; i < words.length; i++) {
      const candidate = `${current} ${words[i]}`;
      if (ctx.measureText(candidate).width <= maxWidth) {
        current = candidate;
      } else {
        lines.push(current);
        current = words[i];
      }
    }
    lines.push(current);
  }
  return lines;
}

function createMaterialFill(
  ctx: CanvasRenderingContext2D,
  material: TextMaterial,
  solidColor: string,
  yTop: number,
  yBottom: number
): string | CanvasGradient {
  if (material === 'solid') return solidColor;
  const grad = ctx.createLinearGradient(0, yTop, 0, yBottom);
  switch (material) {
    case 'gold-24k':
      grad.addColorStop(0, '#FFF1C2');
      grad.addColorStop(0.28, '#E6C16B');
      grad.addColorStop(0.55, '#BA8D37');
      grad.addColorStop(0.78, '#F5DC9B');
      grad.addColorStop(1, '#9E7325');
      return grad;
    case 'rose-gold':
      grad.addColorStop(0, '#FFE4DB');
      grad.addColorStop(0.35, '#E4A898');
      grad.addColorStop(0.65, '#B67262');
      grad.addColorStop(1, '#F1C6B8');
      return grad;
    case 'silver-chrome':
      grad.addColorStop(0, '#FFFFFF');
      grad.addColorStop(0.32, '#D3D9DE');
      grad.addColorStop(0.52, '#8F99A2');
      grad.addColorStop(0.76, '#E8EDF2');
      grad.addColorStop(1, '#6C757E');
      return grad;
    case 'emerald-jade':
      grad.addColorStop(0, '#C8F5E8');
      grad.addColorStop(0.4, '#52B49F');
      grad.addColorStop(0.72, '#1D6A5F');
      grad.addColorStop(1, '#84DCC8');
      return grad;
    case 'pearl-ivory':
      grad.addColorStop(0, '#FFFFFF');
      grad.addColorStop(0.5, '#F2EFE6');
      grad.addColorStop(1, '#D3CBBB');
      return grad;
    case 'bronze-copper':
      grad.addColorStop(0, '#FAD6B4');
      grad.addColorStop(0.4, '#CE8B56');
      grad.addColorStop(0.7, '#8E5327');
      grad.addColorStop(1, '#E6AC7C');
      return grad;
  }
}

function drawEightPointStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  fill?: string,
  stroke?: string,
  lineWidth = 2
) {
  ctx.save();
  ctx.translate(cx, cy);
  for (let sq = 0; sq < 2; sq++) {
    ctx.save();
    ctx.rotate((sq * Math.PI) / 4);
    ctx.beginPath();
    const s = radius * 0.72;
    ctx.rect(-s, -s, s * 2, s * 2);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    }
    ctx.restore();
  }
  ctx.restore();
}

function drawPatternOverlay(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  config: StudioConfig
) {
  if (config.patternStyle === 'none' || config.patternOpacity <= 0) return;
  const alpha = config.patternOpacity / 100;
  ctx.save();
  ctx.strokeStyle = hexToRgba(config.frameColor, alpha);
  ctx.fillStyle = hexToRgba(config.frameColor, alpha);
  ctx.lineWidth = Math.max(1, width / 900);

  const step = Math.max(64, Math.round(Math.min(width, height) / 10));

  if (config.patternStyle === 'star-lattice') {
    for (let y = 0; y <= height + step; y += step) {
      for (let x = 0; x <= width + step; x += step) {
        drawEightPointStar(ctx, x, y, step * 0.34, undefined, ctx.strokeStyle, ctx.lineWidth);
      }
    }
  } else if (config.patternStyle === 'diamond') {
    for (let y = 0; y <= height + step; y += step) {
      for (let x = 0; x <= width + step; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, y - step / 2);
        ctx.lineTo(x + step / 2, y);
        ctx.lineTo(x, y + step / 2);
        ctx.lineTo(x - step / 2, y);
        ctx.closePath();
        ctx.stroke();
      }
    }
  } else if (config.patternStyle === 'honeycomb') {
    const r = step * 0.42;
    const dx = r * 1.5;
    const dy = r * Math.sqrt(3);
    for (let col = -1; col <= width / dx + 2; col++) {
      for (let row = -1; row <= height / dy + 2; row++) {
        const cx = col * dx;
        const cy = row * dy + (col % 2 === 0 ? 0 : dy / 2);
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
          const a = (Math.PI / 3) * i;
          const px = cx + r * Math.cos(a);
          const py = cy + r * Math.sin(a);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
      }
    }
  } else if (config.patternStyle === 'dots') {
    const dStep = step * 0.55;
    for (let y = dStep / 2; y < height; y += dStep) {
      for (let x = dStep / 2; x < width; x += dStep) {
        ctx.beginPath();
        ctx.arc(x, y, Math.max(1.5, width / 550), 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  ctx.restore();
}

function drawLightBeam(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  config: StudioConfig
) {
  if (config.lightBeam === 'none') return;
  ctx.save();
  ctx.globalCompositeOperation = 'screen';

  if (config.lightBeam === 'top') {
    const g = ctx.createRadialGradient(
      width * 0.5,
      -height * 0.1,
      10,
      width * 0.5,
      height * 0.18,
      Math.max(width, height) * 0.72
    );
    g.addColorStop(0, 'rgba(255, 232, 178, 0.34)');
    g.addColorStop(0.5, 'rgba(229, 198, 126, 0.1)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, width, height);
  } else if (config.lightBeam === 'left' || config.lightBeam === 'right') {
    const x0 = config.lightBeam === 'left' ? 0 : width;
    const x1 = config.lightBeam === 'left' ? width * 0.78 : width * 0.22;
    const g = ctx.createLinearGradient(x0, 0, x1, height * 0.9);
    g.addColorStop(0, 'rgba(255, 230, 170, 0.28)');
    g.addColorStop(0.45, 'rgba(255, 224, 150, 0.08)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, width, height);
  } else if (config.lightBeam === 'halo') {
    const g = ctx.createRadialGradient(
      width * 0.5,
      height * 0.5,
      10,
      width * 0.5,
      height * 0.5,
      Math.min(width, height) * 0.6
    );
    g.addColorStop(0, 'rgba(255, 235, 185, 0.28)');
    g.addColorStop(0.55, 'rgba(200, 170, 100, 0.08)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, width, height);
  }
  ctx.restore();
}

function drawParticles(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  config: StudioConfig
) {
  if (config.particleStyle === 'none' || config.particleDensity <= 0) return;
  const rand = seededRand(786 + config.particleDensity * 13);
  const count = Math.min(90, Math.round(config.particleDensity * 1.1));

  ctx.save();
  for (let i = 0; i < count; i++) {
    const x = rand() * width;
    const y = rand() * height;
    const s = 0.6 + rand() * 1.4;
    const alpha = 0.2 + rand() * 0.55;

    if (config.particleStyle === 'gold-dust') {
      const r = (Math.min(width, height) / 380) * s * 1.8;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r * 2.5);
      g.addColorStop(0, `rgba(255,235,180,${alpha})`);
      g.addColorStop(1, 'rgba(255,220,130,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r * 2.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (config.particleStyle === 'stars') {
      const r = (Math.min(width, height) / 260) * s * 2.2;
      ctx.fillStyle = `rgba(255,248,225,${alpha})`;
      ctx.beginPath();
      ctx.moveTo(x, y - r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.quadraticCurveTo(x, y, x, y + r);
      ctx.quadraticCurveTo(x, y, x - r, y);
      ctx.quadraticCurveTo(x, y, x, y - r);
      ctx.fill();
    } else if (config.particleStyle === 'bokeh') {
      const r = (Math.min(width, height) / 48) * s;
      ctx.fillStyle = `rgba(244,212,138,${alpha * 0.16})`;
      ctx.strokeStyle = `rgba(255,232,175,${alpha * 0.22})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (config.particleStyle === 'crescents') {
      const r = (Math.min(width, height) / 95) * s;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rand() * Math.PI * 2);
      ctx.fillStyle = `rgba(243,217,153,${alpha * 0.45})`;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0.3, Math.PI * 2 - 0.3);
      ctx.arc(r * 0.38, -r * 0.08, r * 0.8, Math.PI * 2 - 0.5, 0.5, true);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }
  ctx.restore();
}

function drawFrame(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  config: StudioConfig
) {
  if (config.frameStyle === 'none') return;
  const inset = Math.min(config.frameInset, Math.min(width, height) * 0.18);
  const x = inset;
  const y = inset;
  const w = width - inset * 2;
  const h = height - inset * 2;
  const color = hexToRgba(config.frameColor, config.frameOpacity / 100);

  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = config.frameThickness;

  if (config.frameStyle === 'single') {
    ctx.strokeRect(x, y, w, h);
  } else if (config.frameStyle === 'double') {
    ctx.strokeRect(x, y, w, h);
    const gap = Math.max(8, config.frameThickness * 3);
    ctx.lineWidth = Math.max(1, config.frameThickness * 0.5);
    ctx.strokeRect(x + gap, y + gap, w - gap * 2, h - gap * 2);
  } else if (config.frameStyle === 'dotted') {
    ctx.setLineDash([config.frameThickness * 2.5, config.frameThickness * 2]);
    ctx.strokeRect(x, y, w, h);
  } else if (config.frameStyle === 'gallery-mat') {
    ctx.fillStyle = hexToRgba(config.frameColor, (config.frameOpacity / 100) * 0.12);
    ctx.fillRect(0, 0, width, inset);
    ctx.fillRect(0, height - inset, width, inset);
    ctx.fillRect(0, inset, inset, height - inset * 2);
    ctx.fillRect(width - inset, inset, inset, height - inset * 2);
    ctx.strokeRect(x, y, w, h);
  } else if (config.frameStyle === 'corners') {
    ctx.strokeRect(x, y, w, h);
    const cLen = Math.min(60, Math.min(w, h) * 0.14);
    ctx.lineWidth = config.frameThickness * 1.3;
    const corners: [number, number, number, number][] = [
      [x, y, 1, 1],
      [x + w, y, -1, 1],
      [x, y + h, 1, -1],
      [x + w, y + h, -1, -1],
    ];
    for (const [cx, cy, dx, dy] of corners) {
      ctx.beginPath();
      ctx.moveTo(cx + dx * cLen, cy);
      ctx.lineTo(cx, cy);
      ctx.lineTo(cx, cy + dy * cLen);
      ctx.stroke();
      drawEightPointStar(ctx, cx + dx * 18, cy + dy * 18, 9, undefined, color, 1.5);
    }
  } else if (config.frameStyle === 'arch') {
    const archR = Math.min(w * 0.48, h * 0.42);
    ctx.beginPath();
    ctx.moveTo(x, y + h);
    ctx.lineTo(x, y + archR);
    ctx.quadraticCurveTo(x, y + archR * 0.25, x + w * 0.5, y);
    ctx.quadraticCurveTo(x + w, y + archR * 0.25, x + w, y + archR);
    ctx.lineTo(x + w, y + h);
    ctx.closePath();
    ctx.stroke();
  }
  ctx.restore();
}

function drawStamp(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  config: StudioConfig
) {
  if (config.stampId === 'none') return;
  const size = config.stampSize * (Math.min(width, height) / 720);
  const pad = Math.max(config.frameInset + size * 0.85, size * 0.9);

  let cx = width / 2;
  let cy = height / 2;

  switch (config.stampPosition) {
    case 'top-center':
      cx = width / 2;
      cy = pad;
      break;
    case 'top-left':
      cx = pad;
      cy = pad;
      break;
    case 'top-right':
      cx = width - pad;
      cy = pad;
      break;
    case 'bottom-left':
      cx = pad;
      cy = height - pad;
      break;
    case 'bottom-right':
      cx = width - pad;
      cy = height - pad;
      break;
    case 'bottom-center':
      cx = width / 2;
      cy = height - pad;
      break;
    case 'behind-text':
      cx = width / 2 + (config.textOffsetX / 100) * width;
      cy = height / 2 + (config.textOffsetY / 100) * height;
      break;
  }

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate((config.stampRotation * Math.PI) / 180);
  ctx.globalAlpha = config.stampOpacity / 100;
  const col = config.stampColor;
  ctx.strokeStyle = col;
  ctx.fillStyle = col;

  const drawCalligraphySeal = (text: string, fontScale = 0.42, doubleRing = true) => {
    const r = size * 0.56;
    ctx.lineWidth = Math.max(2, size * 0.032);
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.stroke();

    if (doubleRing) {
      ctx.lineWidth = Math.max(1, size * 0.014);
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.85, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Small 12-dot royal beading around seal
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * r * 0.925, Math.sin(a) * r * 0.925, Math.max(1.2, size * 0.016), 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.direction = 'rtl';
    ctx.font = `600 ${Math.round(size * fontScale)}px "Scheherazade New", "Amiri", serif`;
    ctx.fillText(text, 0, size * 0.04);
  };

  switch (config.stampId as StampId) {
    case 'allah-seal':
      drawCalligraphySeal('الله', 0.48);
      break;
    case 'muhammad-seal':
      drawCalligraphySeal('محمد ﷺ', 0.34);
      break;
    case 'bismillah-crest':
      drawCalligraphySeal('﷽', 0.38);
      break;
    case 'mashallah-stamp':
      drawCalligraphySeal('ما شاء الله', 0.24);
      break;
    case 'jumuah-stamp':
      drawCalligraphySeal('جمعة مباركة', 0.23);
      break;
    case 'ramadan-stamp':
      drawCalligraphySeal('رمضان كريم', 0.23);
      break;
    case 'eid-stamp':
      drawCalligraphySeal('عيد مبارك', 0.25);
      break;
    case 'star-8':
      drawEightPointStar(ctx, 0, 0, size * 0.56, undefined, col, Math.max(2, size * 0.032));
      drawEightPointStar(ctx, 0, 0, size * 0.36, undefined, col, Math.max(1.5, size * 0.02));
      break;
    case 'rub-el-hizb':
      drawEightPointStar(ctx, 0, 0, size * 0.56, undefined, col, Math.max(2.2, size * 0.035));
      ctx.beginPath();
      ctx.arc(0, 0, size * 0.14, 0, Math.PI * 2);
      ctx.fill();
      break;
    case 'crescent-star': {
      const r = size * 0.48;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0.45, Math.PI * 2 - 0.45);
      ctx.arc(r * 0.34, 0, r * 0.78, Math.PI * 2 - 0.65, 0.65, true);
      ctx.closePath();
      ctx.fill();
      drawEightPointStar(ctx, r * 0.56, -r * 0.12, r * 0.24, col);
      break;
    }
    case 'rosette': {
      const petals = 12;
      ctx.lineWidth = Math.max(1.5, size * 0.022);
      for (let i = 0; i < petals; i++) {
        ctx.save();
        ctx.rotate((i * Math.PI * 2) / petals);
        ctx.beginPath();
        ctx.ellipse(0, -size * 0.28, size * 0.11, size * 0.26, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      ctx.beginPath();
      ctx.arc(0, 0, size * 0.11, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'arch-crest': {
      const r = size * 0.48;
      ctx.lineWidth = Math.max(2, size * 0.03);
      ctx.beginPath();
      ctx.moveTo(-r * 0.85, r * 0.75);
      ctx.lineTo(-r * 0.85, -r * 0.1);
      ctx.quadraticCurveTo(-r * 0.85, -r * 0.75, 0, -r);
      ctx.quadraticCurveTo(r * 0.85, -r * 0.75, r * 0.85, -r * 0.1);
      ctx.lineTo(r * 0.85, r * 0.75);
      ctx.closePath();
      ctx.stroke();
      drawEightPointStar(ctx, 0, 0, r * 0.34, undefined, col, Math.max(1.5, size * 0.024));
      break;
    }
    case 'wax-seal': {
      const lobes = 16;
      ctx.beginPath();
      for (let i = 0; i < lobes * 2; i++) {
        const a = (i * Math.PI) / lobes;
        const rr = i % 2 === 0 ? size * 0.56 : size * 0.49;
        if (i === 0) ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
        else ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
      }
      ctx.closePath();
      ctx.fillStyle = hexToRgba(col, 0.22);
      ctx.fill();
      ctx.lineWidth = Math.max(1.5, size * 0.025);
      ctx.stroke();
      ctx.fillStyle = col;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.direction = 'rtl';
      ctx.font = `600 ${Math.round(size * 0.42)}px "Scheherazade New", "Amiri", serif`;
      ctx.fillText('نور', 0, size * 0.04);
      break;
    }
  }

  ctx.restore();
}

function draw3DTextBlock(
  ctx: CanvasRenderingContext2D,
  lines: string[],
  x: number,
  startY: number,
  lineHeight: number,
  font: string,
  direction: 'rtl' | 'ltr',
  material: TextMaterial,
  solidColor: string,
  config: StudioConfig,
  isPrimary: boolean
) {
  if (lines.length === 0) return;

  ctx.save();
  ctx.font = font;
  ctx.textAlign = config.textAlign;
  ctx.textBaseline = 'middle';
  ctx.direction = direction;

  const yTop = startY - lineHeight * 0.5;
  const yBottom = startY + (lines.length - 0.5) * lineHeight;

  const depth = isPrimary ? config.depth3D : Math.max(0, Math.round(config.depth3D * 0.35));
  const rad = (config.angle3D * Math.PI) / 180;
  const dx = Math.cos(rad);
  const dy = Math.sin(rad);

  // Subtle soft drop shadow beneath deepest layer
  if (config.shadowBlur > 0) {
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.68)';
    ctx.shadowBlur = config.shadowBlur;
    ctx.shadowOffsetX = dx * (depth + 4);
    ctx.shadowOffsetY = dy * (depth + 6);
    ctx.fillStyle = 'rgba(0,0,0,0.45)';
    lines.forEach((line, i) => {
      ctx.fillText(line, x, startY + i * lineHeight);
    });
    ctx.restore();
  }

  // Stepped 3D extrusion stack
  if (depth > 0) {
    const stepSize = isPrimary ? 1.15 : 0.85;
    for (let d = depth; d >= 1; d--) {
      const shade = 0.55 + 0.45 * (1 - d / (depth + 1));
      ctx.fillStyle = d === depth ? '#120D05' : hexToRgba(config.extrusionColor, Math.min(1, shade));
      lines.forEach((line, i) => {
        ctx.fillText(line, x + dx * d * stepSize, startY + i * lineHeight + dy * d * stepSize);
      });
    }
  }

  // Optional outer glow
  if (config.glowIntensity > 0) {
    ctx.save();
    ctx.shadowColor = hexToRgba(config.glowColor, isPrimary ? 0.65 : 0.32);
    ctx.shadowBlur = config.glowIntensity * (isPrimary ? 1.2 : 0.6);
    ctx.fillStyle = createMaterialFill(ctx, material, solidColor, yTop, yBottom);
    lines.forEach((line, i) => {
      ctx.fillText(line, x, startY + i * lineHeight);
    });
    ctx.restore();
  }

  // Optional stroke outline
  if (config.strokeWidth > 0 && isPrimary) {
    ctx.lineJoin = 'round';
    ctx.miterLimit = 2;
    ctx.strokeStyle = config.strokeColor;
    ctx.lineWidth = config.strokeWidth * 2;
    lines.forEach((line, i) => {
      ctx.strokeText(line, x, startY + i * lineHeight);
    });
  }

  // Crisp front metallic/solid face
  ctx.fillStyle = createMaterialFill(ctx, material, solidColor, yTop, yBottom);
  lines.forEach((line, i) => {
    ctx.fillText(line, x, startY + i * lineHeight);
  });

  ctx.restore();
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

const imageCache = new Map<string, HTMLImageElement>();

export function loadStudioImage(src: string): Promise<HTMLImageElement> {
  const existing = imageCache.get(src);
  if (existing && existing.complete) return Promise.resolve(existing);

  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      imageCache.set(src, img);
      resolve(img);
    };
    img.onerror = reject;
    img.src = src;
  });
}

export async function renderStudioCanvas(
  canvas: HTMLCanvasElement,
  config: StudioConfig,
  scaleOverride?: number
): Promise<void> {
  const preset = SOCIAL_PRESETS.find((p) => p.id === config.presetId) ?? SOCIAL_PRESETS[0];
  const scale = scaleOverride ?? 1;
  const width = preset.width * scale;
  const height = preset.height * scale;

  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.save();
  ctx.scale(scale, scale);

  const w = preset.width;
  const h = preset.height;
  const unit = Math.min(w, h) / 720;

  // 1. Background
  const bg = STUDIO_BACKGROUNDS.find((b) => b.id === config.backgroundId) ?? STUDIO_BACKGROUNDS[0];
  if (bg.kind === 'photo' && bg.imageSrc) {
    try {
      const img = await loadStudioImage(bg.imageSrc);
      ctx.save();
      const filterParts = [
        config.bgBlur > 0 ? `blur(${config.bgBlur * unit}px)` : '',
        `brightness(${config.bgBrightness}%)`,
        `contrast(${config.bgContrast}%)`,
        `saturate(${config.bgSaturation}%)`,
      ].filter(Boolean);
      ctx.filter = filterParts.join(' ');

      const coverScale = Math.max(w / img.width, h / img.height) * (config.bgZoom / 100);
      const drawW = img.width * coverScale;
      const drawH = img.height * coverScale;
      const panX = (config.bgPanX / 100) * (drawW * 0.45);
      const panY = (config.bgPanY / 100) * (drawH * 0.45);

      ctx.translate(w / 2, h / 2);
      if (config.bgFlipX) ctx.scale(-1, 1);
      ctx.drawImage(img, -drawW / 2 + panX, -drawH / 2 + panY, drawW, drawH);
      ctx.restore();
    } catch {
      const fallback = ctx.createLinearGradient(0, 0, w, h);
      fallback.addColorStop(0, '#0B1F19');
      fallback.addColorStop(1, '#1A4035');
      ctx.fillStyle = fallback;
      ctx.fillRect(0, 0, w, h);
    }
  } else {
    const [c0, c1, c2] = bg.gradient ?? ['#07120E', '#113026', '#1D4D40'];
    const rad = ((bg.angle ?? 135) * Math.PI) / 180;
    const x1 = w / 2 - Math.cos(rad) * w * 0.6;
    const y1 = h / 2 - Math.sin(rad) * h * 0.6;
    const x2 = w / 2 + Math.cos(rad) * w * 0.6;
    const y2 = h / 2 + Math.sin(rad) * h * 0.6;
    const grad = ctx.createLinearGradient(x1, y1, x2, y2);
    grad.addColorStop(0, c0);
    grad.addColorStop(0.5, c1);
    grad.addColorStop(1, c2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
  }

  // Color temperature wash
  if (config.bgTemp !== 0) {
    ctx.save();
    ctx.fillStyle =
      config.bgTemp > 0
        ? `rgba(255,180,90,${(config.bgTemp / 100) * 0.35})`
        : `rgba(80,170,255,${(Math.abs(config.bgTemp) / 100) * 0.32})`;
    ctx.globalCompositeOperation = 'soft-light';
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  }

  // 2. Contrast Scrim & Gradient Overlay
  if (config.scrimOpacity > 0) {
    const op = config.scrimOpacity / 100;
    if (config.overlayStyle === 'dark') {
      ctx.fillStyle = `rgba(0,0,0,${op})`;
      ctx.fillRect(0, 0, w, h);
    } else if (config.overlayStyle === 'emerald') {
      ctx.fillStyle = hexToRgba(config.overlayTint || '#0A2921', op);
      ctx.fillRect(0, 0, w, h);
    } else if (config.overlayStyle === 'gold-dusk') {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, `rgba(18,12,5,${op * 0.85})`);
      g.addColorStop(0.5, `rgba(130,90,30,${op * 0.45})`);
      g.addColorStop(1, `rgba(12,9,4,${op})`);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    } else if (config.overlayStyle === 'vignette') {
      const g = ctx.createRadialGradient(
        w / 2,
        h / 2,
        Math.min(w, h) * 0.12,
        w / 2,
        h / 2,
        Math.max(w, h) * 0.72
      );
      g.addColorStop(0, `rgba(0,0,0,${op * 0.45})`);
      g.addColorStop(1, `rgba(0,0,0,${Math.min(0.92, op * 1.4)})`);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    } else if (config.overlayStyle === 'bottom-fade') {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, `rgba(0,0,0,${op * 0.25})`);
      g.addColorStop(0.55, `rgba(0,0,0,${op * 0.65})`);
      g.addColorStop(1, `rgba(0,0,0,${Math.min(0.95, op * 1.35)})`);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    }
  }

  // 3. Geometric tile pattern
  drawPatternOverlay(ctx, w, h, config);

  // 4. Volumetric light beam
  drawLightBeam(ctx, w, h, config);

  // 5. Atmospheric particles
  drawParticles(ctx, w, h, config);

  // 6. Stamp behind text if selected
  if (config.stampPosition === 'behind-text') {
    drawStamp(ctx, w, h, config);
  }

  // 7. Compute Text Layout
  const maxTextWidth = w * 0.76;
  const cx = w / 2 + (config.textOffsetX / 100) * w;
  const cy = h / 2 + (config.textOffsetY / 100) * h;

  const arabicPx = Math.round(config.arabicSize * unit);
  const urduPx = Math.round(config.urduSize * unit);
  const englishPx = Math.round(config.englishSize * unit);
  const refPx = Math.max(15, Math.round(20 * unit));

  const arabicFontSpec = `700 ${arabicPx}px ${config.arabicFont}`;
  const urduFontSpec = `500 ${urduPx}px ${config.urduFont}`;
  const englishFontSpec = `500 ${englishPx}px ${config.englishFont}`;
  const refFontSpec = `600 ${refPx}px "DM Sans", system-ui, sans-serif`;

  ctx.font = arabicFontSpec;
  const arabicLines = config.showArabic ? wrapText(ctx, config.arabicText, maxTextWidth) : [];
  ctx.font = urduFontSpec;
  const urduLines = config.showUrdu ? wrapText(ctx, config.urduText, maxTextWidth) : [];
  ctx.font = englishFontSpec;
  const englishLines = config.showEnglish ? wrapText(ctx, config.englishText, maxTextWidth) : [];
  const hasRef = config.showReference && config.referenceText.trim().length > 0;

  const arabicLH = arabicPx * config.lineSpacing * 1.15;
  const urduLH = urduPx * Math.max(1.85, config.lineSpacing * 1.38);
  const englishLH = englishPx * config.lineSpacing * 1.12;
  const blockGap = Math.round(22 * unit);

  const totalH =
    (arabicLines.length > 0 ? arabicLines.length * arabicLH + blockGap : 0) +
    (urduLines.length > 0 ? urduLines.length * urduLH + blockGap * 0.7 : 0) +
    (englishLines.length > 0 ? englishLines.length * englishLH + blockGap * 0.7 : 0) +
    (hasRef ? refPx * 1.8 : 0);

  // 8. Optional Glass Calligraphy Panel behind text
  if (config.glassPanel !== 'none' && totalH > 0) {
    const padX = Math.max(44 * unit, w * 0.055);
    const padY = Math.max(36 * unit, h * 0.05);
    const panelW = Math.min(w - config.frameInset * 2 - 20, maxTextWidth + padX * 2);
    const panelH = Math.min(h - config.frameInset * 2 - 20, totalH + padY * 2);
    const px = cx - panelW / 2;
    const py = cy - panelH / 2;

    ctx.save();
    drawRoundedRect(ctx, px, py, panelW, panelH, config.glassRadius * unit);
    const op = config.glassOpacity / 100;
    if (config.glassPanel === 'frosted') {
      ctx.fillStyle = `rgba(255,255,255,${op * 0.42})`;
      ctx.strokeStyle = `rgba(255,255,255,${Math.min(0.7, op + 0.15)})`;
    } else if (config.glassPanel === 'dark-smoked') {
      ctx.fillStyle = `rgba(6,16,13,${op * 1.2})`;
      ctx.strokeStyle = hexToRgba(config.frameColor, Math.min(0.65, op + 0.12));
    } else {
      ctx.fillStyle = `rgba(248,245,238,${op * 1.2})`;
      ctx.strokeStyle = hexToRgba(config.frameColor, Math.min(0.7, op + 0.15));
    }
    ctx.fill();
    ctx.lineWidth = Math.max(1.2, 1.8 * unit);
    ctx.stroke();
    ctx.restore();
  }

  // 9. Apply simulated 3D perspective tilt on the text layer
  ctx.save();
  ctx.translate(cx, cy);
  const scaleX = Math.cos((config.tiltY * Math.PI) / 180);
  const scaleY = Math.cos((config.tiltX * Math.PI) / 180);
  const skewY = Math.sin((config.tiltY * Math.PI) / 180) * 0.18;
  const skewX = Math.sin((config.tiltX * Math.PI) / 180) * 0.18;
  ctx.transform(scaleX, skewY, skewX, scaleY, 0, 0);

  let anchorX = 0;
  if (config.textAlign === 'left') anchorX = -maxTextWidth / 2;
  else if (config.textAlign === 'right') anchorX = maxTextWidth / 2;

  let cursorY = -totalH / 2;

  if (arabicLines.length > 0) {
    draw3DTextBlock(
      ctx,
      arabicLines,
      anchorX,
      cursorY + arabicLH / 2,
      arabicLH,
      arabicFontSpec,
      'rtl',
      config.textMaterial,
      config.primaryColor,
      config,
      true
    );
    cursorY += arabicLines.length * arabicLH + blockGap;
  }

  // Subtle decorative divider line between Arabic & translation
  if (arabicLines.length > 0 && (urduLines.length > 0 || englishLines.length > 0)) {
    const divY = cursorY - blockGap * 0.65;
    ctx.save();
    ctx.strokeStyle = hexToRgba(config.frameColor, 0.58);
    ctx.lineWidth = Math.max(1, 1.4 * unit);
    const halfLine = Math.min(120 * unit, w * 0.16);
    ctx.beginPath();
    ctx.moveTo(-halfLine, divY);
    ctx.lineTo(-10 * unit, divY);
    ctx.moveTo(10 * unit, divY);
    ctx.lineTo(halfLine, divY);
    ctx.stroke();
    drawEightPointStar(ctx, 0, divY, 5.5 * unit, config.frameColor);
    ctx.restore();
  }

  if (urduLines.length > 0) {
    draw3DTextBlock(
      ctx,
      urduLines,
      anchorX,
      cursorY + urduLH / 2,
      urduLH,
      urduFontSpec,
      'rtl',
      'solid',
      config.secondaryColor,
      config,
      false
    );
    cursorY += urduLines.length * urduLH + blockGap * 0.7;
  }

  if (englishLines.length > 0) {
    draw3DTextBlock(
      ctx,
      englishLines,
      anchorX,
      cursorY + englishLH / 2,
      englishLH,
      englishFontSpec,
      'ltr',
      'solid',
      config.secondaryColor,
      config,
      false
    );
    cursorY += englishLines.length * englishLH + blockGap * 0.7;
  }

  if (hasRef) {
    ctx.save();
    ctx.font = refFontSpec;
    ctx.textAlign = config.textAlign;
    ctx.textBaseline = 'middle';
    ctx.direction = 'ltr';
    ctx.fillStyle = hexToRgba(config.frameColor, 0.9);
    ctx.fillText(config.referenceText.trim(), anchorX, cursorY + refPx * 0.6);
    ctx.restore();
  }

  ctx.restore();

  // 10. Ornate Border / Frame
  drawFrame(ctx, w, h, config);

  // 11. Foreground Stamp / Chap
  if (config.stampPosition !== 'behind-text') {
    drawStamp(ctx, w, h, config);
  }

  // 12. Optional quiet Noor watermark
  if (config.showWatermark) {
    ctx.save();
    const wmPx = Math.max(13, Math.round(16 * unit));
    ctx.font = `italic 600 ${wmPx}px "Playfair Display", Georgia, serif`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'bottom';
    ctx.fillStyle = hexToRgba(config.secondaryColor, 0.55);
    const edge = Math.max(config.frameInset + 14 * unit, 24 * unit);
    ctx.fillText('Noor · noor-phi-virid.vercel.app', w - edge, h - edge + 2 * unit);
    ctx.restore();
  }

  ctx.restore();
}
