'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, MoveHorizontal } from 'lucide-react'
import { COLORS, SLIDES, type Slide } from '@/lib/site-data'
import { cn } from '@/lib/utils'
import { BRAND } from '@/lib/site-data'
import DepthCarousel, { type DepthCarouselEntry } from './depth-carousel/depth-carousel'
import LiquidDrag, { type LiquidDragApi, type LiquidDragItem } from './liquid-drag/liquid-drag'

const pad = (value: number) => String(value).padStart(2, '0')

function chromeFor(slide: Slide) {
  return slide.hideImage ? COLORS.ink : COLORS.paper
}

function useDepthCardSize() {
  const [size, setSize] = useState({ width: 300, height: 460 })

  useEffect(() => {
    const update = () => {
      const viewportWidth = window.innerWidth
      const viewportHeight = window.innerHeight
      const width = Math.round(Math.min(310, Math.max(236, viewportWidth - 120)))
      const height = Math.round(
        Math.min(510, Math.max(390, Math.min(width * 1.62, viewportHeight * 0.56)))
      )
      setSize({ width, height })
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  return size
}

function MobileHero({
  index,
  onIndexChange,
  depthItems,
}: {
  index: number
  onIndexChange: (index: number) => void
  depthItems: DepthCarouselEntry[]
}) {
  const slide = SLIDES[index] ?? SLIDES[0]
  const card = useDepthCardSize()

  return (
    <div className="relative flex h-[100svh] min-h-[620px] flex-col overflow-hidden bg-ink">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_44%,rgba(255,224,0,0.12),transparent_58%)]"
      />

      <div className="relative z-10 flex items-center justify-between gap-4 px-5 pt-20 md:px-8 md:pt-24">
        <span
          key={slide.id}
          className="animate-hero-meta text-[10px] font-bold uppercase tracking-[0.24em] text-paper/70"
        >
        </span>
        <span className="font-display text-base leading-none tabular-nums text-paper">
          {pad(index + 1)}
          <span className="text-paper/60"> / {pad(SLIDES.length)}</span>
        </span>
      </div>

      <div className="relative z-10 mt-2 min-h-0 flex-1">
        <DepthCarousel
          items={depthItems}
          cardWidth={card.width}
          cardHeight={card.height}
          radius={20}
          tint={COLORS.ink}
          depth={180}
          spread={44}
          tilt={24}
          tiltDirection="right"
          perspective={1100}
          visibleCards={3}
          falloff={0.24}
          blur={3}
          duration={650}
          loop
          showControls
          showIndicators
          autoplay={false}
          onChange={next => onIndexChange(next)}
          ariaLabel="VANTA — what we make and why. Swipe or use the arrow keys."
        />
      </div>

      <div className="relative z-10 flex items-center justify-between gap-4 px-5 pb-[max(1.1rem,env(safe-area-inset-bottom))] pt-1 text-[10px] font-bold uppercase tracking-[0.22em] text-paper/55 md:px-8">
        <span aria-hidden="true">Swipe to bend light</span>
        <span aria-hidden="true" className="text-paper/35">
          Kwane
        </span>
      </div>
    </div>
  )
}

function StaticHero() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-ink">
      <img
        src="/images/slide-hook.webp"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-ink/40" />
      <div className="absolute inset-0 flex items-center justify-center px-5 text-center">
        <p className="font-display text-[clamp(2.1rem,5.4vw,14rem)] uppercase leading-[0.88] tracking-[-0.015em] text-paper">
          We know what{' '}
          <br className="min-[900px]:hidden" />
          you&apos;re looking for.
        </p>
      </div>
    </div>
  )
}

