"use client";

import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

export default function Button({
  children,
  variant = "primary",
  size = "md",
  isLoading = false,
  className = "",
  disabled = false,
  ...props
}) {
  const baseStyles = "inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none rounded-xl cursor-pointer";
  
  const variants = {
    primary: "bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-600 hover:from-emerald-500 hover:via-emerald-400 hover:to-teal-500 text-white font-semibold shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/35 border border-emerald-400/40",
    secondary: "bg-slate-800/80 light:bg-slate-100 hover:bg-slate-700/80 light:hover:bg-slate-200 text-slate-100 light:text-slate-900 border border-slate-700/80 light:border-slate-300 shadow-sm",
    outline: "border border-emerald-500/40 hover:border-emerald-500 bg-emerald-500/10 hover:bg-emerald-600 text-emerald-400 light:text-emerald-700 hover:text-white transition-colors font-semibold",
    ghost: "bg-transparent hover:bg-slate-800/60 light:hover:bg-slate-100 text-slate-300 light:text-slate-700 hover:text-white light:hover:text-slate-900",
    danger: "bg-red-600/90 hover:bg-red-500 text-white shadow-lg shadow-red-500/20 border border-red-500/30",
    emerald: "bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-500/20 border border-emerald-400/30"
  };

  const sizes = {
    sm: "px-3.5 py-1.5 text-xs font-medium gap-1.5",
    md: "px-4 py-2.5 text-sm gap-2",
    lg: "px-6 py-3.5 text-base font-semibold gap-2.5",
  };

  return (
    <button
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && <Loader2 className="w-4 h-4 animate-spin text-current" />}
      {children}
    </button>
  );
}
