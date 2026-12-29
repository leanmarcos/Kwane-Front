import { BRAND } from '@/lib/site-data'

export type Product = {
  id: string
  line: string
  name: string
  badge: string
  tagline: string
  description: string
  price: string
  image: string
  alt: string
  specs: { label: string; value: string }[]
  features: string[]
}

export const PRODUCTS: Product[] = [
  {
    id: 'pov-01',
    line: 'POV 01',
    name: `${BRAND.name} POV 01`,
    badge: 'Wearable',
    tagline: 'Your eyes, with a better memory.',
    description:
      "A featherweight 4K/120 POV camera with a 210° sapphire lens, 10-bit colour and a battery that outlasts the day. Clip it on, forget it's there, bring back the whole thing.",
    price: '$649',
    image: '/images/product-pov.webp',
    alt: `${BRAND.name} POV 01, a compact matte black POV camera with a yellow lens ring`,
    specs: [
      { label: 'Sensor', value: '1/1.3" CMOS' },
      { label: 'Video', value: '4K/120 · 10-bit' },
      { label: 'Lens', value: '210° f/2.0 sapphire' },
      { label: 'Battery', value: '4.5 hrs continuous' },
      { label: 'Water', value: 'IP68 · 12 m sealed' },
      { label: 'Weight', value: '126 g' },
    ],
    features: [
      'Voice wake in 0.2 seconds',
      'Magnetic field mount with three pivots',
      'Dual mics with automatic wind cut',
      'Salt-water sealed to 12 metres',
    ],
  },
  {
    id: 'field-8k',
    line: 'FIELD 8K',
    name: `${BRAND.name} FIELD 8K`,
    badge: 'Flagship',
    tagline: "For the shots that won't wait.",
    description:
      'A sealed full-frame 8K cinema body with internal ND, 16 stops of latitude and lock-on autofocus that keeps its grip through dust, spray and a full sprint.',
    price: '$3,890',
    image: '/images/product-field.webp',
    alt: `${BRAND.name} FIELD 8K, a matte black cinema camera with a large prime lens`,
    specs: [
      { label: 'Sensor', value: 'Full-frame 8K' },
      { label: 'Latitude', value: '16 stops' },
      { label: 'ND', value: 'Internal 0–6 stops' },
      { label: 'Audio', value: '32-bit float' },
      { label: 'Mount', value: `${BRAND.name} V` },
      { label: 'Weight', value: '890 g sealed' },
    ],
    features: [
      '8K/60 internal RAW',
      'Lock-on eye and subject autofocus',
      'Dual CFexpress slots',
      'Tool-free cage points',
    ],
  },
  {
    id: 'deep-200',
    line: 'DEEP 200',
    name: `${BRAND.name} DEEP 200`,
    badge: 'First light',
    tagline: 'The universe, sharp enough to keep.',
    description:
      'A 200 mm apochromatic telescope with a built-in star tracker, automatic alignment and a night-mode display that turns first light into a picture worth sending.',
    price: '$1,290',
    image: '/images/product-deep.webp',
    alt: `${BRAND.name} DEEP 200, a black smart telescope with a yellow accent on a tripod`,
    specs: [
      { label: 'Aperture', value: '200 mm APO' },
      { label: 'Focal', value: '1,200 mm f/6' },
      { label: 'Mount', value: 'Motorised GoTo' },
      { label: 'Capture', value: '6K stacked stills' },
      { label: 'Battery', value: '9 hrs' },
      { label: 'Weight', value: '8.4 kg' },
    ],
    features: [
      'Automatic three-star alignment',
      'Dual-band nebula filter built in',
      'Heated dew shield',
      'Tripod and field case included',
    ],
  },
]
