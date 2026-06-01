import { Sparkles, ArrowRight, Activity, Bell, Share2, Layers } from 'lucide-react'

export default function BentoFeatures() {
  return (
    <section id="features" className="py-24 relative bg-slate-950/20">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-violet-600/5 blur-[120px] -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs md:text-sm font-semibold tracking-widest text-indigo-400 uppercase bg-indigo-500/10 px-3 py-1.5 rounded-full border border-indigo-500/20">
            FEATURES PREVIEW
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mt-6 mb-4 font-heading">
            Everything you need to master your application data
          </h2>
          <p className="text-base md:text-lg text-slate-400 font-sans max-w-2xl mx-auto">
            Traditional dashboards take weeks to build and get stale fast. Aether auto-generates responsive dashboards and alert workflows instantly.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-12 gap-6">
          {/* Card 1: AI Insight Engine (Large - 8 Columns on lg) */}
          <div className="col-span-12 lg:col-span-8 group relative rounded-3xl border border-indigo-500/10 bg-[#08061f]/60 hover:bg-[#0c092c]/80 transition-all duration-300 p-6 md:p-8 flex flex-col justify-between overflow-hidden shadow-lg shadow-indigo-950/10 hover:shadow-indigo-500/5">
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/5 via-transparent to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-6 group-hover:scale-110 transition-transform duration-300">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-white font-heading mb-2">
                Automated NLP Insight Engine
              </h3>
              <p className="text-sm md:text-base text-slate-400 font-sans leading-relaxed max-w-xl">
                Type what you need, like "Graph our revenue this week compared to last week". Aether understands your PostgreSQL queries, generates SQL under the hood, and presents instant charts.
              </p>
            </div>

            {/* Visual Demo Area */}
            <div className="mt-8 relative bg-[#040212]/90 border border-indigo-500/10 rounded-2xl p-4 md:p-6 overflow-hidden">
              <div className="flex justify-between items-center text-[10px] font-mono text-indigo-400/60 mb-4 border-b border-indigo-500/5 pb-2">
                <span>SQL WORKSPACE</span>
                <span>STATUS: STABLE</span>
              </div>
              <div className="font-mono text-xs md:text-sm text-indigo-200/90 space-y-2 mb-4 leading-relaxed">
                <p className="text-slate-500">// Auto-generated SQL statement</p>
                <p>
                  <span className="text-pink-400">SELECT</span> DATE_TRUNC(<span className="text-violet-400">'day'</span>, created_at) <span className="text-pink-400">AS</span> date,
                </p>
                <p>
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;SUM(amount) <span className="text-pink-400">AS</span> revenue
                </p>
                <p>
                  <span className="text-pink-400">FROM</span> transactions
                </p>
                <p>
                  <span className="text-pink-400">WHERE</span> created_at &gt;= NOW() - INTERVAL <span className="text-violet-400">'7 days'</span>
                </p>
                <p>
                  <span className="text-pink-400">GROUP BY</span> 1 <span className="text-pink-400">ORDER BY</span> 1;
                </p>
              </div>

              {/* Graphical Line Bars */}
              <div className="flex items-end gap-2.5 h-20 pt-4 border-t border-indigo-500/5">
                <div className="w-full bg-indigo-500/10 group-hover:bg-indigo-500/25 h-[40%] rounded-md transition-all duration-700 delay-100 flex items-center justify-center text-[9px] font-mono text-indigo-300">$12k</div>
                <div className="w-full bg-indigo-500/15 group-hover:bg-indigo-500/30 h-[55%] rounded-md transition-all duration-700 delay-200 flex items-center justify-center text-[9px] font-mono text-indigo-300">$18k</div>
                <div className="w-full bg-indigo-500/20 group-hover:bg-indigo-500/45 h-[80%] rounded-md transition-all duration-700 delay-300 flex items-center justify-center text-[9px] font-mono text-indigo-300">$24k</div>
                <div className="w-full bg-indigo-500/30 group-hover:bg-indigo-500/60 h-[70%] rounded-md transition-all duration-700 delay-400 flex items-center justify-center text-[9px] font-mono text-indigo-300">$21k</div>
                <div className="w-full bg-gradient-to-t from-indigo-600 to-violet-500 h-[95%] rounded-md shadow-[0_0_15px_rgba(99,102,241,0.3)] flex items-center justify-center text-[9px] font-mono text-white">$31k</div>
              </div>
            </div>
          </div>

          {/* Card 2: Smart Anomalies (Small - 4 Columns on lg) */}
          <div className="col-span-12 lg:col-span-4 group relative rounded-3xl border border-indigo-500/10 bg-[#08061f]/60 hover:bg-[#0c092c]/80 transition-all duration-300 p-6 md:p-8 flex flex-col justify-between overflow-hidden shadow-lg shadow-indigo-950/10 hover:shadow-indigo-500/5">
            <div className="absolute inset-0 bg-gradient-to-br from-pink-500/5 via-transparent to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

            <div className="relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-400 mb-6 group-hover:scale-110 transition-transform duration-300">
                <Bell className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white font-heading mb-2">
                Predictive Anomalies
              </h3>
              <p className="text-sm text-slate-400 font-sans leading-relaxed">
                Receive proactive alerts before things break. The engine identifies traffic spikes, transaction declines, or API errors and alerts Slack immediately.
              </p>
            </div>

            {/* Mock Notification Stack */}
            <div className="mt-8 space-y-2.5">
              <div className="p-3 bg-rose-500/10 border border-rose-500/20 rounded-xl flex items-center gap-3">
                <Activity className="w-4 h-4 text-rose-400 shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-bold text-rose-300">CRITICAL ERROR (S3 Bucket)</div>
                  <div className="text-[10px] text-slate-400 truncate">Response latencies exceeded 1,200ms...</div>
                </div>
                <span className="text-[9px] font-mono text-rose-400/80">Just now</span>
              </div>
              
              <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl flex items-center gap-3 opacity-80 hover:opacity-100 transition-opacity">
                <Activity className="w-4 h-4 text-amber-400 shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-bold text-amber-300">SQL SPIKE WARNING</div>
                  <div className="text-[10px] text-slate-400 truncate">Database connections near 85% capacity...</div>
                </div>
                <span className="text-[9px] font-mono text-amber-400/80">4m ago</span>
              </div>
            </div>
          </div>

          {/* Card 3: Integrations Schema (Small - 4 Columns on lg) */}
          <div className="col-span-12 lg:col-span-4 group relative rounded-3xl border border-indigo-500/10 bg-[#08061f]/60 hover:bg-[#0c092c]/80 transition-all duration-300 p-6 md:p-8 flex flex-col justify-between overflow-hidden shadow-lg shadow-indigo-950/10 hover:shadow-indigo-500/5">
            <div className="absolute inset-0 bg-gradient-to-bl from-violet-500/5 via-transparent to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

            <div className="relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-6 group-hover:scale-110 transition-transform duration-300">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white font-heading mb-2">
                Multi-Source Synced
              </h3>
              <p className="text-sm text-slate-400 font-sans leading-relaxed">
                Connect multiple schemas in minutes. Merge HubSpot data, Stripe revenue records, and internal PostgreSQL user databases in unified SQL queries.
              </p>
            </div>

            {/* Schema visual layout */}
            <div className="mt-8 flex items-center justify-between px-2 py-4 bg-[#040212]/50 border border-indigo-500/5 rounded-2xl">
              <div className="px-2.5 py-1.5 rounded-lg bg-indigo-950/40 border border-indigo-500/10 text-[10px] font-mono text-indigo-300">
                stripe_sync
              </div>
              <div className="h-0.5 flex-1 bg-gradient-to-r from-indigo-500/20 via-violet-500/50 to-pink-500/20 relative">
                <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-violet-400 animate-ping"></span>
              </div>
              <div className="px-2.5 py-1.5 rounded-lg bg-pink-950/40 border border-pink-500/10 text-[10px] font-mono text-pink-300">
                user_db
              </div>
            </div>
          </div>

          {/* Card 4: Collab workspace (Large - 8 Columns on lg) */}
          <div className="col-span-12 lg:col-span-8 group relative rounded-3xl border border-indigo-500/10 bg-[#08061f]/60 hover:bg-[#0c092c]/80 transition-all duration-300 p-6 md:p-8 flex flex-col justify-between overflow-hidden shadow-lg shadow-indigo-950/10 hover:shadow-indigo-500/5">
            <div className="absolute inset-0 bg-gradient-to-tl from-indigo-500/5 via-transparent to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

            <div className="relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400 mb-6 group-hover:scale-110 transition-transform duration-300">
                <Share2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-white font-heading mb-2">
                Shared Developer Workspace
              </h3>
              <p className="text-sm md:text-base text-slate-400 font-sans leading-relaxed max-w-xl">
                Share dashboards, queries, and predictive graphs with team members using standard web links. Collaborate together in real-time with cursor coordinates and interactive notes.
              </p>
            </div>

            {/* Interactive Users List */}
            <div className="mt-8 flex flex-col md:flex-row items-start md:items-center gap-6 justify-between border-t border-indigo-500/5 pt-6">
              <div className="flex -space-x-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-rose-400 to-pink-500 flex items-center justify-center border-2 border-slate-950 text-[11px] font-bold text-white">
                  AM
                </div>
                <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-teal-400 to-emerald-500 flex items-center justify-center border-2 border-slate-950 text-[11px] font-bold text-white">
                  JS
                </div>
                <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-400 to-violet-500 flex items-center justify-center border-2 border-slate-950 text-[11px] font-bold text-white">
                  RD
                </div>
                <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-amber-400 to-orange-500 flex items-center justify-center border-2 border-slate-950 text-[11px] font-bold text-white">
                  TH
                </div>
              </div>
              <div className="text-xs text-indigo-300/80 bg-indigo-950/30 px-3 py-1.5 rounded-lg border border-indigo-500/10 font-medium flex items-center gap-2">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                4 Active Collaborators Coding Now
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
