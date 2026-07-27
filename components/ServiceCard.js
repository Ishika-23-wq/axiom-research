import Link from "next/link";
import { CheckCircle2, ArrowRight, GraduationCap, BookOpenCheck, BarChart3, FileText, Target, Sparkles } from "lucide-react";
import Card from "./ui/Card";
import Badge from "./ui/Badge";
import Button from "./ui/Button";

const iconMap = {
  GraduationCap: GraduationCap,
  BookOpenCheck: BookOpenCheck,
  BarChart3: BarChart3,
  FileText: FileText,
  Target: Target,
  Sparkles: Sparkles,
};

export default function ServiceCard({ service }) {
  const IconComponent = iconMap[service.icon] || BookOpenCheck;

  return (
    <Card hoverable className="flex flex-col justify-between h-full group border-slate-800/80">
      <div className="space-y-4">
        {/* Top Badges */}
        <div className="flex items-center justify-between">
          <Badge variant={service.popular ? "purple" : "indigo"}>
            {service.category}
          </Badge>
          {service.popular && (
            <span className="text-[10px] uppercase font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
              Most Requested
            </span>
          )}
        </div>

        {/* Icon & Title */}
        <div className="space-y-2">
          <div className="w-12 h-12 rounded-xl bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
            <IconComponent className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors">
            {service.title}
          </h3>
          <p className="text-slate-400 text-xs leading-relaxed line-clamp-3">
            {service.shortDesc}
          </p>
        </div>

        {/* Key Features */}
        <ul className="space-y-2 pt-2 border-t border-slate-800/60">
          {service.features.slice(0, 3).map((feat, idx) => (
            <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Pricing Rate & Action */}
      <div className="pt-6 mt-6 border-t border-slate-800/80 flex items-center justify-between">
        <div>
          <span className="text-[10px] text-slate-500 uppercase tracking-wider block">Starting Rate</span>
          <span className="text-sm font-bold font-mono text-indigo-400">
            ${service.ratePerWord}/word
          </span>
          <span className="text-[10px] text-slate-400 block font-mono">({service.turnaround})</span>
        </div>

        <Link href={`/contact?serviceId=${service.id}&serviceName=${encodeURIComponent(service.title)}`}>
          <Button size="sm" variant="outline" className="group-hover:bg-indigo-600 group-hover:text-white group-hover:border-indigo-500 transition-all">
            <span>Select</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Button>
        </Link>
      </div>
    </Card>
  );
}
