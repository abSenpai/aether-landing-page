import { useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, Calculator, HelpCircle, ArrowRight } from 'lucide-react'

export default function SavingsCalculator() {
  const [queries, setQueries] = useState(15) // In Millions (1M to 100M)
  const [hours, setHours] = useState(12) // Hours spent per developer per week (2h to 40h)
  const [devs, setDevs] = useState(5) // Number of developers in team (1 to 50)

  // Math logic
  const hoursSavedPerWeek = Math.round(hours * 0.75 * devs) // 75% efficiency gain
  const hoursSavedPerMonth = hoursSavedPerWeek * 4
  const dollarSavedPerMonth = hoursSavedPerMonth * 95 // $95/hour estimate
  
  // Queries analytics time saved
  const timeSavedSeconds = Math.round(queries * 8.5)

  return (
    <section id="calculator" className="py-24 relative bg-mesh bg-grid-overlay border-t border-indigo-500/10">
      <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-pink-500/5 blur-[100px] -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-flex items-center gap-1.5 text-xs md:text-sm font-semibold tracking-widest text-pink-400 uppercase bg-pink-500/10 px-3 py-1.5 rounded-full border border-pink-500/20">
              <Calculator className="w-3.5 h-3.5" />
              ROI CALCULATOR
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white font-heading leading-tight">
              See how much your team saves with Aether
            </h2>
            <p className="text-slate-400 font-sans leading-relaxed">
              Manually building data endpoints, query pipelines, and frontend charts is extremely expensive. Use the interactive ROI simulator to see the exact time and cost you reclaim.
            </p>
            <div className="p-4 bg-indigo-950/20 border border-indigo-500/10 rounded-2xl flex gap-3">
              <Sparkles className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
              <p className="text-xs text-indigo-200/90 leading-relaxed">
                <strong>How it works:</strong> Our calculation assumes a conservative 75% reduction in dashboard generation time, using a standard $95/hour average senior engineer rate.
              </p>
            </div>
          </div>

          {/* Right Interactive Card Column */}
          <div className="lg:col-span-7 bg-[#080620]/80 border border-indigo-500/20 rounded-3xl p-6 md:p-8 backdrop-blur-xl shadow-2xl relative">
            <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/10 rounded-full blur-2xl"></div>
            
            <div className="space-y-6">
              {/* Slider 1: Team Size */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-semibold text-slate-300">Engineering Team Size</span>
                  <span className="font-bold text-indigo-300 font-mono">{devs} {devs === 1 ? 'Dev' : 'Devs'}</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="50"
                  value={devs}
                  onChange={(e) => setDevs(parseInt(e.target.value))}
                  className="w-full h-2 bg-indigo-950 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                  <span>1 DEV</span>
                  <span>50 DEVS</span>
                </div>
              </div>

              {/* Slider 2: Dev hours spent */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-semibold text-slate-300">Manual Dashboard Building / Alert Setup</span>
                  <span className="font-bold text-indigo-300 font-mono">{hours} hrs/week per dev</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="40"
                  value={hours}
                  onChange={(e) => setHours(parseInt(e.target.value))}
                  className="w-full h-2 bg-indigo-950 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                  <span>2 HRS</span>
                  <span>40 HRS</span>
                </div>
              </div>

              {/* Slider 3: Monthly Queries */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-semibold text-slate-300">Monthly Analytics Queries Processed</span>
                  <span className="font-bold text-indigo-300 font-mono">{queries}M / mo</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="100"
                  value={queries}
                  onChange={(e) => setQueries(parseInt(e.target.value))}
                  className="w-full h-2 bg-indigo-950 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                  <span>1 MILLION</span>
                  <span>100 MILLION</span>
                </div>
              </div>

              {/* Results Grid Display */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-indigo-500/10">
                <div className="bg-[#0b082d]/60 border border-indigo-500/10 p-5 rounded-2xl relative overflow-hidden group">
                  <div className="text-xs text-slate-400 font-medium">Monthly Engineer Hours Saved</div>
                  <div className="text-3xl font-extrabold font-heading text-white mt-2 group-hover:scale-105 transition-transform duration-300">
                    {hoursSavedPerMonth.toLocaleString()} <span className="text-sm font-sans font-semibold text-indigo-300">hrs</span>
                  </div>
                  <div className="text-[10px] text-slate-500 mt-1 font-mono">⚡ 75% task efficiency increase</div>
                </div>

                <div className="bg-gradient-to-br from-indigo-950/40 to-violet-950/40 border border-violet-500/20 p-5 rounded-2xl relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/5 to-pink-500/5"></div>
                  <div className="text-xs text-slate-300 font-medium relative z-10">Calculated Dev Cost Saved</div>
                  <div className="text-3xl font-extrabold font-heading text-emerald-400 mt-2 relative z-10 group-hover:scale-105 transition-transform duration-300">
                    ${dollarSavedPerMonth.toLocaleString()}
                  </div>
                  <div className="text-[10px] text-slate-400 mt-1 relative z-10 font-mono">💰 Per month return of investment</div>
                </div>
              </div>

              <div className="bg-[#040212] border border-indigo-500/5 px-4 py-3 rounded-xl flex items-center justify-between text-xs font-mono text-slate-400">
                <span>AI OPTIMIZATION METRIC:</span>
                <span className="text-indigo-400 font-bold">~{timeSavedSeconds} hours analytics compute saved</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
