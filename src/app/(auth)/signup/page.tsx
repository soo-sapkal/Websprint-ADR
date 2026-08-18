"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ShieldCheck, Mail, Lock, User, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { COHORT_LOGO, CURRENT_USER } from "@/lib/constants";

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [branch, setBranch] = useState("Computer Engineering");
  const [password, setPassword] = useState("");

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem(
      "cohort_active_user",
      JSON.stringify({
        ...CURRENT_USER,
        name: name || CURRENT_USER.name,
        email: email || CURRENT_USER.email,
        branch,
      })
    );
    router.push("/home");
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-md space-y-6 rounded-3xl border border-border bg-card p-8 shadow-xl">
        <div className="flex items-center gap-3 justify-center mb-2">
          <img src={COHORT_LOGO} alt="Cohort" className="size-10 object-contain" />
          <span className="font-heading font-black text-xl">Cohort PCCOE</span>
        </div>

        <div className="text-center">
          <h1 className="text-2xl font-extrabold font-heading">Register Student Account</h1>
          <p className="text-xs text-muted-foreground mt-1">Join over 350+ peers across all departments</p>
        </div>

        <form onSubmit={handleSignup} className="space-y-3">
          <div>
            <label className="text-xs font-semibold text-muted-foreground">Full Name</label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Dnyaneshwari Ghorpade"
              required
              className="mt-1"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-muted-foreground">College Email (@pccoepune.org)</label>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="first.last24@pccoepune.org"
              required
              className="mt-1"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-muted-foreground">Branch / Department</label>
            <select
              value={branch}
              onChange={(e) => setBranch(e.target.value)}
              className="mt-1 flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm"
            >
              <option value="Computer Engineering">Computer Engineering</option>
              <option value="Information Technology">Information Technology</option>
              <option value="AI & Data Science">AI & Data Science</option>
              <option value="ENTC">ENTC</option>
              <option value="Mechanical Engineering">Mechanical Engineering</option>
              <option value="Civil Engineering">Civil Engineering</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-muted-foreground">Create Password</label>
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="mt-1"
            />
          </div>

          <Button type="submit" className="w-full mt-4 font-bold text-sm h-10 shadow-md">
            Create Account & Enter
          </Button>
        </form>

        <p className="text-center text-xs text-muted-foreground">
          Already have an account?{" "}
          <Link href="/login" className="font-bold text-primary hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}