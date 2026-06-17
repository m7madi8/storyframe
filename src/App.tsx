import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { WhatIsStoryFrame } from './components/WhatIsStoryFrame'
import { Pricing } from './components/Pricing'
import { WhyStoryFrame } from './components/WhyStoryFrame'
import { FinalCTA } from './components/FinalCTA'
import { Footer } from './components/Footer'
import { FloatingSocial } from './components/FloatingSocial'

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <WhatIsStoryFrame />
        <Pricing />
        <WhyStoryFrame />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingSocial />
    </div>
  )
}

export default App
