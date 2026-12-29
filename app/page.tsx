import { ContactSection } from '@/components/sections/contact-section'
import { GearShowcase } from '@/components/sections/gear-showcase'
import { HeroCarousel } from '@/components/hero/hero-carousel'
import { Manifesto } from '@/components/sections/manifesto'
import { Reputation } from '@/components/sections/reputation'
import { SiteFooter } from '@/components/layout/site-footer'
import { SiteHeader } from '@/components/layout/site-header'
import { Ticker } from '@/components/sections/ticker'
import { WhyVanta } from '@/components/sections/why-vanta'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroCarousel />
        <Ticker />
        <Manifesto />
        <GearShowcase />
        <WhyVanta />
        <Reputation />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  )
}
