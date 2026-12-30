import { ArrowUpRight } from 'lucide-react'
import { CopyEmailButton } from '@/components/sections/copy-email-button'
import { BRAND, emailHref } from '@/lib/site-data'

const STUDIO_EMAIL = emailHref(
  'Project enquiry — VANTA',
  "Hi VANTA,\n\nHere's what I'm planning to shoot:\n\nWhere:\nWhen:\nWhat I need to bring back:\n\nThanks,"
)

const DEMO_EMAIL = emailHref(
  'Field demo request — VANTA',
  "Hi VANTA,\n\nI'd like to book a field demo. I'm based in:\n\nTools I'm curious about:\n\nThanks,"
)

export function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-20 bg-duck text-ink">
      <div className="mx-auto max-w-[1680px] px-5 py-20 md:px-8 md:py-28 lg:py-32">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/30 pb-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.26em]">05 — Contact</p>
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-ink/60">
            One working day. Always a human.
          </p>
        </div>

        <div className="mt-9 grid gap-12 lg:mt-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <h2 className="font-display text-[clamp(3.2rem,9.2vw,9.4rem)] uppercase leading-[0.92] tracking-[-0.015em] md:leading-[0.87]">
              Where are you
              <br />
              going next?
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/80 md:text-xl">
              Tell us what you&apos;re trying to bring back — a film, a first light, a once-in-a-lifetime trip
              — and we&apos;ll match the right tools to it. No scripts. No ticket numbers.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={STUDIO_EMAIL}
                className="group inline-flex h-14 items-center gap-3 rounded-full bg-ink pl-7 pr-2 text-[12px] font-bold uppercase tracking-[0.2em] text-paper transition-transform duration-200 hover:scale-[1.02] active:scale-[0.99]"
              >
                Email the studio
                <span className="grid size-10 place-items-center rounded-full bg-duck text-ink">
                  <ArrowUpRight
                    className="size-5 transition-transform duration-300 group-hover:rotate-45"
                    aria-hidden="true"
                  />
                </span>
              </a>
              <CopyEmailButton email={BRAND.email} />
            </div>

            <p className="mt-6 text-sm leading-relaxed text-ink/65">
              Prefer to talk? Call{' '}
              <a
                href={`tel:${BRAND.phoneHref}`}
                className="font-semibold text-ink underline decoration-ink/40 decoration-2 underline-offset-4 transition-colors hover:decoration-ink"
              >
                {BRAND.phone}
              </a>{' '}
              during {BRAND.hours}.
            </p>
          </div>

          <div className="lg:col-span-5">
            <dl className="border-t border-ink/30">
              <div className="grid grid-cols-[84px_1fr] gap-4 border-b border-ink/25 py-5 sm:grid-cols-[118px_1fr]">
                <dt className="text-[10px] font-bold uppercase tracking-[0.24em] text-ink/65">General</dt>
                <dd>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="text-base font-semibold underline decoration-ink/30 decoration-2 underline-offset-4 transition-colors hover:decoration-ink sm:text-lg"
                  >
                    {BRAND.email}
                  </a>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink/65">
                    Orders, gear advice, press and everything else.
                  </p>
                </dd>
              </div>

              <div className="grid grid-cols-[84px_1fr] gap-4 border-b border-ink/25 py-5 sm:grid-cols-[118px_1fr]">
                <dt className="text-[10px] font-bold uppercase tracking-[0.24em] text-ink/65">Field demos</dt>
                <dd>
                  <p className="text-[15px] leading-relaxed text-ink/80">
                    Book a 30-minute walkthrough, or join a test day in Cape Town, Oslo or the Maasai Mara.
                  </p>
                  <a
                    href={DEMO_EMAIL}
                    className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] underline decoration-ink/40 decoration-2 underline-offset-4 transition-colors hover:decoration-ink"
                  >
                    Book a demo
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                </dd>
              </div>

              {BRAND.studios.map(studio => (
                <div
                  key={studio.city}
                  className="grid grid-cols-[84px_1fr] gap-4 border-b border-ink/25 py-5 sm:grid-cols-[118px_1fr]"
                >
                  <dt className="text-[10px] font-bold uppercase tracking-[0.24em] text-ink/65">
                    {studio.city}
                  </dt>
                  <dd>
                    <p className="text-[15px] font-semibold leading-snug">{studio.address}</p>
                    <p className="mt-1.5 text-sm text-ink/65">{studio.role}</p>
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-6 text-sm leading-relaxed text-ink/65">
              Warranty or repair? Send your serial number to{' '}
              <a
                href={emailHref('Support request — VANTA')}
                className="font-semibold text-ink underline decoration-ink/40 decoration-2 underline-offset-4 transition-colors hover:decoration-ink"
              >
                {BRAND.email}
              </a>{' '}
              with &ldquo;Support&rdquo; in the subject line.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
