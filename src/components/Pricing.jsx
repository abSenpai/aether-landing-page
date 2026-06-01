import { useState } from 'react'
import { Check, HelpCircle, Sparkles, ArrowRight } from 'lucide-react'

export default function Pricing() {
  const [billingCycle, setBillingCycle] = useState('monthly') // 'monthly' | 'yearly'

  const plans = [
    {
      name: 'Starter',
      desc: 'Perfect for side projects and small indie developer applications.',
      priceMonthly: 0,
      priceYearly: 0,
      features: [
        'Connect 1 PostgreSQL/MySQL DB',
        '50 AI natural language queries / mo',
        'Basic pre-made dashboard templates',
        'Slack webhook alerts (max 2)',
        'Community forum support'
      ],
      cta: 'Start Free Trial',
      popular: false
    },
    {
      name: 'Pro Developer',
      desc: 'Ideal for scaling startups and fast-paced product engineering teams.',
      priceMonthly: 49,
      priceYearly: 39,
      features: [
        'Unlimited database connections',
        'Unlimited AI NLP database queries',
        'Custom dashboard builder & widgets',
        'Real-time alerts (Slack, Discord, Email)',
        'Shared collaborative workspaces (10 seats)',
        'Priority GPU query execution',
        'Next-day email support'
      ],
      cta: 'Get Pro Today',
      popular: true
    },
    {
      name: 'Enterprise Scale',
      desc: 'For large organizations needing custom models, safety compliance, and SLAs.',
      priceMonthly: 199,
      priceYearly: 159,
      features: [
        'Everything in Pro plan',
        'Dedicated fine-tuned LLM model instance',
        'HIPAA, SOC2, and GDPR compliant environment',
        'Unlimited team seats & custom roles',
        'SSO/SAML database authentication',
        'Dedicated account manager',
        '24/7 phone & SLA-backed support'
      ],
      cta: 'Contact Enterprise Sales',
      popular: false
    }
  ]

  return (
    <section id="pricing" className="py-24 relative bg-mesh bg-grid-overlay border-t border-indigo-500/10">
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] rounded-full bg-violet-500/5 blur-[120px] -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs md:text-sm font-semibold tracking-widest text-indigo-400 uppercase bg-indigo-500/10 px-3 py-1.5 rounded-full border border-indigo-500/20">
            PRICING SCHEME
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mt-6 mb-4 font-heading">
            Simple, honest pricing for developers
          </h2>
          <p className="text-base md:text-lg text-slate-400 font-sans max-w-2xl mx-auto">
            Choose a plan that matches your product scale. All paid subscriptions start with a 14-day risk-free trial. Cancel anytime.
          </p>
        </div>

        {/* Toggle Billing Cycle */}
        <div className="flex items-center justify-center gap-3 mb-16">
          <button
            onClick={() => setBillingCycle('monthly')}
            className={`px-4 py-2 text-sm font-bold rounded-xl transition-all duration-300 ${
              billingCycle === 'monthly'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Monthly
          </button>
          
          <button
            onClick={() => setBillingCycle('yearly')}
            className={`relative px-4 py-2 text-sm font-bold rounded-xl transition-all duration-300 flex items-center gap-1.5 ${
              billingCycle === 'yearly'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Yearly
            <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.5 rounded-md font-bold uppercase tracking-wider">
              Save 20%
            </span>
          </button>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-3xl border p-6 md:p-8 flex flex-col justify-between transition-all duration-300 ${
                plan.popular
                  ? 'bg-[#0f0a30]/80 border-indigo-500 shadow-[0_0_35px_rgba(99,102,241,0.25)] hover:shadow-[0_0_50px_rgba(99,102,241,0.35)] scale-105 z-10 lg:-translate-y-2'
                  : 'bg-[#08061e]/60 border-indigo-500/10 hover:border-indigo-500/30 hover:bg-[#0c092a]/70 hover:shadow-xl shadow-lg'
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-indigo-500 via-violet-500 to-pink-500 text-white text-[11px] font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full shadow-md flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 fill-current" />
                  Most Popular
                </div>
              )}

              {/* Plan Info */}
              <div className="space-y-4">
                <h3 className="text-xl md:text-2xl font-bold font-heading text-white">{plan.name}</h3>
                <p className="text-xs md:text-sm text-slate-400 font-sans leading-relaxed min-h-[48px]">{plan.desc}</p>
                
                {/* Price display */}
                <div className="pt-4 pb-2 border-b border-indigo-500/5 flex items-baseline gap-1">
                  <span className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white font-heading">
                    ${billingCycle === 'monthly' ? plan.priceMonthly : plan.priceYearly}
                  </span>
                  <span className="text-sm font-semibold text-slate-400">/ month</span>
                </div>

                {/* Features List */}
                <ul className="space-y-3.5 pt-6">
                  {plan.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-3 text-xs md:text-sm">
                      <div className="w-5 h-5 rounded-full bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 text-indigo-400">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-slate-300 font-medium font-sans leading-tight">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA Action Button */}
              <div className="pt-8">
                <a
                  href="#pricing"
                  className={`w-full py-3.5 rounded-xl font-bold text-sm md:text-base flex items-center justify-center gap-1.5 transition-all duration-300 ${
                    plan.popular
                      ? 'bg-indigo-600 text-white shadow-[0_0_20px_rgba(99,102,241,0.4)] hover:bg-indigo-500'
                      : 'bg-slate-900/80 text-slate-300 border border-slate-800 hover:text-white hover:bg-slate-950/80 hover:border-slate-700'
                  }`}
                >
                  {plan.cta}
                  <ArrowRight className="w-4 h-4" />
                </a>
                <p className="text-center text-[10px] text-slate-500 font-mono mt-3">
                  No credit card required for trial setup.
                </p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
