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
