import Link from "next/link";
import PricingCalculator from "@/components/PricingCalculator";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { PRICING_TIERS } from "@/lib/data";
import { CheckCircle2, ArrowRight, Sparkles, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Transparent Research Pricing & ROI | Axiom Research Labs",
  description: "Calculate custom academic research pricing based on word count, academic level, and turnaround speed with Axiom Research Labs transparent pricing engine.",
};

export default function PricingPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 pb-20 pt-8">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <Badge variant="indigo">Transparent Rates</Badge>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
          Clear, Predictable Academic Pricing
        </h1>
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
          No hidden fees, no subscriptions. Use our real-time rate calculator below to get an exact cost breakdown for your research project.
        </p>
      </div>

      {/* Interactive Calculator */}
      <PricingCalculator />

      {/* Pricing Tiers Comparison */}
      <div className="space-y-10 pt-10 border-t border-slate-800">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <Badge variant="purple">Tier Comparison</Badge>
          <h2 className="text-3xl font-extrabold text-white">Choose Your Support Level</h2>
          <p className="text-slate-400 text-xs sm:text-sm">
            Select the tier aligned with your academic milestone and publication requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PRICING_TIERS.map((tier, idx) => (
            <Card
              key={idx}
              className={`flex flex-col justify-between h-full p-8 ${
                tier.popular
                  ? "bg-slate-900 border-indigo-500 shadow-2xl shadow-indigo-500/10 relative"
                  : "bg-slate-950/60 border-slate-800"
              }`}
            >
              {tier.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                  {tier.badge}
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <Badge variant={tier.popular ? "indigo" : "slate"}>{tier.academicLevel}</Badge>
                  <h3 className="text-xl font-bold text-white mt-2">{tier.name}</h3>
                  <p className="text-xs text-slate-400 mt-1">{tier.description}</p>
                </div>

                <div className="py-4 border-y border-slate-800/80">
                  <span className="text-3xl font-extrabold text-white font-mono">${tier.baseRate}</span>
                  <span className="text-xs text-slate-400 font-mono"> / word starting rate</span>
                </div>

                <ul className="space-y-3 text-xs text-slate-300">
                  {tier.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8 mt-8 border-t border-slate-800/80">
                <Link href={`/contact?academicLevel=${encodeURIComponent(tier.academicLevel)}`}>
                  <Button
                    size="md"
                    variant={tier.popular ? "primary" : "secondary"}
                    className="w-full justify-center"
                  >
                    <span>Select {tier.name}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>

    </div>
  );
}
