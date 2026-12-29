import Link from 'next/link'
import { BRAND } from '@/lib/site-data'
import { cn } from '@/lib/utils'



export function BrandLockup({ className, href = '/' }: { className?: string; href?: string }) {
  return (
    
    <Link
      href={href}
      aria-label="Home"
      className={cn('group inline-flex items-center gap-3', className)}
    >
      <span className="flex items-center gap-2 ">
        <img src="/images/icon.png" alt="logo" width={50}/>
        <span className="font-display text-[1.7rem] leading-none tracking-[0.02em] text-paper">{BRAND.fullName}</span>
        
      </span>
    </Link>
  )
}
