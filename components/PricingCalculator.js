"use client";

import { useState } from "react";
import Link from "next/link";
import { Calculator, CheckCircle2, ArrowRight, Sparkles, Sliders } from "lucide-react";
import Button from "./ui/Button";
import Card from "./ui/Card";
import Badge from "./ui/Badge";
import { formatCurrency } from "@/lib/utils";

export default function PricingCalculator({ defaultService = "Doctoral Dissertation" }) {
  const [wordCount, setWordCount] = useState(3500);
  const [academicLevel, setAcademicLevel] = useState("Doctoral (PhD)");
  const [turnaroundDays, setTurnaroundDays] = useState(7);
  const [addons, setAddons] = useState({
    plagiarismReport: true,
    codeExport: false,
    expressReview: false,
  });

  // Base rate multiplier per level
  const levelMultipliers = {
    "Undergraduate": 0.12,
    "Master's": 0.15,
    "Doctoral (PhD)": 0.18,
    "Post-Doc / Faculty": 0.22,
  };

  // Speed multiplier
  const speedMultipliers = {
    14: 0.9,
    7: 1.0,
    3: 1.25,
    1: 1.6,
  };

  // Calculate Base
  const baseRate = levelMultipliers[academicLevel] || 0.18;
  const speedMult = speedMultipliers[turnaroundDays] || 1.0;
  let calculatedCost = wordCount * baseRate * speedMult;

  if (addons.codeExport) calculatedCost += 120;
  if (addons.expressReview) calculatedCost += 95;

  return (
    <Card className="border border-indigo-500/20 bg-slate-950/80 backdrop-blur-xl shadow-2xl relative">
      <div className="absolute top-0 right-0 p-8 pointer-events-none opacity-20">
        <Calculator className="w-32 h-32 text-indigo-500" />
      </div>

      <div className="space-y-8 relative z-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Badge variant="indigo">Dynamic Fee Engine</Badge>
              <span className="text-xs text-slate-400 font-mono">No Hidden Fees</span>
            </div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Sliders className="w-5 h-5 text-indigo-400" />
              Instant Research Cost Calculator
            </h3>
          </div>
          <div className="text-right">
            <span className="text-xs text-slate-400 block uppercase tracking-wider">Estimated Project Total</span>
            <div className="text-3xl font-extrabold text-gradient-primary">
              {formatCurrency(calculatedCost)}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Controls */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Word Count Slider */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-sm">
                <label className="font-semibold text-slate-200">Target Word Count</label>
                <span className="font-mono text-indigo-400 font-bold bg-indigo-500/10 px-3 py-1 rounded-lg border border-indigo-500/20">
                  {wordCount.toLocaleString()} words (~{Math.round(wordCount / 250)} pages)
                </span>
              </div>
              <input
                type="range"
                min="1000"
                max="25000"
                step="500"
                value={wordCount}
                onChange={(e) => setWordCount(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
              <div className="flex justify-between text-xs text-slate-500 font-mono">
                <span>1,000 words</span>
                <span>10,000 words</span>
                <span>25,000 words</span>
              </div>
            </div>

            {/* Academic Level */}
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-300">Academic Standard</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {Object.keys(levelMultipliers).map((level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setAcademicLevel(level)}
                    className={`px-3 py-2.5 rounded-xl text-xs font-medium border transition-all text-center ${
                      academicLevel === level
                        ? "bg-indigo-600/30 border-indigo-500 text-white shadow-md shadow-indigo-500/10"
                        : "bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800"
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

            {/* Turnaround Time */}
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-300">Delivery Deadline</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { days: 14, label: "14 Days (Standard)" },
                  { days: 7, label: "7 Days (Normal)" },
                  { days: 3, label: "3 Days (Priority)" },
                  { days: 1, label: "24 Hours (Express)" },
                ].map((item) => (
                  <button
                    key={item.days}
                    type="button"
                    onClick={() => setTurnaroundDays(item.days)}
                    className={`px-3 py-2.5 rounded-xl text-xs font-medium border transition-all text-center ${
                      turnaroundDays === item.days
                        ? "bg-indigo-600/30 border-indigo-500 text-white shadow-md shadow-indigo-500/10"
                        : "bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Addon Checks */}
            <div className="space-y-2 pt-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-300">Included Deliverable Add-ons</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <label className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-900/60 border border-slate-800 cursor-pointer hover:bg-slate-800/60 text-xs text-slate-300">
                  <input
                    type="checkbox"
                    checked={addons.plagiarismReport}
                    onChange={(e) => setAddons({ ...addons, plagiarismReport: e.target.checked })}
                    className="rounded text-indigo-600 focus:ring-indigo-500 h-4 w-4 bg-slate-950 border-slate-800"
                  />
                  <span>Turnitin & Zero-AI Certificate (Complimentary)</span>
                </label>
                <label className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-900/60 border border-slate-800 cursor-pointer hover:bg-slate-800/60 text-xs text-slate-300">
                  <input
                    type="checkbox"
                    checked={addons.codeExport}
                    onChange={(e) => setAddons({ ...addons, codeExport: e.target.checked })}
                    className="rounded text-indigo-600 focus:ring-indigo-500 h-4 w-4 bg-slate-950 border-slate-800"
                  />
                  <span>Raw Datasets & R/Python Notebook (+$120)</span>
                </label>
              </div>
            </div>

          </div>

          {/* Breakdown & CTA */}
          <div className="lg:col-span-5 flex flex-col justify-between p-6 bg-slate-900/70 rounded-2xl border border-slate-800">
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                Included Service Package
              </h4>
              <ul className="space-y-2.5 text-xs text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Dedicated PhD Subject Expert Writer</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>PRISMA 2020 & Peer-Review Standard</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>APA / IEEE / Harvard Citation Formatting</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>30-Day Free Unlimited Defense Revisions</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>100% Encrypted NDA & Confidentiality</span>
                </li>
              </ul>
            </div>

            <div className="pt-6 border-t border-slate-800 mt-6 space-y-3">
              <div className="flex justify-between text-xs text-slate-400 font-mono">
                <span>Estimated Rate per Word:</span>
                <span>${(calculatedCost / wordCount).toFixed(3)}</span>
              </div>
              <Link
                href={`/contact?wordCount=${wordCount}&academicLevel=${encodeURIComponent(
                  academicLevel
                )}&deadlineDays=${turnaroundDays}&cost=${Math.round(calculatedCost)}`}
              >
                <Button size="lg" variant="primary" className="w-full justify-center">
                  <span>Submit Project Brief Now</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
