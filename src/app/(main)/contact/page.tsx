"use client";

import { useState } from "react";
import { Mail, MessageSquare, Send, Check, Sparkles, HelpCircle, Bug, Lightbulb, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState("Bug Report");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    setSubmitted(true);
    setTimeout(() => {
      setName("");
      setEmail("");
      setMessage("");
      setSubmitted(false);
    }, 4000);
  };

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-4 py-8">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
          <Sparkles className="size-4" /> Reach the Cohort Team
        </div>
        <h1 className="text-3xl font-extrabold font-heading tracking-tight">
          Contact Us & Feedback
        </h1>
        <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
          Found a bug? Have an idea for a new feature? Want to onboard your PCCOE student chapter? We&apos;d love to hear from you.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Contact Form */}
        <Card className="md:col-span-2 border border-border bg-card rounded-2xl p-6 shadow-sm">
          {submitted ? (
            <div className="flex flex-col items-center justify-center py-12 text-center gap-3">
              <div className="size-12 rounded-full bg-emerald-500/20 text-emerald-600 flex items-center justify-center">
                <Check className="size-6" />
              </div>
              <h3 className="text-lg font-bold">Feedback Received!</h3>
              <p className="text-xs text-muted-foreground max-w-sm">
                Thank you for contributing to Cohort PCCOE. Our team will review your message shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-muted-foreground">Your Name</label>
                  <Input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Dnyaneshwari Ghorpade"
                    required
                    className="mt-1 text-sm"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-muted-foreground">College Email</label>
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@pccoepune.org"
                    required
                    className="mt-1 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-muted-foreground">Category</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-1">
                  {[
                    { label: "Bug Report", icon: Bug },
                    { label: "Feature Idea", icon: Lightbulb },
                    { label: "Club Onboard", icon: Users },
                    { label: "General Help", icon: HelpCircle },
                  ].map(({ label, icon: Icon }) => (
                    <button
                      key={label}
                      type="button"
                      onClick={() => setCategory(label)}
                      className={`flex items-center justify-center gap-1.5 rounded-xl border p-2.5 text-xs font-semibold transition-all ${
                        category === label
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-muted text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <Icon className="size-3.5" />
                      <span>{label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-muted-foreground">Detailed Message</label>
                <Textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe your issue or feedback in detail..."
                  required
                  className="mt-1 min-h-[120px] text-sm"
                />
              </div>

              <Button type="submit" className="w-full font-semibold gap-2">
                <Send className="size-4" /> Send Feedback
              </Button>
            </form>
          )}
        </Card>

        {/* Developer Contact Info */}
        <div className="flex flex-col gap-4">
          <Card className="border border-border bg-card rounded-2xl p-5 shadow-sm">
            <h3 className="text-sm font-bold font-heading mb-2">Student Engineering Team</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Cohort PCCOE is maintained and developed actively by PCCOE student engineers to foster open collaboration.
            </p>

            <div className="mt-4 pt-4 border-t border-border space-y-2 text-xs text-muted-foreground">
              <p>
                Lead Architect: <strong className="text-foreground">Chirag Ferwani</strong>
              </p>
              <p>
                Campus: <strong className="text-foreground">Sector 26, Pradhikaran, Nigdi, Pune</strong>
              </p>
              <p>
                Support Email: <strong className="text-foreground">support@cohortpccoe.in</strong>
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
