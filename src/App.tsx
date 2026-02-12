import { LazyMotion, domAnimation } from 'motion/react'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import PainPoints from './components/sections/PainPoints'
import Solution from './components/sections/Solution'
import Process from './components/sections/Process'
import SocialProof from './components/sections/SocialProof'
import About from './components/sections/About'
import FinalCTA from './components/sections/FinalCTA'

export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <Navbar />
      <main>
        <Hero />
        <PainPoints />
        <Solution />
        <Process />
        <SocialProof />
        <About />
        <FinalCTA />
      </main>
      <Footer />
    </LazyMotion>
  )
}
