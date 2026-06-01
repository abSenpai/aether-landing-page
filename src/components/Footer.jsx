import { Sparkles, MessageSquare, Terminal } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-indigo-500/10 bg-[#020014] relative overflow-hidden pt-20 pb-12">
      <div className="absolute bottom-0 right-0 w-[400px] h-[200px] rounded-full bg-violet-600/5 blur-[100px] -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Footer Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 mb-16">
          
          {/* Logo & Pitch column */}
          <div className="lg:col-span-2 space-y-5">
            <a href="#" className="flex items-center gap-2 group">
              <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-600 to-violet-500 shadow-[0_0_15px_rgba(99,102,241,0.4)]">
                <Sparkles className="w-4.5 h-4.5 text-white" />
              </div>
              <span className="font-heading font-bold text-lg tracking-tight text-white">
                Aether
              </span>
            </a>
            
            <p className="text-xs md:text-sm text-slate-400 font-sans leading-relaxed max-w-sm">
              Democratizing database analytics through real-time natural language query engines. Built by design engineers for modern development workspaces.
            </p>
            
            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg border border-slate-800 hover:border-slate-700 bg-slate-950/50 hover:bg-slate-900/60 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                aria-label="GitHub Account"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg border border-slate-800 hover:border-slate-700 bg-slate-950/50 hover:bg-slate-900/60 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                aria-label="Twitter Account"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                </svg>
              </a>
              <a
                href="https://discord.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg border border-slate-800 hover:border-slate-700 bg-slate-950/50 hover:bg-slate-900/60 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                aria-label="Discord Account"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Columns 2-5 */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-white font-heading uppercase tracking-wider">Product</h4>
            <ul className="space-y-2.5">
              <li><a href="#features" className="text-xs md:text-sm text-slate-400 hover:text-indigo-400 transition-colors">Features</a></li>
              <li><a href="#features" className="text-xs md:text-sm text-slate-400 hover:text-indigo-400 transition-colors">Integrations</a></li>
              <li><a href="#calculator" className="text-xs md:text-sm text-slate-400 hover:text-indigo-400 transition-colors">ROI Calculator</a></li>
              <li><a href="#pricing" className="text-xs md:text-sm text-slate-400 hover:text-indigo-400 transition-colors">Pricing</a></li>
              <li><a href="#faq" className="text-xs md:text-sm text-slate-400 hover:text-indigo-400 transition-colors">Security docs</a></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs font-bold text-white font-heading uppercase tracking-wider">Resources</h4>
            <ul className="space-y-2.5">
              <li><a href="#faq" className="text-xs md:text-sm text-slate-400 hover:text-indigo-400 transition-colors">Documentation</a></li>
              <li><a href="#faq" className="text-xs md:text-sm text-slate-400 hover:text-indigo-400 transition-colors">API Client Spec</a></li>
              <li><a href="#faq" className="text-xs md:text-sm text-slate-400 hover:text-indigo-400 transition-colors">Database Guides</a></li>
              <li><a href="#faq" className="text-xs md:text-sm text-slate-400 hover:text-indigo-400 transition-colors">System Status</a></li>
              <li><a href="#faq" className="text-xs md:text-sm text-slate-400 hover:text-indigo-400 transition-colors">Developer Blog</a></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs font-bold text-white font-heading uppercase tracking-wider">Company</h4>
            <ul className="space-y-2.5">
              <li><a href="#features" className="text-xs md:text-sm text-slate-400 hover:text-indigo-400 transition-colors">About Aether</a></li>
              <li><a href="#features" className="text-xs md:text-sm text-slate-400 hover:text-indigo-400 transition-colors">Careers (We're hiring)</a></li>
              <li><a href="#features" className="text-xs md:text-sm text-slate-400 hover:text-indigo-400 transition-colors">Brand Assets</a></li>
              <li><a href="#features" className="text-xs md:text-sm text-slate-400 hover:text-indigo-400 transition-colors">Press Materials</a></li>
              <li><a href="#features" className="text-xs md:text-sm text-slate-400 hover:text-indigo-400 transition-colors">Contact Relations</a></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs font-bold text-white font-heading uppercase tracking-wider">Legal</h4>
            <ul className="space-y-2.5">
              <li><a href="#pricing" className="text-xs md:text-sm text-slate-400 hover:text-indigo-400 transition-colors">Terms of Service</a></li>
              <li><a href="#pricing" className="text-xs md:text-sm text-slate-400 hover:text-indigo-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#pricing" className="text-xs md:text-sm text-slate-400 hover:text-indigo-400 transition-colors">DPA Agreement</a></li>
              <li><a href="#pricing" className="text-xs md:text-sm text-slate-400 hover:text-indigo-400 transition-colors">HIPAA Compliance</a></li>
              <li><a href="#pricing" className="text-xs md:text-sm text-slate-400 hover:text-indigo-400 transition-colors">Subprocessors</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Sub-Footer Info */}
        <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-[11px] md:text-xs text-slate-500 font-medium font-sans">
            © {new Date().getFullYear()} Aether Technologies Inc. All rights reserved.
          </div>
          
          <div className="flex items-center gap-1 text-[11px] md:text-xs text-slate-500 font-mono">
            <span>Powered by design engineering at</span>
            <a href="https://21st.dev" target="_blank" rel="noreferrer" className="text-indigo-400/80 hover:text-indigo-300 font-bold underline transition-colors">
              21st.dev
            </a>
          </div>
        </div>

      </div>
    </footer>
  )
}
