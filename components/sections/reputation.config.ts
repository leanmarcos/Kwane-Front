import { BRAND } from '@/lib/site-data'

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
    product: `Shot on ${BRAND.name} FIELD 8K`,
    image: '/images/portrait-amara.webp',
    alt: 'Black-and-white portrait of Amara Okafor in the savanna',
  },
  {
    quote:
      'Nine nights at −28°C. The POV started every morning without a complaint. The footage of the ice opening at sunrise still stops rooms.',
    name: 'Jonas Lindqvist',
    role: 'Arctic expedition guide',
    place: 'Tromsø, Norway',
    product: `Shot on ${BRAND.name} POV 01`,
    image: '/images/portrait-jonas.webp',
    alt: 'Black-and-white portrait of Jonas Lindqvist in a frost-covered parka',
  },
  {
    quote:
      "I had DEEP aligned on a dark ridge in under four minutes. My first night out, I captured a nebula I'd only ever seen in other people's pictures.",
    name: 'Sofía Herrera',
    role: 'Astro photographer',
    place: 'Atacama Desert, Chile',
    product: `Shot on ${BRAND.name} DEEP 200`,
    image: '/images/portrait-sofia.webp',
    alt: 'Black-and-white portrait of Sofía Herrera with an observatory behind her',
  },
  {
    quote:
      "Salt, spray, six hours in the impact zone. I've drowned better-known cameras. The FIELD came out of the water and kept rolling.",
    name: 'Marcus Chen',
    role: 'Surf filmmaker',
    place: 'Oahu, Hawaiʻi',
    product: `Shot on ${BRAND.name} FIELD 8K`,
    image: '/images/portrait-marcus.webp',
    alt: 'Black-and-white portrait of Marcus Chen on a beach',
  },
]
