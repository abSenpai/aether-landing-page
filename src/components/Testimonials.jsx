import { Star, Quote, ChevronRight } from 'lucide-react'

export default function Testimonials() {
  const reviews = [
    {
      name: 'Sarah Jenkins',
      role: 'Lead Data Engineer',
      org: 'Supabase',
      avatar: 'SJ',
      gradient: 'from-pink-500 to-rose-500',
      text: 'Aether completely replaced our messy custom metabase dashboard script and internal cron alerts in under 10 minutes. Asking natural language questions and instantly getting robust PostgreSQL queries is absolute magic.'
    },
    {
      name: 'Devon Carter',
      role: 'CTO & Co-Founder',
      org: 'HypeStream',
      avatar: 'DC',
      gradient: 'from-violet-500 to-indigo-500',
      text: 'Our product managers can now analyze cohort behavior and complex checkout funnels entirely by themselves. It has reduced engineering interruptions by 80%, allowing us to focus on shipping core platform features.'
    },
    {
      name: 'Aiko Tanaka',
      role: 'Senior Product Manager',
      org: 'CloudScale',
      avatar: 'AT',
      gradient: 'from-emerald-400 to-teal-500',
      text: 'The predictive anomaly feature saved us from a critical database connection leak. It caught a slow spike in latency and messaged our engineering channel before the status checker even registered an issue.'
    },
    {
      name: 'Marcus Miller',
      role: 'Director of Analytics',
      org: 'Stripeflow',
      avatar: 'MM',
      gradient: 'from-amber-400 to-orange-500',
      text: 'I love how clean the shared developer workspaces are. We can drop an AI analysis link inside our Slack or Notion docs, and any teammate can open it, inspect the SQL logic, and tweak the sliders in real time.'
    },
    {
      name: 'Elena Rostova',
      role: 'VP of Platform Engineering',
      org: 'Vercelify',
      avatar: 'ER',
      gradient: 'from-blue-500 to-cyan-500',
      text: 'Aether feels like a natural extension of our database client, but powered by high-fidelity AI. The Tailwind v4 dashboard UI is highly responsive, gorgeous, and incredibly fast to navigate.'
    },
    {
      name: 'Justin Liang',
      role: 'Senior Data Scientist',
      org: 'CodeSphere',
      avatar: 'JL',
      gradient: 'from-fuchsia-500 to-purple-600',
      text: 'Integrating PostgreSQL, HubSpot, and Stripe data was a nightmare. Aether makes it simple, allowing multi-schema queries in unified natural language. Highly recommended for modern product engineering teams.'
    }
  ]

  return (
    <section id="testimonials" className="py-24 relative bg-slate-950/40 border-t border-indigo-500/10">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-indigo-500/5 blur-[120px] -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs md:text-sm font-semibold tracking-widest text-violet-400 uppercase bg-violet-500/10 px-3 py-1.5 rounded-full border border-violet-500/20">
            TESTIMONIALS & REVIEWS
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mt-6 mb-4 font-heading">
            Loved by data teams at modern product startups
          </h2>
          <p className="text-base md:text-lg text-slate-400 font-sans max-w-2xl mx-auto">
            See how high-performing engineering and product teams use Aether to democratize analytics and trigger intelligent database alerts.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((rev, index) => (
            <div
              key={index}
              className="group relative bg-[#08061e]/50 border border-indigo-500/10 hover:border-indigo-500/30 rounded-3xl p-6 md:p-8 hover:bg-[#0c092a]/70 transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-lg hover:shadow-indigo-500/5"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 text-indigo-400 group-hover:scale-110 transition-transform duration-300">
                <Quote className="w-10 h-10 transform rotate-180" />
              </div>

              <div>
                {/* 5 Stars */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <p className="text-sm md:text-base text-slate-300 leading-relaxed font-sans italic">
                  "{rev.text}"
                </p>
              </div>

              {/* User Bio */}
              <div className="flex items-center gap-4 mt-8 pt-6 border-t border-indigo-500/5">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${rev.gradient} flex items-center justify-center font-bold text-xs text-white shadow-md`}>
                  {rev.avatar}
                </div>
                <div className="min-w-0">
                  <h4 className="text-sm font-bold text-white font-heading">{rev.name}</h4>
                  <p className="text-[11px] text-slate-400 font-medium truncate">
                    {rev.role} at <span className="text-indigo-400 font-bold">{rev.org}</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA for documentation */}
        <div className="mt-16 text-center">
          <a
            href="#pricing"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-400 hover:text-indigo-300 transition-colors group"
          >
            Read all customer case studies
            <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  )
}
