import AnnouncementBar        from '@/components/sections/AnnouncementBar'
import Navigation             from '@/components/sections/Navigation'
import Hero                   from '@/components/sections/Hero'
import TrustBar               from '@/components/sections/TrustBar'
import Solutions              from '@/components/sections/Solutions'
import WhatWeAutomate         from '@/components/sections/WhatWeAutomate'
import WorkflowJourney        from '@/components/sections/WorkflowJourney'
import GrowthSystemsSpotlight from '@/components/sections/GrowthSystemsSpotlight'
import BusinessJourney        from '@/components/sections/BusinessJourney'
import IndustriesSection      from '@/components/sections/IndustriesSection'
import Proof                  from '@/components/sections/Proof'
import FounderCard            from '@/components/sections/FounderCard'
import Process                from '@/components/sections/Process'
import TechStack              from '@/components/sections/TechStack'
import Stats                  from '@/components/sections/Stats'
import Credibility            from '@/components/sections/Credibility'
import FAQ                    from '@/components/sections/FAQ'
import FinalCTA               from '@/components/sections/FinalCTA'
import Footer                 from '@/components/sections/Footer'

/**
 * Homepage — AI Automation-first positioning
 *
 *  1.  AnnouncementBar        — "Now accepting automation projects"
 *  2.  Navigation             — Services mega-menu (AI first)
 *  3.  Hero                   — H1: "AI Automation Systems That Remove Repetitive Work"
 *  4.  TrustBar               — Tech stack marquee (honest credibility)
 *  5.  Solutions              — Featured AI card + 3-card grid (Growth, Websites, Software)
 *  6.  WhatWeAutomate         — 6 automation example cards (illustrative, not case studies)
 *  7.  WorkflowJourney        — 6-step "Start With One Workflow" process
 *  8.  GrowthSystemsSpotlight — "When the Goal Is More Leads" callout + Cold Email link
 *  9.  BusinessJourney        — 5-step client evolution timeline
 * 10.  IndustriesSection      — 8 industry cards
 * 11.  Proof                  — "Example Systems We Can Build" (honest, no fake metrics)
 * 12.  FounderCard            — Founder-led, engineering-first delivery callout
 * 13.  Process                — 7-step project process
 * 14.  TechStack              — Technology stack grid
 * 15.  Stats                  — 6 "Why AapoApp" principles (no fake stats)
 * 16.  Credibility            — 5 "Why businesses choose us" cards
 * 17.  FAQ                    — 7 accordion items
 * 18.  FinalCTA               — "Book an Automation Audit" primary CTA
 * 19.  Footer
 */
export default function Home() {
  return (
    <main>
      <AnnouncementBar />
      <Navigation />
      <Hero />
      <TrustBar />
      <Solutions />
      <WhatWeAutomate />
      <WorkflowJourney />
      <GrowthSystemsSpotlight />
      <BusinessJourney />
      <IndustriesSection />
      <Proof />
      <FounderCard />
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
