import { COLORS } from '@/lib/site-data'
import type { DepthCarouselProps } from './depth-carousel/depth-carousel'
import type { LiquidDragProps } from './liquid-drag/liquid-drag'

// Everything configurable in the hero: slides, look and behavior.

export type Slide = {
  id: string
  title: string
  mobileTitle: string
  copy: string
  image: string
  alt: string
  background: string
  color: string
  mobileColor: string
  imageScale?: number
  titleScale?: number
  hideImage?: boolean
  final?: boolean
}

/** Copy, photos and colors, shared by the desktop and mobile carousels. */
export const SLIDES: Slide[] = [
  {
    id: 'the-look',
    title: "WE KNOW WHAT YOU'RE LOOKING FOR.",
    mobileTitle: "WE KNOW\nWHAT YOU'RE\nLOOKING FOR.",
    copy: 'Cameras, POV systems and telescopes for the things you only see once.',
    image: '/images/slide-hook.webp',
    alt: 'Macro photograph of an eye reflecting a golden savanna and a camera lens',
    background: COLORS.ink,
    color: COLORS.paper,
    mobileColor: COLORS.paper,
    imageScale: 1.04,
  },
  {
    id: 'action',
    title: 'ACTION.',
    mobileTitle: 'ACTION.',
    copy: 'The seconds other cameras sleep through.',
    image: '/images/lioninsavanna.jpg',
    alt: 'A cheetah at full sprint across the Maasai Mara at golden hour',
    background: COLORS.ink,
    color: COLORS.duck,
    mobileColor: COLORS.duck,
    imageScale: 1,
  },
  {
    id: 'creating-memories',
    title: 'CREATING MEMORIES.',
    mobileTitle: 'CREATING\nMEMORIES.',
    copy: 'Go further than the postcard.',
    image: '/images/wheel.jpg',
    alt: 'A hiker in yellow standing before a huge glacier and waterfall in Norway',
    background: COLORS.matte,
    color: COLORS.duck,
    mobileColor: COLORS.duck,
    imageScale: 1.04,
  },
  {
    id: 'saving-memories',
    title: 'SAVING MEMORIES.',
    mobileTitle: 'SAVING\nMEMORIES.',
    copy: "For the days you'll want back.",
    image: '/images/running.jpg',
    alt: 'Weathered hands holding a faded photograph of a couple by the sea',
    background: COLORS.silver,
    color: COLORS.paper,
    mobileColor: COLORS.paper,
    imageScale: 1.03,
  },
  {
    id: 'new-world',
    title: 'DISCOVERING A NEW WORLD.',
    mobileTitle: 'DISCOVERING\nA NEW WORLD.',
    copy: 'The sky is the next frontier. We brought a lens.',
    image: '/images/telescope.jpg',
    alt: 'A white observatory beneath the Milky Way in the Atacama desert',
    background: COLORS.paper,
    color: COLORS.duck,
    mobileColor: COLORS.duck,
    imageScale: 1.02,
  },
  {
    id: 'perspectives',
    title: 'CHANGE PERSPECTIVES.',
    mobileTitle: 'CHANGE\nPERSPECTIVES.',
    copy: "The same world, from somewhere you've never stood.",
    image: '/images/perspective.jpg',
    alt: 'Top-down aerial view of a tiny yellow kayak on a black sand beach',
    background: COLORS.duck,
    color: COLORS.paper,
    mobileColor: COLORS.paper,
    imageScale: 1.05,
  },
  {
    id: 'living',
    title: 'LIVING.',
    mobileTitle: 'LIVING.',
    copy: 'Put it all down. Then pick it back up.',
    image: '/images/seaguls.jpg',
    alt: 'A lone person in a small wooden boat on still water at sunset',
    background: COLORS.ink,
    color: COLORS.duck,
    mobileColor: COLORS.duck,
    imageScale: 1.06,
  },
  {
    id: 'we-build-it',
    title: 'WE BUILD IT.',
    mobileTitle: 'WE BUILD IT.',
    copy: '',
    image: '/images/ascii.png',
    alt: '',
    background: COLORS.ink,
    color: COLORS.duck,
    mobileColor: COLORS.duck,
    hideImage: false,
    titleScale: 0.9,
    final: true,
  },
]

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
