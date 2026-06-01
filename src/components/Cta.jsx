import { useState } from 'react'
import { Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react'

export default function Cta() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email.trim() !== '') {
      setSubmitted(true)
      setEmail('')
    }
  }

  return (
    <section className="py-24 relative overflow-hidden bg-slate-950/20 border-t border-indigo-500/10">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full bg-violet-600/10 blur-[150px] -z-10 animate-pulse"></div>

      <div className="max-w-5xl mx-auto px-6 md:px-8">
        
        {/* Glowing Gradient Container Card */}
        <div className="relative rounded-3xl overflow-hidden border border-indigo-500/30 bg-gradient-to-br from-[#0c082b] via-[#050314] to-[#12072e] p-8 md:p-12 shadow-[0_0_50px_rgba(99,102,241,0.15)] flex flex-col items-center text-center">
          <div className="absolute inset-0 bg-grid-overlay opacity-40"></div>
          
          <div className="relative z-10 space-y-6 max-w-2xl">
            <span className="inline-flex items-center gap-1 text-xs md:text-sm font-semibold tracking-widest text-indigo-300 uppercase bg-indigo-500/15 px-3 py-1.5 rounded-full border border-indigo-500/30">
              <Sparkles className="w-3.5 h-3.5 fill-current" />
              GET STARTED IN 3 MINUTES
            </span>
            
            <h2 className="text-3xl md:text-5xl font-extrabold text-white font-heading leading-tight">
              Bring real-time intelligence to your product team today
            </h2>
            
            <p className="text-sm md:text-base text-slate-400 font-sans leading-relaxed">
              Stop coding manual graphs. Deploy read-only Aether pipelines in seconds, ask natural questions, and secure high-fidelity answers immediately.
            </p>

            {submitted ? (
              <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex flex-col items-center gap-2 max-w-md mx-auto">
                <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                <h4 className="text-sm font-bold text-white font-heading">Successfully registered your slot!</h4>
                <p className="text-xs text-slate-400 text-center">
                  We have sent a secure invitation link to your inbox. Let's configure your database next!
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center gap-3 max-w-lg mx-auto pt-4">
                <input
                  type="email"
                  required
                  placeholder="Enter your work email..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full sm:flex-1 px-5 py-4 rounded-xl border border-indigo-500/20 bg-slate-950/80 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-sans"
                />
                
                <button
                  type="submit"
                  className="w-full sm:w-auto relative group overflow-hidden px-6 py-4 rounded-xl text-sm font-bold text-white bg-indigo-600 shadow-lg shadow-indigo-600/30 hover:shadow-indigo-600/50 shrink-0 transition-all duration-300"
                >
                  <span className="relative z-10 flex items-center justify-center gap-1.5">
                    Start Free Trial
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-violet-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </button>
              </form>
            )}

            {/* Micro details */}
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-6 text-[11px] md:text-xs text-slate-500 font-medium uppercase tracking-wider">
              <span>⚡ 14-DAY RISK-FREE TRIAL</span>
              <span className="hidden sm:inline">•</span>
              <span>🛡️ SOC2 CERTIFIED PIPELINES</span>
              <span className="hidden sm:inline">•</span>
              <span>🔒 READ-ONLY ENCRYPTED DATA</span>
            </div>

          </div>
        </div>

      </div>
    </section>
  )
}
