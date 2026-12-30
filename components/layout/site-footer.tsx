import Link from 'next/link'
import { BrandLockup } from '@/components/layout/brand-mark'
import { BRAND } from '@/lib/site-data'

const COLUMNS = [
  {
    heading: 'Explore',
    links: [
      { label: 'Ethos', href: '/#ethos' },
      { label: 'Gear', href: '/#gear' },
      { label: 'Field notes', href: '/#field-notes' },
      { label: 'Contact', href: '/#contact' },
    ],
  },
  {
    heading: 'Shop',
    links: [
      { label: 'POV 01', href: '/shop#pov-01' },
      { label: 'FIELD 8K', href: '/shop#field-8k' },
      { label: 'DEEP 200', href: '/shop#deep-200' },
      { label: 'All projects', href: '/shop' },
    ],
  },
  {
    heading: 'Follow',
    links: [
      { label: 'Instagram', href: 'https://www.instagram.com' },
      { label: 'YouTube', href: 'https://www.youtube.com' },
      { label: 'Vimeo', href: 'https://vimeo.com' },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto max-w-[1680px] px-5 pt-16 md:px-8 md:pt-20">
        <div className="grid gap-12 border-b border-paper/15 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <BrandLockup />
            <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-silver">
              Optics for the once-in-a-lifetime. Built by hand in Cape Town, tested to the edges of the map.
            </p>
            <a
              href={`mailto:${BRAND.email}`}
              className="mt-6 inline-block text-lg font-semibold text-paper underline decoration-duck decoration-2 underline-offset-[6px] transition-colors hover:text-duck"
            >
              {BRAND.email}
            </a>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {COLUMNS.map(column => (
              <div key={column.heading}>
                <h2 className="text-[10px] font-bold uppercase tracking-[0.26em] text-duck">{column.heading}</h2>
                <ul className="mt-5 flex flex-col gap-3">
                  {column.links.map(link => (
                    <li key={link.label}>
                      {link.href.startsWith('http') ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="text-[15px] text-silver transition-colors hover:text-paper"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="text-[15px] text-silver transition-colors hover:text-paper"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-3 py-6 text-[10px] font-bold uppercase tracking-[0.2em] text-silver/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {BRAND.fullName} All rights reserved.</p>
          <p>Cape Town · Oslo · Everywhere in between</p>
        </div>

        <div aria-hidden="true" className="overflow-hidden">
          <p className="translate-y-[0.16em] select-none text-center font-display text-[25.5vw] leading-[0.72] tracking-[-0.02em] text-paper/[0.06]">
            {BRAND.name}
          </p>
        </div>
      </div>
    </footer>
  )
}
