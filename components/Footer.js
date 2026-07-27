import Link from "next/link";
import { BookOpen, ShieldCheck, Mail, Lock, ExternalLink } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 pt-16 pb-12 relative overflow-hidden">
      {/* Subtle Glow Background */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-indigo-600/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-900">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-xl font-bold text-white tracking-tight">
                  AXIOM <span className="text-indigo-400 font-medium">RESEARCH</span>
                </span>
                <span className="text-xs font-mono text-slate-400 block tracking-wider">
                  axiomresearch.io
                </span>
              </div>
            </Link>

            <p className="text-slate-400 text-sm leading-relaxed max-w-md">
              Axiom Research Labs provides high-impact academic writing, systematic literature synthesis, biostatistics, and publication-ready manuscript drafting powered by verified PhD domain specialists.
            </p>

            <div className="flex items-center gap-4 pt-2">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-300">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Zero AI & Turnitin Certified</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-300">
                <Lock className="w-4 h-4 text-indigo-400" />
                <span>Strict NDA Protected</span>
              </div>
            </div>
          </div>

          {/* Nav Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-300">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="text-slate-400 hover:text-white transition">Home</Link></li>
              <li><Link href="/services" className="text-slate-400 hover:text-white transition">Research Services</Link></li>
              <li><Link href="/pricing" className="text-slate-400 hover:text-white transition">Pricing Calculator</Link></li>
              <li><Link href="/contact" className="text-slate-400 hover:text-white transition">Submit Project Brief</Link></li>
              <li><Link href="/admin" className="text-slate-400 hover:text-indigo-400 transition font-medium flex items-center gap-1">Admin Portal <ExternalLink className="w-3 h-3" /></Link></li>
            </ul>
          </div>

          {/* Research Areas */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-300">Disciplines</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>Biomedical & Life Sciences</li>
              <li>Data Science & Econometrics</li>
              <li>Computer Science & AI</li>
              <li>Clinical Psychology & Medicine</li>
              <li>Social Sciences & Humanities</li>
            </ul>
          </div>

          {/* Contact / Supabase Specs */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-300">Contact & Support</h4>
            <div className="space-y-2 text-sm text-slate-400">
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-indigo-400" />
                <span>inquiry@axiomresearch.io</span>
              </p>
              <p className="text-xs leading-relaxed text-slate-500 pt-2 border-t border-slate-900">
                Built with Next.js 15 App Router, Tailwind CSS, shadcn/ui primitives, and Supabase Auth, DB & Storage.
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} Axiom Research Labs (axiomresearch.io). All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-slate-300 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-300 cursor-pointer">Terms of Service</span>
            <span className="hover:text-slate-300 cursor-pointer">Academic Integrity Policy</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
