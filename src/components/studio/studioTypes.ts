export type AspectRatioId = 'square' | 'story' | 'portrait' | 'landscape';

export interface AspectPreset {
  id: AspectRatioId;
  label: string;
  sub: string;
  width: number;
  height: number;
}

export type LayerKind = 'text' | 'ornament' | 'shape' | 'image';

export type OrnamentType =
  | 'crescent'
  | 'star8'
  | 'rosette'
  | 'lantern'
  | 'arch'
  | 'divider'
  | 'diamond'
  | 'sparkle'
  | 'bismillah'
  | 'dome';

export type ShapeType = 'card' | 'circle' | 'glow' | 'bar' | 'ring';

export type EntranceAnimation =
  | 'none'
  | 'fade'
  | 'fly-up'
  | 'fly-down'
  | 'fly-left'
  | 'fly-right'
  | 'fly-tl'
  | 'fly-tr'
  | 'fly-bl'
  | 'fly-br'
  | 'zoom-in'
  | 'zoom-out'
  | 'pop-snap'
  | 'bounce'
  | 'drop'
  | 'rise-soft'
  | 'elastic-scale'
  | 'spin-3d'
  | 'spin-in-left'
  | 'spin-in-right'
  | 'flip-x'
  | 'flip-y'
  | 'flip-coin'
  | 'tilt-in'
  | 'blur-reveal'
  | 'typewriter'
  | 'wipe-right'
  | 'wipe-left'
  | 'wipe-up'
  | 'wipe-down'
  | 'curtain-open'
  | 'slide-rubber'
  | 'glitch-in'
  | 'swirl-in'
  | 'spiral-zoom'
  | 'flash-in';

export type EmphasisAnimation =
  | 'none'
  | 'float'
  | 'float-wide'
  | 'hover-tilt'
  | 'pulse'
  | 'heartbeat'
  | 'breathe'
  | 'swing'
  | 'pendulum'
  | 'wobble'
  | 'shake-soft'
  | 'shimmer'
  | 'glow-pulse'
  | 'spin-slow'
  | 'spin-reverse'
  | 'orbit-sm'
  | 'figure8'
  | 'bounce-loop'
  | 'flash-blink'
  | 'jello'
  | 'tilt-rock'
  | 'flip-loop'
  | 'zoom-breathe'
  | 'wave-glide';

export type BackgroundMode = 'image' | 'gradient' | 'solid';
export type PatternStyle = 'none' | 'stars' | 'grid' | 'diamonds' | 'rings';
export type FrameStyle = 'none' | 'double' | 'corners' | 'arch' | 'minimal';
export type ParticleStyle = 'none' | 'gold-dust' | 'noor-orbs' | 'starlight' | 'bokeh';
export type BgMotion = 'none' | 'ken-burns' | 'drift';

export interface LayerAnimation {
  entrance: EntranceAnimation;
  emphasis: EmphasisAnimation;
  duration: number; // seconds 0.3 - 3.0
  delay: number; // seconds 0.0 - 4.0
}

export interface StudioLayer {
  id: string;
  kind: LayerKind;
  name: string;
  visible: boolean;
  locked: boolean;
  // Normalized center coordinates 0..1 on canvas
  x: number;
  y: number;
  rotation: number; // degrees
  scale: number; // 0.3..2.8
  opacity: number; // 0..1

  // Text-specific
  text?: string;
  isRtl?: boolean;
  fontFamily?: string;
  fontSize?: number; // px at 1080 base
  fontWeight?: 400 | 600 | 700;
  italic?: boolean;
  align?: 'left' | 'center' | 'right';
  letterSpacing?: number; // px
  lineHeight?: number; // multiplier e.g. 1.35
  maxWidthRatio?: number; // 0.2..0.95

  // Coloring
  color: string;
  useGradient?: boolean;
  gradientColor2?: string;
  gradientAngle?: number;

  // 3D & Surface FX
  extrudeDepth?: number; // 0..30 px
  extrudeAngle?: number; // degrees
  extrudeColor?: string;
  tiltX?: number; // -0.6..0.6 skew/perspective
  tiltY?: number; // -0.6..0.6 skew/perspective
  strokeWidth?: number; // 0..14 px
  strokeColor?: string;
  shadowBlur?: number; // 0..60 px
  shadowColor?: string;
  shadowOffsetY?: number; // -30..40
  glowBlur?: number; // 0..60 px
  glowColor?: string;

  // Text box / Glass pill backdrop
  backdropEnabled?: boolean;
  backdropColor?: string;
  backdropOpacity?: number;
  backdropPadding?: number;
  backdropRadius?: number;

  // Ornament / Shape / Image specific
  ornament?: OrnamentType;
  shape?: ShapeType;
  width?: number; // base px for shape/ornament/image
  height?: number; // base px
  borderWidth?: number;
  borderColor?: string;
  imageSrc?: string;

  // MS Word-style animation
  animation: LayerAnimation;
}

export interface StudioBackground {
  mode: BackgroundMode;
  solidColor: string;
  gradientId: string;
  customGrad1: string;
  customGrad2: string;
  gradAngle: number;
  imageId: string;
  customImageSrc?: string;
  overlayColor: string;
  overlayOpacity: number; // 0..0.9
  brightness: number; // 40..160
  contrast: number; // 50..160
  saturation: number; // 0..200
  blur: number; // 0..24
  vignette: number; // 0..1
  pattern: PatternStyle;
  patternOpacity: number; // 0..0.4
  motion: BgMotion;
}

export interface StudioScene {
  aspect: AspectRatioId;
  stageTiltX: number; // -22..22 degrees (CSS 3D viewport tilt)
  stageTiltY: number; // -22..22 degrees
  frame: FrameStyle;
  frameColor: string;
  frameOpacity: number;
  particles: ParticleStyle;
  particleColor: string;
  duration: number; // master loop seconds 3..8
  background: StudioBackground;
  layers: StudioLayer[];
}

export interface StudioTemplate {
  id: string;
  name: string;
  mood: string;
  previewBg: string;
  previewAccent: string;
  scene: StudioScene;
}
