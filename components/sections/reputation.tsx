import { TESTIMONIALS } from './reputation.config'

export function Reputation() {
  return (
    <section id="field-notes" className="scroll-mt-20 bg-ink text-paper">
      <div className="mx-auto max-w-[1680px] px-5 py-20 md:px-8 md:py-28 lg:py-32">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-paper/15 pb-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-duck">04 — Reputation</p>
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-silver/65">
            Unretouched. Unpaid.
          </p>
        </div>

        <div className="mt-9 grid gap-8 lg:mt-12 lg:grid-cols-12 lg:items-end">
          <h2 className="font-display text-[clamp(3rem,8.8vw,9rem)] uppercase leading-[0.92] tracking-[-0.015em] md:leading-[0.88] lg:col-span-7">
            The word
            <br />
            travels <span className="text-duck">fast.</span>
          </h2>
          <p className="max-w-sm text-base leading-relaxed text-silver lg:col-span-4 lg:col-start-9 lg:pb-2">
            We don&apos;t sponsor these people. They bought the gear, carried it to the edges of the map and
            told us exactly what happened. Here it is, in their words.
          </p>
        </div>

        <div className="mt-12 grid border-l border-t border-paper/15 md:grid-cols-2">
          {TESTIMONIALS.map(testimonial => (
            <figure
              key={testimonial.name}
              className="flex flex-col border-b border-r border-paper/15 p-6 md:p-8 lg:p-10"
            >
              <span aria-hidden="true" className="font-display text-6xl leading-[0.5] text-duck">
                &ldquo;
              </span>
              <blockquote className="mt-6 text-lg leading-[1.5] text-paper md:text-xl xl:text-[1.35rem]">
                {testimonial.quote}
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-4 border-t border-paper/10 pt-6">
                <img
                  src={testimonial.image}
                  alt={testimonial.alt}
                  width={72}
                  height={72}
                  loading="lazy"
                  decoding="async"
                  className="size-16 shrink-0 rounded-full object-cover object-top ring-2 ring-paper/20 grayscale md:size-[72px]"
                />
                <div className="min-w-0">
                  <p className="font-display text-xl uppercase leading-none tracking-[0.03em] text-paper">
                    {testimonial.name}
                  </p>
                  <p className="mt-1.5 text-[13px] leading-snug text-silver">
                    {testimonial.role} · {testimonial.place}
                  </p>
                  <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.2em] text-duck">
                    {testimonial.product}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
