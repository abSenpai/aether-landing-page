import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, ArrowRight, Sparkles, Database, Terminal, ShieldAlert, Cpu, CheckCircle } from 'lucide-react'
import { WebGLShader } from '@/components/ui/web-gl-shader'
import { LiquidButton } from '@/components/ui/liquid-glass-button'

export default function Hero() {
  const [activeQuery, setActiveQuery] = useState(0)
  const [typedText, setTypedText] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [showResult, setShowResult] = useState(false)

  const mockQueries = [
    {
      q: 'Show daily active users growth and forecast next month...',
      r: {
        insight: 'Daily Active Users (DAU) grew 24.3% this week. Predictive modeling forecasts a surge to 45k DAU by July 1st.',
        stats: [
          { label: 'Current DAU', val: '38,420', diff: '+24.3%' },
          { label: 'Forecasted DAU', val: '45,200', diff: '+17.6%' }
        ]
      }
    },
    {
      q: 'Find the highest customer dropoff points in our checkout funnel...',
      r: {
        insight: 'Major dropoff detected at step 3 (Payment Details) for mobile users. Checkout completion rises 32% if Apple Pay is active.',
        stats: [
          { label: 'Step 3 Dropoff', val: '42.1%', diff: '+8.4% (Critical)' },
          { label: 'Recovery Potential', val: '$14,200/mo', diff: '+32.0%' }
        ]
      }
    },
    {
      q: 'Identify our most profitable acquisition channel this quarter...',
      r: {
        insight: 'Organic Search (SEO) yields the highest LTV to CAC ratio of 6.2x, followed by YouTube sponsorships at 4.1x.',
        stats: [
          { label: 'Organic Search LTV:CAC', val: '6.2x', diff: 'Best Performer' },
          { label: 'YouTube Sponsor LTV:CAC', val: '4.1x', diff: '+12.4% MoM' }
        ]
      }
    }
  ]

  // Typing animation simulation
  useEffect(() => {
    setIsTyping(true)
    setShowResult(false)
    setTypedText('')
    let index = 0
    const queryStr = mockQueries[activeQuery].q
    
    const interval = setInterval(() => {
      if (index < queryStr.length) {
        setTypedText((prev) => prev + queryStr.charAt(index))
        index++
      } else {
        clearInterval(interval)
        setIsTyping(false)
        // Show results after a brief delay
        setTimeout(() => {
          setShowResult(true)
        }, 600)
      }
    }, 35)

    return () => clearInterval(interval)
  }, [activeQuery])

  return (
    <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden bg-[#030014]/40 bg-grid-overlay">
      {/* ThreeJS WebGL Shader Background */}
      <WebGLShader />

      {/* Decorative Glow Backdrops */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-indigo-500/10 blur-[130px] -z-10 pointer-events-none"></div>
      <div className="absolute top-1/3 left-1/3 w-[400px] h-[400px] rounded-full bg-pink-500/5 blur-[120px] -z-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Beautiful Nested Border Card for Hero Copy */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative border border-slate-800/80 p-2 w-full mx-auto max-w-4xl rounded-3xl backdrop-blur-md bg-slate-950/30 shadow-2xl mb-16"
        >
          <div className="relative border border-slate-800/80 py-12 px-6 md:px-12 overflow-hidden rounded-2xl bg-slate-950/50 backdrop-blur-lg">
            
            {/* Status / Availability Badge */}
            <div className="flex justify-center mb-6">
              <a
                href="#features"
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/5 hover:bg-indigo-500/10 text-xs md:text-sm font-medium text-indigo-300 hover:border-indigo-400/50 hover:text-indigo-200 transition-all duration-300 backdrop-blur-md"
              >
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                </span>
                <span className="text-white/80">Introducing Aether 2.0</span>
                <span className="h-4 w-px bg-indigo-500/30"></span>
                <span className="flex items-center gap-0.5">
                  Live AI Pipelines
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </a>
            </div>

            {/* Main Heading Text */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6 font-heading text-center text-white">
              Supercharge your database with{' '}
              <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-pink-400 bg-clip-text text-transparent drop-shadow-sm">
                Real-time AI Analytics
              </span>
            </h1>

            {/* Paragraph Text */}
            <p className="text-base md:text-lg text-slate-300 font-sans leading-relaxed max-w-2xl mx-auto mb-8 text-center">
              Connect Aether directly to PostgreSQL, MySQL, or Snowflake. Ask complex product questions in plain English, visualize immediately, and trigger automated alerts.
            </p>

            {/* Availability Indicator from 21st.dev component */}
            <div className="my-6 flex items-center justify-center gap-2">
              <span className="relative flex h-2.5 w-2.5 items-center justify-center">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
              </span>
              <p className="text-xs text-emerald-400 font-mono tracking-wider">Available for New Integrations</p>
            </div>

            {/* Integrated Liquid Button & Action CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 px-4 mt-8">
              <LiquidButton
                className="text-white border border-indigo-500/30 hover:border-indigo-400/50 w-full sm:w-auto font-bold rounded-full shadow-lg transition-transform duration-300"
                size="xl"
                onClick={() => {
                  document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })
                }}
              >
                <span className="flex items-center gap-2">
                  Start Free Trial
                  <ArrowRight className="w-5 h-5" />
                </span>
              </LiquidButton>

              <a
                href="#features"
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-base font-bold text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700 bg-slate-950/40 hover:bg-slate-900/60 backdrop-blur-md transition-all duration-300"
              >
                <Play className="w-4 h-4 fill-current" />
                Watch 2-Min Demo
              </a>
            </div>

          </div>
        </motion.div>

        {/* Interactive Showcase Dashboard */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative max-w-5xl mx-auto rounded-3xl border border-indigo-500/20 bg-[#07051a]/80 shadow-[0_0_50px_rgba(99,102,241,0.15)] p-4 md:p-6 backdrop-blur-xl"
        >
          {/* Dashboard Header Bar */}
          <div className="flex items-center justify-between border-b border-indigo-500/10 pb-4 mb-6">
            <div className="flex items-center gap-2">
              <span className="w-3.5 h-3.5 rounded-full bg-rose-500/80"></span>
              <span className="w-3.5 h-3.5 rounded-full bg-amber-500/80"></span>
              <span className="w-3.5 h-3.5 rounded-full bg-emerald-500/80"></span>
              <span className="ml-2 text-xs md:text-sm font-mono text-indigo-300/60 flex items-center gap-1.5 bg-indigo-950/40 px-3 py-1 rounded-lg border border-indigo-500/10">
                <Database className="w-3.5 h-3.5" />
                postgres_production
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-md font-mono flex items-center gap-1">
                <CheckCircle className="w-3 h-3" /> Live
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Query Side Panel */}
            <div className="lg:col-span-4 flex flex-col gap-3">
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-indigo-400" />
                Suggested AI Prompts
              </div>
              {mockQueries.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveQuery(idx)}
                  className={`text-left p-3.5 rounded-xl border text-xs md:text-sm font-medium transition-all duration-300 ${
                    activeQuery === idx
                      ? 'bg-indigo-600/15 border-indigo-500/40 text-indigo-200 shadow-[0_0_15px_rgba(99,102,241,0.05)]'
                      : 'bg-[#0b0826]/40 border-indigo-950 hover:bg-[#120e36]/60 hover:border-indigo-500/20 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <div className="flex gap-2">
                    <span className="font-mono text-indigo-500/60">0{idx + 1}.</span>
                    <span>{item.q}</span>
                  </div>
                </button>
              ))}
            </div>

            {/* Main Interactive Screen */}
            <div className="lg:col-span-8 flex flex-col justify-between bg-[#040212]/90 border border-indigo-500/10 rounded-2xl p-5 min-h-[300px]">
              {/* Question Bar */}
              <div className="relative bg-[#0c0828] border border-indigo-500/20 rounded-xl px-4 py-3 flex items-center gap-3 shadow-inner">
                <Sparkles className="w-5 h-5 text-indigo-400 animate-pulse" />
                <div className="font-mono text-xs md:text-sm text-slate-100 flex-1 h-5 overflow-hidden">
                  {typedText}
                  <span className="inline-block w-1.5 h-4 bg-indigo-400 ml-0.5 animate-bounce"></span>
                </div>
                {isTyping && (
                  <span className="text-[10px] bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded border border-indigo-500/30 uppercase tracking-widest font-bold">
                    Analyzing...
                  </span>
                )}
              </div>

              {/* Display Result Area */}
              <div className="flex-1 flex flex-col justify-center my-4">
                <AnimatePresence mode="wait">
                  {showResult ? (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4 }}
                      className="space-y-4"
                    >
                      {/* Live Insight Alert */}
                      <div className="p-4 rounded-xl bg-violet-600/10 border border-violet-500/20 flex gap-3">
                        <Cpu className="w-5 h-5 text-violet-400 shrink-0 mt-0.5" />
                        <div>
                          <h4 className="text-xs font-bold text-violet-300 uppercase tracking-wider">AI Generated Insight</h4>
                          <p className="text-sm text-slate-300 mt-1 leading-relaxed">
                            {mockQueries[activeQuery].r.insight}
                          </p>
                        </div>
                      </div>

                      {/* Stat Metrics Grid */}
                      <div className="grid grid-cols-2 gap-4">
                        {mockQueries[activeQuery].r.stats.map((stat, sIdx) => (
                          <div key={sIdx} className="bg-[#0b0826]/40 border border-indigo-950 p-4 rounded-xl">
                            <div className="text-xs text-slate-400 font-medium">{stat.label}</div>
                            <div className="flex items-baseline gap-2 mt-1">
                              <span className="text-xl md:text-2xl font-bold font-heading text-white">{stat.val}</span>
                              <span className={`text-xs font-semibold ${
                                stat.diff.includes('-') || stat.diff.includes('Critical') 
                                  ? 'text-rose-400' 
                                  : 'text-emerald-400'
                              }`}>
                                {stat.diff}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  ) : (
                    <div className="text-center py-8 text-slate-500 font-mono text-xs flex flex-col items-center gap-2">
                      <div className="w-8 h-8 rounded-full border-2 border-indigo-500/30 border-t-indigo-400 animate-spin"></div>
                      <span>Waiting for prompt instruction...</span>
                    </div>
                  )}
                </AnimatePresence>
              </div>

              {/* Bottom Decorative Data Chart */}
              <div className="border-t border-indigo-500/10 pt-4 flex items-center justify-between text-[10px] font-mono text-indigo-300/40">
                <span>QUERY EXECUTION TIME: 42ms</span>
                <span>ACCURACY PROBABILITY: 99.8%</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Brand Trust Section */}
        <div className="mt-24 text-center">
          <p className="text-xs md:text-sm font-semibold tracking-widest text-slate-500 uppercase mb-8">
            TRUSTED BY DATA ENGINEERS & PRODUCT TEAMS GLOBALLY
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 opacity-45 hover:opacity-75 transition-opacity duration-300">
            <span className="text-base font-bold tracking-tight text-white flex items-center gap-1.5 font-heading">
              <Database className="w-5 h-5 text-indigo-400" />
              Supabase
            </span>
            <span className="text-base font-bold tracking-tight text-white flex items-center gap-1.5 font-heading">
              <span className="text-violet-400">★</span> Vercel
            </span>
            <span className="text-base font-bold tracking-tight text-white flex items-center gap-1.5 font-heading">
              <Terminal className="w-5 h-5 text-pink-400" />
              Linear
            </span>
            <span className="text-base font-bold tracking-tight text-white flex items-center gap-1.5 font-heading">
              <Cpu className="w-5 h-5 text-teal-400" />
              Retool
            </span>
            <span className="text-base font-bold tracking-tight text-white flex items-center gap-1.5 font-heading">
              <ShieldAlert className="w-5 h-5 text-amber-400" />
              Sentry
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
