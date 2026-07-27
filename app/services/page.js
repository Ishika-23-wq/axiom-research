import Link from "next/link";
import { getServicesAction } from "@/app/actions/content-actions";
import ServiceCard from "@/components/ServiceCard";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { CheckCircle2, ArrowRight, ShieldCheck, FileCheck, Code2, Layers } from "lucide-react";

export const metadata = {
  title: "Research Writing Services & Deliverables | Axiom Research Labs",
  description: "Explore Axiom Research Labs services: Doctoral dissertations, PRISMA 2020 systematic reviews, biostatistical analysis in R/Python, Q1 journal manuscript drafting, and grant protocols.",
};

export default async function ServicesPage() {
  const services = await getServicesAction();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 pb-20 pt-8">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <Badge variant="indigo">Academic Services Catalog</Badge>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
          Peer-Review Standard Research Services
        </h1>
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
          Every deliverable is crafted from scratch according to international scholarly standards (PRISMA 2020, IEEE, APA 7th) and verified by native PhD domain specialists.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>

      {/* Deliverable Quality Standards */}
      <Card className="bg-slate-950/80 border-indigo-500/20 p-8 sm:p-12 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <Badge variant="purple">Guaranteed Deliverable Standards</Badge>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            What Every Axiom Research Project Includes
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm">
            We operate with complete transparency and zero compromises on academic integrity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-900/60 p-6 rounded-2xl border border-slate-800 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">Turnitin & Zero-AI Verification</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Every deliverable includes an official Turnitin similarity report (&lt; 3%) and an AI-detection certificate verifying 100% human scholarly writing.
            </p>
          </div>

          <div className="bg-slate-900/60 p-6 rounded-2xl border border-slate-800 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
              <Code2 className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">Raw Datasets & Script Export</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Empirical modeling includes fully annotated R scripts, Python Jupyter notebooks, or Stata syntax files for 100% reproducible science.
            </p>
          </div>

          <div className="bg-slate-900/60 p-6 rounded-2xl border border-slate-800 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
              <FileCheck className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">Unlimited Defense Revisions</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Your assigned PhD writer will adjust literature matrices, formatting, or methodological chapters based on advisor or reviewer feedback.
            </p>
          </div>
        </div>

        <div className="text-center pt-4">
          <Link href="/contact">
            <Button size="lg" variant="primary">
              <span>Submit Project Brief Now</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </Card>

    </div>
  );
}
