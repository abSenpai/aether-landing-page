import { useState, useEffect } from 'react'
import { Menu, X, Sparkles, ArrowRight } from 'lucide-react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-7xl transition-all duration-300 rounded-2xl border ${
        scrolled
          ? 'bg-[#0b0826]/75 backdrop-blur-xl border-indigo-500/20 shadow-[0_8px_32px_rgba(99,102,241,0.15)] py-3'
          : 'bg-transparent border-transparent py-5'
      }`}
    >
      <div className="px-6 md:px-8 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 shadow-[0_0_15px_rgba(99,102,241,0.5)] group-hover:scale-105 transition-transform duration-300">
            <Sparkles className="w-5 h-5 text-white" />
            <div className="absolute inset-0 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 blur-sm opacity-50 -z-10 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>
          <span className="font-heading font-bold text-xl tracking-tight text-white">
            Aether
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm font-medium text-slate-300 hover:text-white transition-colors duration-200">
            Features
          </a>
          <a href="#calculator" className="text-sm font-medium text-slate-300 hover:text-white transition-colors duration-200">
            Calculator
          </a>
          <a href="#pricing" className="text-sm font-medium text-slate-300 hover:text-white transition-colors duration-200">
            Pricing
          </a>
          <a href="#testimonials" className="text-sm font-medium text-slate-300 hover:text-white transition-colors duration-200">
            Reviews
          </a>
          <a href="#faq" className="text-sm font-medium text-slate-300 hover:text-white transition-colors duration-200">
            FAQ
          </a>
        </div>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-4">
          <a href="#pricing" className="text-sm font-medium text-slate-300 hover:text-white transition-colors duration-200">
            Sign In
          </a>
          <a
            href="#pricing"
            className="relative group overflow-hidden px-4 py-2 rounded-xl text-sm font-semibold text-white bg-indigo-600 shadow-[0_0_15px_rgba(99,102,241,0.3)] hover:shadow-[0_0_25px_rgba(99,102,241,0.5)] transition-all duration-300"
          >
            <span className="relative z-10 flex items-center gap-1.5">
              Start Free
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-violet-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-900/50 transition-colors"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute top-[calc(100%+8px)] left-0 w-full bg-[#0b0826]/95 backdrop-blur-2xl border border-indigo-500/10 rounded-2xl p-6 transition-all duration-300 shadow-2xl origin-top ${
          isOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col gap-4">
          <a
            href="#features"
            onClick={() => setIsOpen(false)}
            className="text-base font-medium text-slate-300 hover:text-white py-2 transition-colors"
          >
            Features
          </a>
          <a
            href="#calculator"
            onClick={() => setIsOpen(false)}
            className="text-base font-medium text-slate-300 hover:text-white py-2 transition-colors"
          >
            Calculator
          </a>
          <a
            href="#pricing"
            onClick={() => setIsOpen(false)}
            className="text-base font-medium text-slate-300 hover:text-white py-2 transition-colors"
          >
            Pricing
          </a>
          <a
            href="#testimonials"
            onClick={() => setIsOpen(false)}
            className="text-base font-medium text-slate-300 hover:text-white py-2 transition-colors"
          >
            Reviews
          </a>
          <a
            href="#faq"
            onClick={() => setIsOpen(false)}
            className="text-base font-medium text-slate-300 hover:text-white py-2 transition-colors"
          >
            FAQ
          </a>
          <hr className="border-indigo-500/10 my-1" />
          <div className="flex items-center justify-between gap-4 pt-2">
            <a
              href="#pricing"
              onClick={() => setIsOpen(false)}
              className="flex-1 text-center py-2.5 rounded-xl border border-slate-700 text-slate-300 font-medium hover:bg-slate-900 transition-colors"
            >
              Sign In
            </a>
            <a
              href="#pricing"
              onClick={() => setIsOpen(false)}
              className="flex-1 text-center py-2.5 rounded-xl bg-indigo-600 text-white font-semibold shadow-lg shadow-indigo-600/20 hover:bg-indigo-500 transition-colors"
            >
              Start Free
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}
