import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { PRODUCTS, type Product } from '@/lib/products'
import { BRAND } from '@/lib/site-data'
import { cn } from '@/lib/utils'

function ProductCard({ product, offset }: { product: Product; offset?: boolean }) {
  return (
    <article
      id={product.id}
      className={cn(
        'group flex scroll-mt-28 flex-col border border-paper/15 bg-coal transition-colors duration-300 hover:border-duck/70',
        offset && 'lg:mt-12'
      )}
    >
      <div className="relative overflow-hidden bg-ink">
        <img
          src={product.image}
          alt={product.alt}
          loading="lazy"
          decoding="async"
          className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <span className="absolute left-4 top-4 rounded-full bg-duck px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-ink">
          {product.badge}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 md:p-7">
        <div className="flex items-center justify-between gap-4">
          <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-silver/75">
            {product.line}
          </span>
          <span className="font-display text-3xl leading-none text-duck">{product.price}</span>
        </div>

        <h3 className="mt-5 font-display text-[2.5rem] uppercase leading-[0.9] xl:text-[2.9rem]">
          {product.name}
        </h3>
        <p className="mt-2 text-sm font-semibold tracking-wide text-paper/90">{product.tagline}</p>
        <p className="mt-4 text-[15px] leading-relaxed text-silver">{product.description}</p>

        <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-paper/10 pt-5">
          {product.specs.slice(0, 4).map(spec => (
            <div key={spec.label}>
              <dt className="text-[9px] font-bold uppercase tracking-[0.22em] text-silver/70">{spec.label}</dt>
              <dd className="mt-0.5 text-[13px] text-paper">{spec.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-auto pt-7">
          <Link
            href={`/shop#${product.id}`}
            className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-paper underline decoration-duck decoration-2 underline-offset-[6px] transition-colors hover:text-duck"
          >
            Explore {product.line}
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  )
}

export function GearShowcase() {
  return (
    <section id="gear" className="scroll-mt-20 bg-ink text-paper">
      <div className="mx-auto max-w-[1680px] px-5 py-20 md:px-8 md:py-28 lg:py-32">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-paper/15 pb-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-duck">02 — What we sell</p>
          <Link
            href="/shop"
            className="group inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-paper/60 transition-colors hover:text-paper"
          >
            Visit the shop
            <ArrowUpRight
              className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="mt-9 flex flex-col gap-6 lg:mt-12 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="font-display text-[clamp(3rem,8.4vw,8.6rem)] uppercase leading-[0.92] tracking-[-0.015em] md:leading-[0.88]">
            Three ways
            <br />
            <span className="text-stroke-paper">to see it all.</span>
          </h2>
          <p className="max-w-sm text-base leading-relaxed text-silver lg:pb-2">
            One family, three jobs. Every {BRAND.name} shares the same sealed body language, sapphire glass and
            five-year promise — whether it is clipped to your chest, rigged on a shoulder or pointed at the
            sky.
          </p>
        </div>

        <div className="mt-12 grid items-stretch gap-5 lg:grid-cols-3">
          {PRODUCTS.map((product, index) => (
            <ProductCard key={product.id} product={product} offset={index === 1} />
          ))}
        </div>
      </div>
    </section>
  )
}
