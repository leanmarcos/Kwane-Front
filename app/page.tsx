import { ContactSection } from '@/components/contact-section'
import { GearShowcase } from '@/components/gear-showcase'
import { HeroCarousel } from '@/components/hero-carousel'
import { Manifesto } from '@/components/manifesto'
import { Reputation } from '@/components/reputation'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { Ticker } from '@/components/ticker'
import { WhyVanta } from '@/components/why-vanta'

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
