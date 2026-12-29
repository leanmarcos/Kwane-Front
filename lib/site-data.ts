export const COLORS = {
  ink: '#08090A',
  matte: '#777777',
  silver: '#C4C4C4',
  paper: '#FAFAFA',
  duck: '#FFE000',
} as const

const TRANSPARENT_PIXEL =
  'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'

export const BRAND = {
  name: 'Kwane',
  fullName: 'Kwane Inc.',
  tagline: 'Optics for the once-in-a-lifetime.',
  email: 'studio@vantaoptics.com',
  phone: '+27 21 001 0480',
  phoneHref: '+27210010480',
  hours: 'Mon–Fri, 08:30–17:30 SAST',
  studios: [
    {
      city: 'Cape Town',
      address: 'Studio 4, Silo District, V&A Waterfront, 8001',
      role: 'Design & assembly',
    },
    {
      city: 'Oslo',
      address: 'Storgata 12, 0155 Oslo',
      role: 'Field testing & repairs',
    },
  ],
} as const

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
    mobileColor: COLORS.ink,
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
    mobileColor: COLORS.silver,
    imageScale: 1.04,
  },{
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
    mobileColor: COLORS.duck,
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
    mobileColor: COLORS.paper,
    imageScale: 1.06,
  },
  {
    id: 'we-build-it',
    title: 'WE BUILD IT.',
    mobileTitle: 'WE BUILD IT.',
    copy: '',
    image: '/images/light.jpg',
    alt: '',
    background: COLORS.ink,
    color: COLORS.duck,
    mobileColor: COLORS.ink,
    hideImage: false,
    titleScale: 0.9,
    final: true,
  },
]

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
    name: 'VANTA POV 01',
    badge: 'Wearable',
    tagline: 'Your eyes, with a better memory.',
    description:
      "A featherweight 4K/120 POV camera with a 210° sapphire lens, 10-bit colour and a battery that outlasts the day. Clip it on, forget it's there, bring back the whole thing.",
    price: '$649',
    image: '/images/product-pov.webp',
    alt: 'VANTA POV 01, a compact matte black POV camera with a yellow lens ring',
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
    name: 'VANTA FIELD 8K',
    badge: 'Flagship',
    tagline: "For the shots that won't wait.",
    description:
      'A sealed full-frame 8K cinema body with internal ND, 16 stops of latitude and lock-on autofocus that keeps its grip through dust, spray and a full sprint.',
    price: '$3,890',
    image: '/images/product-field.webp',
    alt: 'VANTA FIELD 8K, a matte black cinema camera with a large prime lens',
    specs: [
      { label: 'Sensor', value: 'Full-frame 8K' },
      { label: 'Latitude', value: '16 stops' },
      { label: 'ND', value: 'Internal 0–6 stops' },
      { label: 'Audio', value: '32-bit float' },
      { label: 'Mount', value: 'VANTA V' },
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
    name: 'VANTA DEEP 200',
    badge: 'First light',
    tagline: 'The universe, sharp enough to keep.',
    description:
      'A 200 mm apochromatic telescope with a built-in star tracker, automatic alignment and a night-mode display that turns first light into a picture worth sending.',
    price: '$1,290',
    image: '/images/product-deep.webp',
    alt: 'VANTA DEEP 200, a black smart telescope with a yellow accent on a tripod',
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

export type Testimonial = {
  quote: string
  name: string
  role: string
  place: string
  product: string
  image: string
  alt: string
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "The herd came out of the dust at sixty an hour. The FIELD held focus and I came home with the frame I'd been chasing for six years.",
    name: 'Amara Okafor',
    role: 'Wildlife cinematographer',
    place: 'Maasai Mara, Kenya',
    product: 'Shot on VANTA FIELD 8K',
    image: '/images/portrait-amara.webp',
    alt: 'Black-and-white portrait of Amara Okafor in the savanna',
  },
  {
    quote:
      'Nine nights at −28°C. The POV started every morning without a complaint. The footage of the ice opening at sunrise still stops rooms.',
    name: 'Jonas Lindqvist',
    role: 'Arctic expedition guide',
    place: 'Tromsø, Norway',
    product: 'Shot on VANTA POV 01',
    image: '/images/portrait-jonas.webp',
    alt: 'Black-and-white portrait of Jonas Lindqvist in a frost-covered parka',
  },
  {
    quote:
      "I had DEEP aligned on a dark ridge in under four minutes. My first night out, I captured a nebula I'd only ever seen in other people's pictures.",
    name: 'Sofía Herrera',
    role: 'Astro photographer',
    place: 'Atacama Desert, Chile',
    product: 'Shot on VANTA DEEP 200',
    image: '/images/portrait-sofia.webp',
    alt: 'Black-and-white portrait of Sofía Herrera with an observatory behind her',
  },
  {
    quote:
      "Salt, spray, six hours in the impact zone. I've drowned better-known cameras. The FIELD came out of the water and kept rolling.",
    name: 'Marcus Chen',
    role: 'Surf filmmaker',
    place: 'Oahu, Hawaiʻi',
    product: 'Shot on VANTA FIELD 8K',
    image: '/images/portrait-marcus.webp',
    alt: 'Black-and-white portrait of Marcus Chen on a beach',
  },
]

export type Reason = {
  icon: 'droplets' | 'aperture' | 'wrench'
  title: string
  body: string
  proof: string
}

export const REASONS: Reason[] = [
  {
    icon: 'droplets',
    title: 'Sealed, not shielded.',
    body: 'Every body is pressure-tested to 12 metres and frozen to −30°C before it earns a serial number. Dust, salt and spray stay outside, where they belong.',
    proof: 'IP68 · −30°C to 55°C · 12 m',
  },
  {
    icon: 'aperture',
    title: 'Glass that earns its keep.',
    body: 'We grind our own apochromatic elements and coat them in-house. Eight layers, sapphire outer glass and a 72-hour burn-in on every sensor.',
    proof: 'Sapphire optics · 8-layer coating',
  },
  {
    icon: 'wrench',
    title: 'Ours for the long haul.',
    body: "Five-year warranty, repairs instead of replacements, and firmware for as long as we're in business. Send it in; we send it back ready for the next trip.",
    proof: '5-year warranty · 48-hour repairs',
  },
]

export const FIELD_STATS = [
  { value: '72 h', label: 'Burn-in test on every body' },
  { value: '100%', label: 'Assembled in our own studio' },
  { value: '38', label: 'Countries in the field' },
  { value: '5 yr', label: 'Warranty, standard' },
]

export const TICKER_ITEMS = [
  'Cameras',
  'POV systems',
  'Telescopes',
  'Field-tested',
  '5-year warranty',
  'Repairs, not replacements',
  'Ships worldwide',
]

export const emailHref = (subject: string, body?: string) => {
  const params = new URLSearchParams({ subject })
  if (body) params.set('body', body)
  return `mailto:${BRAND.email}?${params.toString()}`
}
