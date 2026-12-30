'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { BrandLockup } from '@/components/layout/brand-mark'
import { cn } from '@/lib/utils'

const NAV = [
  { label: 'Ethos', href: '/#ethos' },
  { label: 'Gear', href: '/#gear' },
  { label: 'Field notes', href: '/#field-notes' },
  { label: 'Contact', href: '/#contact' },
]

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b bg-ink backdrop-blur-xl transition-[border-color,box-shadow] duration-300',
        scrolled
          ? 'border-paper/10 shadow-[0_14px_30px_-22px_rgba(0,0,0,0.9)]'
          : 'border-paper/5'
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1680px] items-center justify-between gap-6 px-5 md:h-[76px] md:px-8">
        <BrandLockup />

        <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
          {NAV.map(item => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[11px] font-bold uppercase tracking-[0.22em] text-paper/70 transition-colors duration-200 hover:text-duck"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <span className="hidden text-[10px] font-bold uppercase tracking-[0.24em] text-silver/60 xl:block">
            Ships worldwide
          </span>
          <Link
            href="/shop"
            className="group inline-flex h-10 items-center gap-2 rounded-full bg-duck pl-5 pr-4 text-[14px] font-bolder uppercase tracking-[0.2em] text-ink transition-colors duration-200 hover:bg-paper"
          >
            Shop
            <ArrowUpRight
              className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </header>
  )
}
