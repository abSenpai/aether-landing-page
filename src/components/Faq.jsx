import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus, HelpCircle } from 'lucide-react'

export default function Faq() {
  const [activeIndex, setActiveIndex] = useState(null)

  const faqs = [
    {
      q: 'Does Aether store our production database data?',
      a: 'Absolutely not. Aether acts as a secure analytics query runner. When you submit natural language instructions, our fine-tuned AI model converts them to optimized read-only SQL commands. These queries execute in real-time on your database, returning only aggregate results (like numbers, rows, or lists) which are displayed on your dashboard. Your full raw row data never enters our servers or fine-tunes our LLMs.'
    },
    {
      q: 'Which database engines and platforms do you support?',
      a: 'We support PostgreSQL (including Supabase, Neon, Render, AWS RDS, GCP Cloud SQL), MySQL, CockroachDB, Snowflake, BigQuery, and MongoDB. Connect any instance safely with standard TLS certificates or SSH tunnel configurations.'
    },
    {
      q: 'Is our connection credentials and database structure secure?',
      a: 'Yes, security is our top engineering priority. Connection details are encrypted using AES-256 at rest, utilizing master keys stored safely in AWS KMS HSMs. We also support read-only client profiles, database role isolation, and connecting via SSH jump servers.'
    },
    {
      q: 'Can we configure custom Slack, Discord, and PagerDuty alert triggers?',
      a: 'Yes. You can write alerts like "Alert #engineering on Slack if transaction volume decreases by 20% compared to yesterday." Aether automatically translates this into scheduled health check cron routines that check metrics and fire payload alerts immediately.'
    },
    {
      q: 'How does the 14-day free trial work?',
      a: 'You can sign up for the Pro plan with no credit card required. You get unlimited access to connect databases, run NLP queries, set up dashboards, and add team members. After 14 days, we will ask you to insert your credit card to continue your subscription.'
    },
    {
      q: 'Do you offer custom LLM fine-tuning or on-premise setups?',
      a: 'Yes. For our Enterprise partners, we can fine-tune private GPT/Claude instances on your database schema definitions (DDL models, column names, relationship schemas) so SQL generation reaches 99.9% accuracy without leaking data context. Contact our enterprise sales team for on-premise options.'
    }
  ]

  const handleToggle = (index) => {
    if (activeIndex === index) {
      setActiveIndex(null)
    } else {
      setActiveIndex(index)
    }
  }

  return (
    <section id="faq" className="py-24 relative bg-slate-950/20 border-t border-indigo-500/10">
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-violet-600/5 blur-[120px] -z-10"></div>
      
      <div className="max-w-4xl mx-auto px-6 md:px-8">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <span className="text-xs md:text-sm font-semibold tracking-widest text-pink-400 uppercase bg-pink-500/10 px-3 py-1.5 rounded-full border border-pink-500/20">
            <HelpCircle className="w-3.5 h-3.5 inline mr-1" />
            QUESTIONS & ANSWERS
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mt-6 mb-4 font-heading">
            Frequently Asked Questions
          </h2>
          <p className="text-base md:text-lg text-slate-400 font-sans max-w-2xl mx-auto">
            Got questions about security, SQL compilation, or data privacy? We have got you covered.
          </p>
        </div>

        {/* Accordions Stack */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index
            return (
              <div
                key={index}
                className={`rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? 'bg-[#0f0b32]/50 border-indigo-500/30'
                    : 'bg-[#08061e]/50 border-indigo-500/5 hover:border-indigo-500/20'
                }`}
              >
                {/* Accordion Header */}
                <button
                  onClick={() => handleToggle(index)}
                  className="w-full flex items-center justify-between p-5 md:p-6 text-left"
                >
                  <span className="text-sm md:text-base font-bold text-white font-heading">
                    {faq.q}
                  </span>
                  <div className={`p-1.5 rounded-lg border transition-all duration-300 shrink-0 ml-4 ${
                    isOpen 
                      ? 'bg-indigo-600 border-indigo-500 text-white' 
                      : 'bg-indigo-950/20 border-indigo-500/10 text-indigo-400'
                  }`}>
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                {/* Accordion Content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 md:px-6 md:pb-6 text-xs md:text-sm text-slate-400 font-sans leading-relaxed border-t border-indigo-500/5 pt-4">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
