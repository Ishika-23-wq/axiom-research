"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Menu, X, ShieldCheck, ArrowRight } from "lucide-react";
import Button from "./ui/Button";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Pricing & Calculator", href: "/pricing" },
    { name: "Submit Brief", href: "/contact" },
    { name: "Admin Portal", href: "/admin" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-slate-950/85 dark:bg-slate-950/85 light:bg-white/90 backdrop-blur-md border-b border-slate-800/80 light:border-slate-200 py-3 shadow-xl shadow-emerald-500/5"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 via-emerald-500 to-teal-600 flex items-center justify-center text-white font-bold shadow-lg shadow-emerald-500/30 group-hover:scale-105 transition-transform">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-lg font-bold dark:text-white light:text-slate-900 tracking-tight flex items-center gap-1.5">
                AXIOM <span className="text-emerald-500 dark:text-emerald-400 font-bold text-xs px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">RESEARCH</span>
              </span>
              <span className="text-[10px] font-mono text-slate-400 block -mt-0.5 tracking-wider">
                axiomresearch.io
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-100 p-1.5 rounded-full border border-slate-800/80 light:border-slate-200 backdrop-blur-sm">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`px-4 py-2 text-xs font-medium rounded-full transition-all duration-200 ${
                    isActive
                      ? "bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-600 text-white font-bold shadow-md shadow-emerald-500/25"
                      : "text-slate-300 dark:text-slate-300 light:text-slate-700 hover:text-slate-900 dark:hover:text-white hover:bg-slate-800/40 light:hover:bg-slate-200"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right CTA + Theme Toggle */}
          <div className="hidden md:flex items-center gap-3">
            <div className="hidden lg:flex items-center gap-1.5 text-xs text-slate-400 border-r border-slate-800 light:border-slate-200 pr-4 mr-1">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Peer-Review Standard</span>
            </div>

            {/* Theme Toggle Button */}
            <ThemeToggle />

            <Link href="/contact">
              <Button size="sm" variant="primary" className="rounded-full">
                <span>Start Research Brief</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
          </div>

          {/* Mobile Menu & Theme Toggle */}
          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-slate-900 dark:bg-slate-900 light:bg-slate-100 border border-slate-800 light:border-slate-200 text-slate-300 dark:text-slate-300 light:text-slate-700 hover:text-white"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-950/95 dark:bg-slate-950/95 light:bg-white/95 border-b border-slate-800 light:border-slate-200 px-6 py-6 space-y-4 animate-in slide-in-from-top-4 duration-200 backdrop-blur-xl">
          <nav className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  pathname === link.href
                    ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold"
                    : "text-slate-300 dark:text-slate-300 light:text-slate-700 hover:bg-slate-900 light:hover:bg-slate-100"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>
          <div className="pt-4 border-t border-slate-900 light:border-slate-200 flex flex-col gap-3">
            <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="primary" className="w-full justify-center">
                Submit Research Project Brief
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
