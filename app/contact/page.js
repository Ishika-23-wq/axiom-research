"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { 
  BookOpen, 
  Send, 
  CheckCircle, 
  Upload, 
  FileText, 
  ShieldCheck, 
  Lock, 
  HelpCircle,
  ArrowRight,
  Sparkles,
  AlertCircle
} from "lucide-react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Select from "@/components/ui/Select";
import { submitOrderAction } from "@/app/actions/order-actions";
import { formatCurrency } from "@/lib/utils";

function ContactFormContent() {
  const searchParams = useSearchParams();

  const [formData, setFormData] = useState({
    clientName: "",
    email: "",
    discipline: "Biomedical & Life Sciences",
    topic: "",
    serviceId: searchParams.get("serviceId") || "serv-1",
    serviceName: searchParams.get("serviceName") || "Doctoral Dissertation",
    wordCount: searchParams.get("wordCount") || "3500",
    academicLevel: searchParams.get("academicLevel") || "Doctoral (PhD)",
    deadlineDays: searchParams.get("deadlineDays") || "7",
    estimatedCost: searchParams.get("cost") || "630",
    notes: "",
  });

  const [fileName, setFileName] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);

  // Recalculate cost if word count changes manually
  useEffect(() => {
    const wc = parseInt(formData.wordCount || "3000", 10);
    const rate = 0.18;
    setFormData((prev) => ({ ...prev, estimatedCost: Math.round(wc * rate) }));
  }, [formData.wordCount]);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    const data = new FormData();
    Object.keys(formData).forEach((key) => {
      data.append(key, formData[key]);
    });

    const res = await submitOrderAction(data);
    setIsSubmitting(false);

    if (res.success) {
      setSubmissionResult(res);
    } else {
      setErrorMessage(res.error || "An error occurred submitting your brief.");
    }
  };

  if (submissionResult) {
    return (
      <Card className="bg-slate-950 border-emerald-500/30 p-10 sm:p-14 text-center space-y-6 max-w-2xl mx-auto shadow-2xl">
        <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto">
          <CheckCircle className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <Badge variant="emerald">Brief Received & NDA Activated</Badge>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Research Brief Submitted Successfully!
          </h2>
          <p className="text-xs sm:text-sm text-slate-300">
            Thank you, <span className="font-bold text-white">{formData.clientName}</span>. Your project brief has been assigned reference ID:
          </p>
        </div>

        <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 font-mono text-xl font-bold text-gradient-primary inline-block px-8">
          {submissionResult.referenceId}
        </div>

        <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800 text-xs text-slate-400 text-left space-y-2">
          <div className="flex justify-between border-b border-slate-800 pb-2">
            <span>Research Discipline:</span>
            <span className="font-bold text-slate-200">{formData.discipline}</span>
          </div>
          <div className="flex justify-between border-b border-slate-800 pb-2">
            <span>Target Word Count:</span>
            <span className="font-bold text-slate-200">{formData.wordCount} words</span>
          </div>
          <div className="flex justify-between">
            <span>Estimated Fee:</span>
            <span className="font-bold text-emerald-400 font-mono">{formatCurrency(formData.estimatedCost)}</span>
          </div>
        </div>

        <p className="text-xs text-slate-400">
          A senior academic coordinator will review your topic and send a detailed protocol proposal to <span className="text-indigo-400 font-mono">{formData.email}</span> within 2 hours.
        </p>

        <div className="pt-4 flex justify-center gap-4">
          <Link href="/">
            <Button variant="secondary" size="md">Return to Home</Button>
          </Link>
          <Link href="/admin">
            <Button variant="outline" size="md">View in Admin Portal</Button>
          </Link>
        </div>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
      
      {/* Left Info & Guarantees */}
      <div className="lg:col-span-5 space-y-8">
        <div className="space-y-4">
          <Badge variant="indigo">Direct Intake Protocol</Badge>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
            Submit Your Project Brief
          </h1>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
            Provide details about your research topic, academic level, and deliverable timeline. We match every brief with an active publishing PhD specialist in your field.
          </p>
        </div>

        <Card className="bg-slate-900/60 border-slate-800 p-6 space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Lock className="w-4 h-4 text-indigo-400" />
            Guaranteed Confidentiality & Standards
          </h3>
          <ul className="space-y-3 text-xs text-slate-300">
            <li className="flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
              <span>Automatic Mutual NDA activated upon brief submission.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
              <span>Turnitin & Zero-AI Certificate provided with final draft.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
              <span>Full source files (LaTeX / Word, R/Python code) included.</span>
            </li>
          </ul>
        </Card>

        <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-2 text-xs text-slate-400">
          <span className="font-bold text-white block">Need an immediate consultation?</span>
          <p>Email our academic team directly at <span className="text-indigo-400 font-mono">inquiry@axiomresearch.io</span> or check order status in the admin portal.</p>
        </div>
      </div>

      {/* Right Form Card */}
      <div className="lg:col-span-7">
        <Card className="bg-slate-950 border-slate-800 p-6 sm:p-8 space-y-6 shadow-2xl">
          {errorMessage && (
            <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-semibold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Full Name *"
                id="clientName"
                value={formData.clientName}
                onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                placeholder="Dr. Jane Doe"
                required
              />
              <Input
                label="Academic Email *"
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="jdoe@university.edu"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Select
                label="Discipline / Field *"
                id="discipline"
                value={formData.discipline}
                onChange={(e) => setFormData({ ...formData, discipline: e.target.value })}
                options={[
                  { value: "Biomedical & Life Sciences", label: "Biomedical & Life Sciences" },
                  { value: "Economics & Data Science", label: "Economics & Data Science" },
                  { value: "Computer Science & AI", label: "Computer Science & AI" },
                  { value: "Clinical Psychology & Medicine", label: "Clinical Psychology & Medicine" },
                  { value: "Social Sciences & Humanities", label: "Social Sciences & Humanities" },
                  { value: "Engineering & Applied Physics", label: "Engineering & Applied Physics" },
                ]}
              />
              <Select
                label="Academic Level *"
                id="academicLevel"
                value={formData.academicLevel}
                onChange={(e) => setFormData({ ...formData, academicLevel: e.target.value })}
                options={[
                  { value: "Undergraduate", label: "Undergraduate" },
                  { value: "Master's", label: "Master's Degree" },
                  { value: "Doctoral (PhD)", label: "Doctoral (PhD)" },
                  { value: "Post-Doc / Faculty", label: "Post-Doc / Faculty" },
                ]}
              />
            </div>

            <Input
              label="Working Title or Research Topic *"
              id="topic"
              value={formData.topic}
              onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
              placeholder="e.g. Econometric Analysis of Carbon Tax Impact on Manufacturing Competitiveness"
              required
            />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Input
                label="Word Count"
                id="wordCount"
                type="number"
                value={formData.wordCount}
                onChange={(e) => setFormData({ ...formData, wordCount: e.target.value })}
                required
              />
              <Select
                label="Deadline Speed"
                id="deadlineDays"
                value={formData.deadlineDays}
                onChange={(e) => setFormData({ ...formData, deadlineDays: e.target.value })}
                options={[
                  { value: "14", label: "14 Days (Standard)" },
                  { value: "7", label: "7 Days (Normal)" },
                  { value: "3", label: "3 Days (Priority)" },
                  { value: "1", label: "24 Hours (Express)" },
                ]}
              />
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                  Estimated Total
                </label>
                <div className="w-full px-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-emerald-400 font-mono font-bold text-sm">
                  {formatCurrency(formData.estimatedCost)}
                </div>
              </div>
            </div>

            <Textarea
              label="Methodological Notes or Specific Requirements"
              id="notes"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="Include specific PRISMA search strings, target journal guidelines, software preferences (R, Stata, SPSS), or committee instructions..."
            />

            {/* File Dropzone Mock */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                Attach Sample Guidelines / Protocol (Optional)
              </label>
              <div className="border-2 border-dashed border-slate-800 hover:border-indigo-500/50 rounded-xl p-4 text-center cursor-pointer transition-colors bg-slate-900/50 relative">
                <input
                  type="file"
                  onChange={handleFileChange}
                  className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                />
                <Upload className="w-6 h-6 text-slate-500 mx-auto mb-1" />
                <span className="text-xs text-slate-300 block font-medium">
                  {fileName ? fileName : "Drop PDF, DOCX, CSV or ZIP file here (Max 50MB)"}
                </span>
                <span className="text-[10px] text-slate-500 block">Uploaded to Supabase Encrypted Storage Vault</span>
              </div>
            </div>

            <Button
              type="submit"
              size="lg"
              variant="primary"
              isLoading={isSubmitting}
              className="w-full justify-center shadow-xl"
            >
              <span>Submit Project Brief Now</span>
              <Send className="w-4 h-4" />
            </Button>
          </form>
        </Card>
      </div>

    </div>
  );
}

export default function ContactPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 pt-8">
      <Suspense fallback={<div className="text-center py-20 text-slate-400">Loading brief intake protocol...</div>}>
        <ContactFormContent />
      </Suspense>
    </div>
  );
}
