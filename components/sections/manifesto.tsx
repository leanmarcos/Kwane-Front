import { BRAND } from '@/lib/site-data'
import { FIELD_STATS } from './manifesto.config'

export function Manifesto() {
  return (
    <section id="ethos" className="relative scroll-mt-20 overflow-hidden bg-paper text-ink">
      <div className="mx-auto max-w-[1680px] px-5 py-20 md:px-8 md:py-28 lg:py-32">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/15 pb-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.26em]">01 — Who we are</p>
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-ink/60">
            Cape Town · Oslo · Everywhere in between
          </p>
        </div>

        <h2 className="mt-9 max-w-[15ch] text-balance font-display text-[clamp(3rem,9.2vw,9.6rem)] uppercase leading-[0.94] tracking-[-0.015em] md:mt-12 md:leading-[0.88]">
          We make the tools that catch what the eye{' '}
          <span className="bg-duck px-[0.08em] [box-decoration-break:clone]">can&apos;t hold.</span>
        </h2>

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5 xl:col-span-4">
            <p className="max-w-lg text-lg leading-relaxed text-ink/85 md:text-xl">
              {BRAND.name} began in a Cape Town workshop with a stubborn idea: the best camera is the one that
              disappears between you and the moment. No menus to fight. No fragile plastic. No excuses when
              the light finally does something extraordinary.
            </p>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-ink/65">
              Today we design and build one family of tools — cinema cameras, wearable POV systems and smart
              telescopes — for filmmakers, guides, astronomers and people who simply refuse to come home
              empty-handed.
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-px border border-ink/15 bg-ink/15">
              {FIELD_STATS.map(stat => (
                <div key={stat.label} className="bg-paper p-4 md:p-5">
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="block font-display text-4xl leading-none md:text-5xl">{stat.value}</span>
                    <span className="mt-2 block text-[11px] font-semibold uppercase leading-snug tracking-[0.16em] text-ink/65">
                      {stat.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-7 xl:col-span-8">
            <figure className="relative overflow-hidden bg-ink">
              <img
                src="/images/workshop.webp"
                alt={`A ${BRAND.name} technician seating a glass lens element into a matte black camera housing`}
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full object-cover"
              />
              <figcaption className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 bg-[linear-gradient(to_top,rgba(8,9,10,0.92),rgba(8,9,10,0.55)_55%,transparent)] p-5 text-paper md:p-7">
                <p className="max-w-sm text-sm leading-relaxed text-paper/85 md:text-[15px]">
                  Every body is assembled by hand in Cape Town. Then we take it outside and try to break it.
                </p>
                <span className="shrink-0 text-[10px] font-bold uppercase tracking-[0.24em] text-duck">
                  Bench no. 04
                </span>
              </figcaption>
            </figure>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[10px] font-bold uppercase tracking-[0.22em] text-ink/65">
              <span>Design. Grind. Assemble. Abuse. Repeat.</span>
              <span>Since 2016</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
