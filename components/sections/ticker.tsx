import { TICKER_ITEMS } from '@/lib/site-data'

function TickerGroup() {
  return (
    <div className="flex shrink-0 items-center">
      {TICKER_ITEMS.map(item => (
        <span key={item} className="flex items-center">
          <span className="whitespace-nowrap px-5 font-display text-xl uppercase leading-none tracking-[0.02em] md:px-7 md:text-2xl">
            {item}
          </span>
          <span aria-hidden="true" className="size-2 rotate-45 bg-ink" />
        </span>
      ))}
    </div>
  )
}

export function Ticker() {
  return (
    <div className="relative flex select-none overflow-hidden border-y border-ink bg-duck py-3.5 text-ink md:py-4">
      <div className="sr-only">
        Cameras, POV systems, telescopes. Field-tested, with a five-year warranty and repairs instead of
        replacements. Ships worldwide.
      </div>
      <div aria-hidden="true" className="flex w-max animate-marquee">
        <TickerGroup />
        <TickerGroup />
      </div>
    </div>
  )
}
