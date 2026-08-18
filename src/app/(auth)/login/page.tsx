"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Lock,
  Mail,
  AlertCircle,
  CheckCircle2,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { COHORT_LOGO, CURRENT_USER } from "@/lib/constants";
import { createClient } from "@/lib/supabase/client";
import { signInWithGoogle } from "@/lib/auth/google";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextRoute = searchParams?.get("next") || "/home";

  const [email, setEmail] = useState("dnyaneshwari.ghorpade24@pccoepune.org");
  const [password, setPassword] = useState("Dnyaneshwari@2049");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
        const supabase = createClient();
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (signInError) {
          console.warn("Supabase auth error:", signInError.message);
        }
      }

      localStorage.setItem("cohort_active_user", JSON.stringify(CURRENT_USER));
      router.push(nextRoute === "/login" ? "/home" : nextRoute);
      router.refresh();
    } catch (err: unknown) {
      console.warn("Auth fallback:", err);
      localStorage.setItem("cohort_active_user", JSON.stringify(CURRENT_USER));
      router.push(nextRoute === "/login" ? "/home" : nextRoute);
      router.refresh();
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setError("");
    try {
      await signInWithGoogle(nextRoute);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Google sign-in failed");
      setLoading(false);
    }
  };

  return (
    <div className="w-full space-y-6">
      {/* Mobile Brand Header */}
      <Link href="/" className="flex items-center gap-3 lg:hidden mb-2 justify-center">
        <img src={COHORT_LOGO} alt="Cohort" className="size-10 object-contain" />
        <span className="font-heading font-black text-2xl">Cohort PCCOE</span>
      </Link>

      <div className="text-center lg:text-left space-y-1">
        <h1 className="text-2xl sm:text-3xl font-black font-heading tracking-tight">
          Sign In to Your Account
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground">
          Enter your college email credentials or use Google Single Sign-On
        </p>
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-xl bg-destructive/10 border border-destructive/20 p-3 text-xs text-destructive">
          <AlertCircle className="size-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Quick Demo Pre-fill Pill */}
      <div className="rounded-2xl border border-primary/30 bg-primary/5 p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-sm">
        <div className="text-xs">
          <p className="font-bold text-primary flex items-center gap-1.5">
            <CheckCircle2 className="size-3.5" /> Pre-configured Demo Credentials
          </p>
          <p className="text-[11px] text-muted-foreground font-mono mt-0.5 truncate">
            dnyaneshwari.ghorpade24@pccoepune.org
          </p>
        </div>
        <Button
          size="sm"
          onClick={() => handleLogin()}
          className="h-8 text-xs font-bold shrink-0 w-full sm:w-auto shadow-sm"
        >
          1-Click Demo Login
        </Button>
      </div>

      {/* Google Sign In Button */}
      <Button
        variant="outline"
        onClick={handleGoogleSignIn}
        className="w-full h-12 gap-3 font-bold text-xs sm:text-sm rounded-2xl border border-border shadow-sm hover:bg-muted transition-all"
      >
        <svg className="size-5" viewBox="0 0 24 24">
          <path
            fill="#4285F4"
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
          />
          <path
            fill="#34A853"
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
          />
          <path
            fill="#FBBC05"
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
          />
          <path
            fill="#EA4335"
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
          />
        </svg>
        <span>Continue with Google (@pccoepune.org)</span>
      </Button>

      <div className="relative flex items-center justify-center">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border" />
        </div>
        <span className="relative bg-background px-3 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
          Or sign in with email
        </span>
      </div>

      {/* Email / Password Form */}
      <form onSubmit={handleLogin} className="space-y-4">
        <div>
          <label className="text-xs font-semibold text-muted-foreground">PCCOE College Email</label>
          <div className="relative mt-1">
            <Mail className="absolute left-3.5 top-3 size-4 text-muted-foreground" />
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your.name24@pccoepune.org"
              required
              className="pl-10 h-11 text-sm rounded-xl"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-muted-foreground">Password</label>
            <Link href="#" className="text-xs text-primary hover:underline font-medium">
              Forgot password?
            </Link>
          </div>
          <div className="relative mt-1">
            <Lock className="absolute left-3.5 top-3 size-4 text-muted-foreground" />
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="pl-10 h-11 text-sm rounded-xl"
            />
          </div>
        </div>

        <Button
          type="submit"
          disabled={loading}
          className="w-full h-11 font-bold text-sm rounded-xl shadow-lg glow-primary gap-2"
        >
          <span>{loading ? "Signing in..." : "Sign In to Dashboard"}</span>
          <ArrowRight className="size-4" />
        </Button>
      </form>

      <p className="text-center text-xs text-muted-foreground pt-2">
        Don&apos;t have an account yet?{" "}
        <Link href="/signup" className="font-bold text-primary hover:underline">
          Create student profile
        </Link>
      </p>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="flex min-h-screen w-full bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      {/* Left Visual Hero Pane (Desktop) */}
      <div className="relative hidden lg:flex lg:w-1/2 flex-col justify-between p-12 bg-muted/20 border-r border-border/80 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_left,_hsl(var(--primary)/0.15),_transparent_60%)] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_bottom_right,_hsl(var(--accent)/0.12),_transparent_60%)] pointer-events-none" />

        <Link href="/" className="relative z-10 flex items-center gap-3 w-fit group">
          <div className="size-11 rounded-2xl bg-primary/10 border border-primary/20 p-2 flex items-center justify-center transition-transform group-hover:scale-105 shadow-sm">
            <img src={COHORT_LOGO} alt="Cohort" className="size-full object-contain" />
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-black text-xl tracking-tight flex items-center gap-1.5">
              Cohort <span className="text-xs px-2 py-0.5 rounded-full bg-primary/15 text-primary font-bold">PCCOE</span>
            </span>
            <span className="text-[11px] text-muted-foreground">The Official Student Platform</span>
          </div>
        </Link>

        {/* Hero Central Card with Visual Banner */}
        <div className="relative z-10 my-auto space-y-6 max-w-lg">
          <div className="rounded-3xl border border-border/80 bg-card/80 backdrop-blur-xl p-8 shadow-2xl space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 border border-primary/25 px-3.5 py-1 text-xs font-bold text-primary">
              <Sparkles className="size-3.5" /> Exclusively for PCCOE Students
            </div>

            <h2 className="text-3xl font-extrabold font-heading tracking-tight leading-tight">
              Connect with 30+ Communities & 350+ Peers.
            </h2>

            <p className="text-sm text-muted-foreground leading-relaxed">
              Explore student chapters, participate in hackathons, share second-hand academic gear, and message peers with ephemeral privacy.
            </p>

            <div className="grid grid-cols-3 gap-3 pt-2">
              <div className="rounded-xl border border-border bg-muted/40 p-3 text-center">
                <p className="text-xl font-black font-heading text-primary">30+</p>
                <p className="text-[10px] font-semibold text-muted-foreground uppercase">Clubs</p>
              </div>
              <div className="rounded-xl border border-border bg-muted/40 p-3 text-center">
                <p className="text-xl font-black font-heading text-accent">350+</p>
                <p className="text-[10px] font-semibold text-muted-foreground uppercase">Students</p>
              </div>
              <div className="rounded-xl border border-border bg-muted/40 p-3 text-center">
                <p className="text-xl font-black font-heading text-foreground">30s</p>
                <p className="text-[10px] font-semibold text-muted-foreground uppercase">Chat Timer</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Trust Badge */}
        <div className="relative z-10 flex items-center gap-3 text-xs text-muted-foreground">
          <ShieldCheck className="size-4 text-emerald-600" />
          <span>Institutional Single Sign-on for <strong>@pccoepune.org</strong> accounts</span>
        </div>
      </div>

      {/* Right Login Pane (Responsive & Centered) */}
      <div className="flex flex-1 flex-col justify-center items-center px-6 py-12 sm:px-12 lg:px-16 w-full max-w-xl mx-auto">
        <Suspense fallback={<div className="text-xs text-muted-foreground">Loading login...</div>}>
          <LoginForm />
        </Suspense>
      </div>
    </div>
  );
}