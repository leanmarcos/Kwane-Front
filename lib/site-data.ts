// Only data shared by several parts of the site.
// Component-specific data lives in its own .config.ts (see docs/ADR/0001-config-per-component.md).

export const COLORS = {
  ink: '#08090A',
  matte: '#777777',
  silver: '#C4C4C4',
  paper: '#FAFAFA',
  duck: '#FFE000',
} as const

export const BRAND = {
  name: 'Kwane',
  fullName: 'Kwane Inc.',
  tagline: 'Optics for the once-in-a-lifetime.',
  url: 'https://leanmarcos.github.io/Kwane-Front',
  email: 'kwaneoptics@gmail.com',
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

export const emailHref = (subject: string, body?: string) => {
  const params = new URLSearchParams({ subject })
  if (body) params.set('body', body)
  return `mailto:${BRAND.email}?${params.toString()}`
}
