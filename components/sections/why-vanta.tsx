import { Aperture, Droplets, Wrench } from 'lucide-react'
import { BRAND } from '@/lib/site-data'
import { REASONS, type Reason } from './why-vanta.config'

const ICONS: Record<Reason['icon'], typeof Droplets> = {
  droplets: Droplets,
  aperture: Aperture,
  wrench: Wrench,
}

export function WhyVanta() {
  return (
    <section aria-labelledby="why-heading" className="bg-silver text-ink">
      <div className="mx-auto max-w-[1680px] px-5 py-20 md:px-8 md:py-28 lg:py-32">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/25 pb-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.26em]">03 — Why {BRAND.name}</p>
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-ink/65">
            No shortcuts. No excuses.
          </p>
        </div>

        <div className="mt-9 grid gap-8 lg:mt-12 lg:grid-cols-12 lg:items-end lg:gap-8">
          <h2
            id="why-heading"
            className="font-display text-[clamp(3rem,7.8vw,8.2rem)] uppercase leading-[0.92] tracking-[-0.015em] md:leading-[0.87] lg:col-span-7"
          >
            Buy once.
            <br />
            Take it
            <br />
            <span className="inline-block bg-ink px-2 pb-1 text-duck">everywhere.</span>
          </h2>
          <p className="max-w-md text-lg leading-relaxed text-ink/80 lg:col-span-4 lg:col-start-9 lg:pb-2">
            Anyone can put a sensor in a box. We build the whole thing — optics, sealing, software and
            service — so nothing stands between you and what is in front of you. Here is what that gets you.
          </p>
        </div>

        <div className="mt-12 grid gap-px border border-ink/20 bg-ink/20 md:grid-cols-3">
          {REASONS.map((reason, index) => {
            const Icon = ICONS[reason.icon]
            return (
              <article key={reason.title} className="flex flex-col bg-silver p-6 md:p-8">
                <div className="flex items-center justify-between gap-4">
                  <span className="grid size-11 place-items-center bg-ink text-duck">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span aria-hidden="true" className="font-display text-3xl leading-none text-matte">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-10 max-w-[13ch] font-display text-3xl uppercase leading-[0.95] md:text-[2.5rem]">
                  {reason.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-ink/75">{reason.body}</p>
                <p className="mt-auto pt-6 text-[10px] font-bold uppercase tracking-[0.2em]">
                  <span className="block border-t border-ink/25 pt-4">{reason.proof}</span>
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
