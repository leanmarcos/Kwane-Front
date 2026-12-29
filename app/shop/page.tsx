import type { Metadata } from 'next'
import { ArrowUpRight, Check, Package, RotateCcw, ShieldCheck } from 'lucide-react'
import { SiteFooter } from '@/components/layout/site-footer'
import { SiteHeader } from '@/components/layout/site-header'
import { PRODUCTS } from '@/lib/products'
import { BRAND, emailHref } from '@/lib/site-data'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'The Shop',
  description:
    `Order ${BRAND.name} POV 01, FIELD 8K and DEEP 200 direct from the studio in Cape Town. Built to order, burn-in tested and shipped insured worldwide.`,
}

const PERKS = [
  { icon: Package, label: 'Free express shipping over $300' },
  { icon: RotateCcw, label: '30-day field trial' },
  { icon: ShieldCheck, label: '5-year warranty' },
]

const STUDIO_EMAIL = emailHref(
  `Help me choose — ${BRAND.name}`,
  `Hi ${BRAND.name},\n\nHere's what I'm planning to shoot:\n\nWhere:\nWhen:\n\nThanks,`
)

export default function ShopPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-ink">
        <section className="relative overflow-hidden bg-duck text-ink">
          <div className="mx-auto max-w-[1680px] px-5 pb-14 pt-28 md:px-8 md:pb-20 md:pt-36">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/30 pb-5 text-[10px] font-bold uppercase tracking-[0.24em]">
              <span>The shop — direct from the studio</span>
              <span className="hidden sm:inline">Built to order. No middlemen.</span>
            </div>

            <h1 className="mt-8 font-display text-[clamp(3.4rem,12.5vw,12.5rem)] uppercase leading-[0.88] tracking-[-0.02em]">
              Three ways
              <br />
              <span className="text-stroke-ink">to see it all.</span>
            </h1>

            <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <p className="max-w-xl text-lg leading-relaxed text-ink/80 md:text-xl">
                Every {BRAND.name} is built to order in Cape Town, burn-in tested for 72 hours and shipped insured
                with its field kit. Pick your way of seeing; we handle the rest.
              </p>
              <ul className="flex flex-wrap gap-x-6 gap-y-2.5 text-[10px] font-bold uppercase tracking-[0.2em]">
                {PERKS.map(perk => {
                  const Icon = perk.icon
                  return (
                    <li key={perk.label} className="flex items-center gap-2">
                      <Icon className="size-4" aria-hidden="true" />
                      {perk.label}
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
        </section>

        {PRODUCTS.map((product, index) => {
          const light = index % 2 === 1
          const orderEmail = emailHref(
            `Order enquiry — ${product.name}`,
            `Hi ${BRAND.name},\n\nI'd like to order the ${product.name} (${product.price}).\n\nName:\nShipping country:\nAnything I should know:\n\nThanks,`
          )

          return (
            <section
              key={product.id}
              id={product.id}
              className={cn('scroll-mt-20', light ? 'bg-paper text-ink' : 'bg-ink text-paper')}
            >
              <div className="mx-auto grid max-w-[1680px] gap-10 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-12 lg:items-center lg:gap-8">
                <div
                  className={cn(
                    'lg:col-span-6',
                    light ? 'lg:order-2 lg:col-start-7' : 'lg:order-1 lg:col-start-1'
                  )}
                >
                  <div
                    className={cn(
                      'relative overflow-hidden border',
                      light ? 'border-ink/15 bg-silver' : 'border-paper/15 bg-coal'
                    )}
                  >
                    <img
                      src={product.image}
                      alt={product.alt}
                      loading={index === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                      className="aspect-[4/3] w-full object-cover"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-duck px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-ink">
                      {product.badge}
                    </span>
                  </div>
                </div>

                <div
                  className={cn(
                    'lg:col-span-5',
                    light ? 'lg:order-1 lg:col-start-1' : 'lg:order-2 lg:col-start-8'
                  )}
                >
                  <p
                    className={cn(
                      'text-[10px] font-bold uppercase tracking-[0.24em]',
                      light ? 'text-ink/65' : 'text-duck'
                    )}
                  >
                    {String(index + 1).padStart(2, '0')} / {product.line}
                  </p>
                  <h2 className="mt-4 font-display text-[clamp(2.7rem,5.6vw,5.4rem)] uppercase leading-[0.86] tracking-[-0.01em]">
                    {product.name}
                  </h2>
                  <p className="mt-3 text-lg font-semibold">{product.tagline}</p>
                  <p className={cn('mt-4 text-base leading-relaxed', light ? 'text-ink/70' : 'text-silver')}>
                    {product.description}
                  </p>

                  <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                    {product.features.map(feature => (
                      <li key={feature} className="flex items-start gap-2 text-sm leading-snug">
                        <Check
                          className={cn('mt-0.5 size-4 shrink-0', light ? 'text-ink' : 'text-duck')}
                          aria-hidden="true"
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <dl
                    className={cn(
                      'mt-7 grid grid-cols-2 gap-x-5 gap-y-3 border-t pt-5 sm:grid-cols-3',
                      light ? 'border-ink/15' : 'border-paper/15'
                    )}
                  >
                    {product.specs.map(spec => (
                      <div key={spec.label}>
                        <dt
                          className={cn(
                            'text-[9px] font-bold uppercase tracking-[0.22em]',
                            light ? 'text-ink/65' : 'text-silver/70'
                          )}
                        >
                          {spec.label}
                        </dt>
                        <dd className="mt-0.5 text-[13px]">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-8 flex flex-wrap items-center gap-5">
                    <span
                      className={cn(
                        'font-display text-5xl leading-none',
                        light ? 'text-ink' : 'text-duck'
                      )}
                    >
                      {product.price}
                    </span>
                    <a
                      href={orderEmail}
                      className={cn(
                        'group inline-flex h-14 items-center gap-3 rounded-full pl-6 pr-2 text-[11px] font-bold uppercase tracking-[0.2em] transition-colors duration-200',
                        light
                          ? 'bg-ink text-paper hover:bg-duck hover:text-ink'
                          : 'bg-duck text-ink hover:bg-paper'
                      )}
                    >
                      Order via studio
                      <span
                        className={cn(
                          'grid size-10 place-items-center rounded-full transition-colors duration-200',
                          light
                            ? 'bg-duck text-ink group-hover:bg-ink group-hover:text-duck'
                            : 'bg-ink text-duck group-hover:bg-ink group-hover:text-paper'
                        )}
                      >
                        <ArrowUpRight
                          className="size-5 transition-transform duration-300 group-hover:rotate-45"
                          aria-hidden="true"
                        />
                      </span>
                    </a>
                  </div>
                  <p className={cn('mt-3.5 text-xs leading-relaxed', light ? 'text-ink/65' : 'text-silver/70')}>
                    We reply within one working day with a secure payment link and your build slot. Ships
                    insured, duties prepaid.
                  </p>
                </div>
              </div>
            </section>
          )
        })}

        <section className="bg-ink text-paper">
          <div className="mx-auto max-w-[1680px] px-5 py-20 md:px-8 md:py-28">
            <div className="grid gap-8 border-t border-paper/15 pt-10 lg:grid-cols-12 lg:items-end">
              <h2 className="font-display text-[clamp(2.8rem,7vw,7rem)] uppercase leading-[0.92] tracking-[-0.015em] md:leading-[0.88] lg:col-span-8">
                Still deciding?
                <br />
                <span className="text-stroke-paper">Talk it through.</span>
              </h2>
              <div className="lg:col-span-4">
                <p className="text-base leading-relaxed text-silver">
                  Tell us where you&apos;re going and what you need to bring back. We&apos;ll point you to the
                  right kit — even if it isn&apos;t the most expensive one.
                </p>
                <a
                  href={STUDIO_EMAIL}
                  className="group mt-5 inline-flex h-14 items-center gap-3 rounded-full bg-duck pl-6 pr-2 text-[11px] font-bold uppercase tracking-[0.2em] text-ink transition-colors duration-200 hover:bg-paper"
                >
                  Ask the studio
                  <span className="grid size-10 place-items-center rounded-full bg-ink text-duck">
                    <ArrowUpRight
                      className="size-5 transition-transform duration-300 group-hover:rotate-45"
                      aria-hidden="true"
                    />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
