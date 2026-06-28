import AnnouncementBar from '@/components/sections/AnnouncementBar'
import Navigation from '@/components/sections/Navigation'
import Hero from '@/components/sections/Hero'
import TrustBar from '@/components/sections/TrustBar'
import Problems from '@/components/sections/Problems'
import Solutions from '@/components/sections/Solutions'
import Process from '@/components/sections/Process'
import Stats from '@/components/sections/Stats'
import Proof from '@/components/sections/Proof'
import FinalCTA from '@/components/sections/FinalCTA'
import Footer from '@/components/sections/Footer'

export default function Home() {
  return (
    <main style={{ background: '#0F172A', minHeight: '100vh' }}>
      <AnnouncementBar />
      <Navigation />
      <Hero />
      <TrustBar />
      <Problems />
      <Solutions />
      <Process />
      <Stats />
      <Proof />
      <FinalCTA />
      <Footer />
    </main>
  )
}
