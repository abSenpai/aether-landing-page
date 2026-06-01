import Navbar from './components/Navbar'
import Hero from './components/Hero'
import BentoFeatures from './components/BentoFeatures'
import SavingsCalculator from './components/SavingsCalculator'
import Testimonials from './components/Testimonials'
import Pricing from './components/Pricing'
import Faq from './components/Faq'
import Cta from './components/Cta'
import Footer from './components/Footer'

import './App.css'

function App() {
  return (
    <div className="relative min-h-screen bg-[#030014] text-slate-100 overflow-x-hidden font-sans selection:bg-indigo-500/30 selection:text-indigo-200">
      {/* Global Glowing Accents */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[1px] bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent -z-10"></div>
      
      {/* Navbar Header */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="relative z-10 w-full">
        {/* Hero Section */}
        <Hero />

        {/* Features Bento Grid */}
        <BentoFeatures />

        {/* Savings Calculator Section */}
        <SavingsCalculator />

        {/* Customer Testimonials Reviews */}
        <Testimonials />

        {/* Pricing Model Section */}
        <Pricing />

        {/* FAQ Accordions Section */}
        <Faq />

        {/* Call to Action Email Capture */}
        <Cta />
      </main>

      {/* Footer Branding Links */}
      <Footer />
    </div>
  )
}

export default App
