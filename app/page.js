import Link from "next/link";
import { 
  BookOpenCheck, 
  Sparkles, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  Award, 
  BarChart3, 
  FileText, 
  GraduationCap, 
  Users, 
  Check, 
  Clock, 
  HelpCircle,
  Layers,
  Search,
  Lock
} from "lucide-react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import PricingCalculator from "@/components/PricingCalculator";
import ServiceCard from "@/components/ServiceCard";
import TestimonialCard from "@/components/TestimonialCard";
import { getServicesAction, getTestimonialsAction } from "@/app/actions/content-actions";
import { FAQS } from "@/lib/data";

export default async function HomePage() {
  const services = await getServicesAction();
  const testimonials = await getTestimonialsAction();

  return (
    <div className="space-y-24 pb-20">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-12 md:pt-20 overflow-hidden">
        {/* Glowing Ambient Radial Backdrop */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-indigo-600/20 via-purple-600/10 to-transparent blur-[140px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Hero Content */}
            <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold tracking-wide">
                <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
                <span>Axiom Research Labs • axiomresearch.io</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1]">
                Precision Academic Writing & <span className="text-gradient-primary">Peer-Review Standard</span> Research.
              </h1>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0 font-normal">
                Accelerate your scholarly trajectory with custom doctoral dissertations, PRISMA 2020 meta-analyses, and biostatistical modeling crafted by verified PhD domain specialists.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <Link href="/contact">
                  <Button size="lg" variant="primary" className="w-full sm:w-auto shadow-xl shadow-indigo-500/25">
                    <span>Submit Research Brief</span>
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link href="/pricing">
                  <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                    <span>Calculate Fee Estimate</span>
                  </Button>
                </Link>
              </div>

              {/* Security & Guarantee Pills */}
              <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-400 font-mono">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  Turnitin & Zero-AI Certified
                </span>
                <span className="flex items-center gap-1.5">
                  <Lock className="w-4 h-4 text-indigo-400" />
                  100% Confidential NDA Protection
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-purple-400" />
                  Unlimited Defense Revisions
                </span>
              </div>
            </div>

            {/* Right Hero Card Preview */}
            <div className="lg:col-span-5">
              <Card className="border-indigo-500/30 bg-slate-950/80 backdrop-blur-2xl p-6 shadow-2xl relative space-y-6">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-emerald-400 animate-ping" />
                    <span className="text-xs font-mono text-slate-300 font-bold uppercase tracking-wider">
                      Live Project Intake Tracker
                    </span>
                  </div>
                  <Badge variant="indigo">AX-9842</Badge>
                </div>

                <div className="space-y-4 text-xs">
                  <div className="space-y-1">
                    <span className="text-[10px] text-slate-400 uppercase font-mono tracking-wider">Target Discipline</span>
                    <p className="font-bold text-white text-sm">Biomedical & Computational Genomics</p>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] text-slate-400 uppercase font-mono tracking-wider">Research Topic</span>
                    <p className="text-slate-300 italic font-serif">
                      "Systematic Literature Review of CRISPR-Cas12 Diagnostic Efficacy in Viral Pathogens"
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
                      <span className="text-[10px] text-slate-400 block font-mono">Scope Standard</span>
                      <span className="font-bold text-indigo-400">PRISMA 2020 Compliant</span>
                    </div>
                    <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
                      <span className="text-[10px] text-slate-400 block font-mono">Assigned Lead</span>
                      <span className="font-bold text-emerald-400">Post-Doc Fellow (Cambridge)</span>
                    </div>
                  </div>

                  <div className="pt-2 flex items-center justify-between text-slate-400 text-[11px]">
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-indigo-400" /> Delivery: 7 Days</span>
                    <span className="flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Turnitin &lt; 3%</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800 flex justify-between items-center text-xs">
                  <span className="text-slate-400 font-mono">Order Status:</span>
                  <Badge variant="emerald" className="animate-pulse">In Progress (Chapter 3)</Badge>
                </div>
              </Card>
            </div>

          </div>

          {/* Stats Bar */}
          <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: "Research Papers Completed", val: "14,200+", sub: "Across 45 Academic Disciplines" },
              { label: "Committee & Peer Approval", val: "99.4%", sub: "First-Pass Defense Success Rate" },
              { label: "PhD Subject Specialists", val: "280+", sub: "Stanford, Cambridge, MIT Alum" },
              { label: "Average Review Rating", val: "4.9 / 5.0", sub: "Based on 3,500+ Verified Audits" },
            ].map((stat, i) => (
              <Card key={i} className="bg-slate-900/60 border-slate-800/80 p-5 text-center sm:text-left">
                <span className="text-3xl font-extrabold text-white font-mono text-gradient-primary block">{stat.val}</span>
                <span className="text-xs font-bold text-slate-300 mt-1 block">{stat.label}</span>
                <span className="text-[11px] text-slate-500 block font-mono mt-0.5">{stat.sub}</span>
              </Card>
            ))}
          </div>

        </div>
      </section>

      {/* 2. ACADEMIC STANDARDS BANNER */}
      <section className="border-y border-slate-800/80 bg-slate-950/60 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
            Methodology & Indexing Compliance Standards
          </span>
          <div className="flex flex-wrap items-center justify-center gap-8 text-slate-400 text-sm font-semibold opacity-80">
            <span className="hover:text-indigo-400 transition">PRISMA 2020</span>
            <span>•</span>
            <span className="hover:text-indigo-400 transition">Nature / Springer Standard</span>
            <span>•</span>
            <span className="hover:text-indigo-400 transition">IEEE Formatting</span>
            <span>•</span>
            <span className="hover:text-indigo-400 transition">APA 7th & Chicago 17th</span>
            <span>•</span>
            <span className="hover:text-indigo-400 transition">PubMed / Scopus Guidelines</span>
          </div>
        </div>
      </section>

      {/* 3. DYNAMIC PRICING CALCULATOR SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-10">
          <Badge variant="indigo">Transparent Pricing</Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Calculate Your Research Fee in Seconds
          </h2>
          <p className="text-slate-400 text-sm">
            Select your word count, academic level, turnaround time, and included deliverable extras to view your instant quote.
          </p>
        </div>

        <PricingCalculator />
      </section>

      {/* 4. FEATURED RESEARCH SERVICES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4">
          <div className="space-y-3">
            <Badge variant="purple">Core Services</Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              Comprehensive Research Solutions
            </h2>
            <p className="text-slate-400 text-sm max-w-xl">
              From literature matrices to complex structural equation modeling, our specialists deliver rigorous scholarly work.
            </p>
          </div>
          <Link href="/services">
            <Button variant="outline" size="sm">
              <span>View All 6 Services</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </section>

      {/* 5. 4-STEP METHODOLOGY WORKFLOW */}
      <section className="bg-slate-950 border-y border-slate-800/80 py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <Badge variant="indigo">Methodological Rigor</Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              The Axiom 4-Stage Research Pipeline
            </h2>
            <p className="text-slate-400 text-sm">
              Every project undergoes systematic scoping, peer validation, and multi-tier quality checks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Protocol & Scoping Matrix",
                desc: "We formulate precise research questions (PICO/SPIDER framework) and define literature search matrices across PubMed, IEEE Xplore, and Web of Science.",
                icon: Search,
              },
              {
                step: "02",
                title: "Empirical Synthesis & Modeling",
                desc: "Our biostatisticians execute data extraction, RoB 2 risk-of-bias checks, and statistical modeling in R, STATA, or Python Jupyter environments.",
                icon: BarChart3,
              },
              {
                step: "03",
                title: "Scholarly Narrative Drafting",
                desc: "Your dedicated PhD lead writes clear, high-impact sections adhering strictly to APA 7th, Vancouver, or IEEE journal citation standards.",
                icon: FileText,
              },
              {
                step: "04",
                title: "Red-Team Review & Defense",
                desc: "An independent senior reviewer verifies Turnitin similarity (<3%) and AI scores before delivering final LaTeX/Word source files.",
                icon: ShieldCheck,
              },
            ].map((st) => {
              const IconComp = st.icon;
              return (
                <Card key={st.step} className="bg-slate-900/60 border-slate-800 p-6 space-y-4 relative">
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-extrabold font-mono text-indigo-500/40">{st.step}</span>
                    <div className="w-10 h-10 rounded-xl bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                      <IconComp className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-white">{st.title}</h3>
                  <p className="text-slate-400 text-xs leading-relaxed">{st.desc}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. VERIFIED TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="emerald">Verified Peer Feedback</Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Trusted by Researchers Worldwide
          </h2>
          <p className="text-slate-400 text-sm">
            Read how professors, PhD candidates, and principal investigators rely on Axiom Research Labs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((test) => (
            <TestimonialCard key={test.id} testimonial={test} />
          ))}
        </div>
      </section>

      {/* 7. FREQUENTLY ASKED QUESTIONS */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-4">
          <Badge variant="indigo">Questions & Answers</Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, idx) => (
            <Card key={idx} className="bg-slate-900/60 border-slate-800 p-6 space-y-2">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-indigo-400 flex-shrink-0" />
                {faq.question}
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed pl-6">
                {faq.answer}
              </p>
            </Card>
          ))}
        </div>
      </section>

      {/* 8. FINAL CALL TO ACTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="bg-gradient-to-r from-indigo-900/60 via-purple-900/40 to-slate-900 border-indigo-500/30 p-10 sm:p-16 text-center space-y-8 relative overflow-hidden">
          <div className="max-w-3xl mx-auto space-y-4 relative z-10">
            <Badge variant="indigo">Ready to Accelerate Your Research?</Badge>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight">
              Submit Your Research Brief & Get Matched with a PhD Specialist
            </h2>
            <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto">
              Receive a comprehensive scope outline, methodology plan, and transparent quote within 2 hours.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
            <Link href="/contact">
              <Button size="lg" variant="primary" className="w-full sm:w-auto shadow-2xl">
                <span>Start Project Intake Brief</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="/services">
              <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                <span>Browse Research Services</span>
              </Button>
            </Link>
          </div>
        </Card>
      </section>

    </div>
  );
}
