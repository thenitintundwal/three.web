import Header from '@/components/Header'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Services from '@/components/Services'
import Pricing from '@/components/Pricing'
import Footer from '@/components/Footer'
import SplineBackground from '@/components/SplineBackground'
import { ErrorBoundary } from '@/components/ErrorBoundary'

export default function Home() {
  return (
    <>
      <ErrorBoundary>
        <SplineBackground />
      </ErrorBoundary>
      <div className="fixed inset-0 z-0 bg-grid pointer-events-none" />
      <Header />
      <main className="relative z-10 pt-32 pb-20">
        <Hero />
        <About />
        <Services />
        <Pricing />
        <Footer />
      </main>
    </>
  )
}