export function HeroCarousel() {
  const [mode, setMode] = useState<'liquid' | 'depth' | null>(null)
  const [displayFont, setDisplayFont] = useState<string | null>(null)
  const [index, setIndex] = useState(0)
  const apiRef = useRef<LiquidDragApi | null>(null)

  useEffect(() => {
    const query = window.matchMedia('(min-width: 900px)')
    const update = () => setMode(query.matches ? 'liquid' : 'depth')
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    const probe = document.createElement('span')
    probe.textContent = 'VANTA'
    probe.style.cssText =
      'position:absolute;left:-9999px;top:-9999px;visibility:hidden;font-family:var(--font-anton)'
    document.body.appendChild(probe)
    const resolved = getComputedStyle(probe).fontFamily
    probe.remove()
    setDisplayFont(resolved ? `${resolved}, Impact, sans-serif` : 'Impact, sans-serif')
  }, [])

  const liquidItems: LiquidDragItem[] = useMemo(
    () =>
      SLIDES.map(slide => ({
        title: slide.title,
        image: slide.image,
        background: slide.background,
        color: slide.color,
        imageScale: slide.imageScale,
        titleScale: slide.titleScale,
        alt: slide.alt,
      })),
    []
  )

  const depthItems: DepthCarouselEntry[] = useMemo(
    () =>
      SLIDES.map(slide => ({
        image: slide.image,
        alt: slide.alt,
        title: slide.title,
        mobileTitle: slide.mobileTitle,
        color: slide.mobileColor,
        background: slide.hideImage ? slide.background : undefined,
        hideImage: slide.hideImage,
        description: slide.final ? slide.copy : undefined,
        href: slide.final ? '/shop' : undefined,
      })),
    []
  )

  const slide = SLIDES[index] ?? SLIDES[0]
  const chrome = chromeFor(slide)
  const isDarkSlide = chrome === COLORS.paper

  return (
    <section
      aria-label="VANTA Optics — cameras, POV systems and telescopes"
      className="relative h-[100svh] min-h-[620px] w-full overflow-hidden bg-ink md:min-h-[680px]"
    >
      <h1 className="sr-only">
        VANTA Optics builds field-ready cameras, POV systems and telescopes for the once-in-a-lifetime.
        We know what you&apos;re looking for, and we build the tools to bring it home.
      </h1>

      {(mode === null || (mode === 'liquid' && !displayFont)) && <StaticHero />}

      {mode === 'depth' && (
        <MobileHero index={index} onIndexChange={setIndex} depthItems={depthItems} />
      )}

      {mode === 'liquid' && displayFont && (
        <div className="absolute inset-0">
          <LiquidDrag
            items={liquidItems}
            initialIndex={0}
            duration={0.9}
            dragSensitivity={1}
            distortion={1}
            dispersion={1}
            shine={1}
            titleSize={0.85}
            imageSize={1}
            rotateImages={false}
            fontFamily={displayFont}
            fontWeight={400}
            maxDpr={2}
            draggable
            keyboard
            showArrows
            loop
            apiRef={apiRef}
            onIndexChange={setIndex}
            ariaLabel={`${BRAND.name} — what we make and why. Drag, use the arrow keys, or jump with the slide indicators.`}
          />

          <div
            className="pointer-events-none absolute inset-0 z-30 transition-colors duration-500"
            style={{ color: chrome }}
          >
            <div className="absolute bottom-7 left-7 lg:left-10 xl:left-12">
              <p
                key={`${slide.id}-label`}
                className="animate-hero-meta text-[10px] font-bold uppercase tracking-[0.26em] opacity-65"
              >
               
              </p>
              <p
                aria-hidden="true"
                className="mt-2 flex items-baseline gap-2.5 font-display leading-none tabular-nums"
              >
                <span className="text-3xl">{pad(index + 1)}</span>
                <span className="text-[11px] font-bold tracking-[0.2em] opacity-50">
                  / {pad(SLIDES.length)}
                </span>
              </p>
            </div>

            <div
              aria-hidden="true"
              className="absolute bottom-7 right-7 hidden items-center gap-2 text-[10px] font-bold uppercase tracking-[0.24em] opacity-65 lg:flex lg:right-10 xl:right-12"
            >
              <MoveHorizontal className="size-4" />
              Drag to bend light
            </div>
          </div>

          <div
            className="absolute bottom-6 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-full border border-current/20 px-3.5 py-3 backdrop-blur-md"
            style={{
              color: chrome,
              backgroundColor: isDarkSlide ? 'rgba(8, 9, 10, 0.4)' : 'rgba(250, 250, 250, 0.32)',
            }}
          >
            {SLIDES.map((item, itemIndex) => (
              <button
                key={item.id}
                type="button"
                onClick={() => apiRef.current?.goTo(itemIndex)}
                aria-label={`Go to slide ${itemIndex + 1} of ${SLIDES.length}: ${item.title.replace('\n', ' ')}`}
                aria-current={itemIndex === index ? 'true' : undefined}
                className={cn(
                  'relative h-1.5 cursor-pointer border-paper rounded-full transition-all duration-300 before:absolute before:-inset-2',
                  itemIndex === index ? 'w-7' : 'w-1.5 opacity-35 hover:opacity-75'
                )}
                style={{ backgroundColor: 'currentColor' }}
              />
            ))}
          </div>

          {slide.final && (
            <div
              key="hero-cta"
              className="animate-hero-cta pointer-events-none absolute inset-x-0 bottom-[17%] z-40 flex flex-col items-center gap-4 px-6 text-center text-ink"
            >
              <p className="max-w-xl text-balance text-sm font-medium leading-relaxed text-ink/80 md:text-[15px] xl:text-base">
                {slide.copy}
              </p>
              <Link
                href="/shop"
                className="group pointer-events-auto inline-flex h-14 items-center gap-3 rounded-full bg-ink border border-duck pl-7 pr-2 text-[12px] font-bold uppercase tracking-[0.2em] text-paper shadow-[0_18px_40px_-16px_rgba(8,9,10,0.6)] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.99]"
              >
                Discover our projects
                <span className="grid size-10 place-items-center rounded-full bg-duck text-ink transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight className="size-5" aria-hidden="true" />
                </span>
              </Link>
            </div>
          )}
        </div>
      )}
    </section>
  )
}
