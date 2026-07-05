import AnnouncementBar   from '@/components/sections/AnnouncementBar'
import Navigation        from '@/components/sections/Navigation'
import Hero              from '@/components/sections/Hero'
import TrustBar          from '@/components/sections/TrustBar'
import Solutions         from '@/components/sections/Solutions'
import BusinessJourney   from '@/components/sections/BusinessJourney'
import IndustriesSection from '@/components/sections/IndustriesSection'
import Proof             from '@/components/sections/Proof'
import Process           from '@/components/sections/Process'
import TechStack         from '@/components/sections/TechStack'
import Stats             from '@/components/sections/Stats'
import Credibility       from '@/components/sections/Credibility'
import FAQ               from '@/components/sections/FAQ'
import FinalCTA          from '@/components/sections/FinalCTA'
import Footer            from '@/components/sections/Footer'

/**
 * Homepage — section order per AapoApp PRD Chapter 6
 *
 * 1.  AnnouncementBar
 * 2.  Navigation
 * 3.  Hero
 * 4.  TrustBar          (tech stack marquee — honest credibility)
 * 5.  Solutions         (4 service pillars)
 * 6.  BusinessJourney   (5-step client journey)
 * 7.  IndustriesSection (8 industry cards)
 * 8.  Proof             (Selected Work / Portfolio)
 * 9.  Process           (7-step project process)
 * 10. TechStack         (technology stack detail)
 * 11. Stats             (Why AapoApp — 6 principles, no fake stats)
 * 12. Credibility       (Why businesses choose us — 5 evidence cards)
 * 13. FAQ               (7 accordion items)
 * 14. FinalCTA
 * 15. Footer
 */
export default function Home() {
  return (
    <main>
      <AnnouncementBar />
      <Navigation />
      <Hero />
      <TrustBar />
      <Solutions />
      <BusinessJourney />
      <IndustriesSection />
      <Proof />
      <Process />
      <TechStack />
      <Stats />
      <Credibility />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  )
}
