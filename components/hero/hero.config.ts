import type { DepthCarouselProps } from './depth-carousel/depth-carousel'
import type { LiquidDragProps } from './liquid-drag/liquid-drag'

// Hero look and behavior.
// Slide copy, photos and colors live in SLIDES (lib/site-data.ts).

/** Photo darkening on desktop and mobile: 0 = original photo, 1 = black. */
export const IMAGE_DIM = 0.4

/** Desktop carousel (900px and up). */
export const LIQUID_DRAG_CONFIG = {
  /** Size of every title; shrinks automatically if the widest one does not fit. */
  titleSize: 0.85,
  /** Vertical title position: 0 = top, 0.5 = center, 1 = bottom. */
  titleY: 0.5,
  /** Title position on slides with titleScale below 1 (the final one, which leaves room for the button). */
  raisedTitleY: 0.36,
  imageDim: IMAGE_DIM,
  fontWeight: 400,

  /** Slide transition length, in seconds. */
  duration: 0.9,
  dragSensitivity: 1,

  // Liquid effect strength: 0 turns it off.
  /** Image warping. */
  distortion: 1,
  /** Color fringing along the edge. */
  dispersion: 1,
  /** Edge highlight. */
  shine: 1,

  draggable: true,
  keyboard: true,
  showArrows: true,
  loop: true,
  /** Pixel density cap: lower it to improve performance. */
  maxDpr: 2,
} satisfies Partial<LiquidDragProps>

/** Mobile carousel (below 900px). Card size is computed in hero-carousel.tsx. */
export const DEPTH_CAROUSEL_CONFIG = {
  /** Card corner radius, in px. */
  radius: 20,
  imageDim: IMAGE_DIM,

  /** Distance between cards along the depth axis, in px. */
  depth: 180,
  /** Horizontal gap between cards, in px. */
  spread: 44,
  /** Rotation of the cards behind, in degrees. */
  tilt: 24,
  tiltDirection: 'right',
  perspective: 1100,
  visibleCards: 3,
  /** How much each card darkens as it recedes. */
  falloff: 0.24,
  /** Maximum blur of the cards behind, in px. */
  blur: 3,

  /** Slide transition length, in milliseconds. */
  duration: 650,
  loop: true,
  autoplay: false,
  showControls: true,
  showIndicators: true,
} satisfies Partial<DepthCarouselProps>
