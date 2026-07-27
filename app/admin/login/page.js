"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock, BookOpen, Key, AlertCircle, ArrowRight, CheckCircle2 } from "lucide-react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Badge from "@/components/ui/Badge";
import { createClient } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@axiomresearch.io");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    const supabase = createClient();

    if (supabase) {
      const { error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) {
        // Fallback demo bypass for easy testing if credentials aren't initialized in Supabase yet
        if (email === "admin@axiomresearch.io" && (password === "admin123" || password === "demo")) {
          document.cookie = "axiom_admin_session=true; path=/; max-age=86400";
          router.push("/admin");
          return;
        }
        setError(authError.message);
        setIsLoading(false);
        return;
      }

      router.push("/admin");
    } else {
      // Mock local session mode
      document.cookie = "axiom_admin_session=true; path=/; max-age=86400";
      router.push("/admin");
    }
  };

  const handleQuickDemoLogin = () => {
    document.cookie = "axiom_admin_session=true; path=/; max-age=86400";
    router.push("/admin");
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <Card className="bg-slate-950 border-indigo-500/30 p-8 space-y-6 shadow-2xl relative">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-xl bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mx-auto mb-2">
            <Lock className="w-6 h-6" />
          </div>
          <Badge variant="indigo">Admin Portal Authentication</Badge>
          <h1 className="text-2xl font-bold text-white">Axiom Control Panel</h1>
          <p className="text-xs text-slate-400">
            Sign in to manage client research briefs, service rates, and Supabase data.
          </p>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-semibold flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <Input
            label="Admin Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <Button type="submit" variant="primary" size="md" isLoading={isLoading} className="w-full justify-center">
            <span>Sign In to Dashboard</span>
            <ArrowRight className="w-4 h-4" />
          </Button>
        </form>

        <div className="pt-4 border-t border-slate-900 space-y-3">
          <div className="text-center text-[11px] text-slate-500 font-mono">
            Demo Mode Access (No Supabase Auth required):
          </div>
          <Button
            type="button"
            variant="emerald"
            size="sm"
            onClick={handleQuickDemoLogin}
            className="w-full justify-center text-xs"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Instant Demo Admin Access</span>
          </Button>
        </div>
      </Card>
    </div>
  );
}
