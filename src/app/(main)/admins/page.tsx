"use client";

import { useState } from "react";
import { ShieldCheck, Bell, Check, Plus, AlertCircle, Trash2, Users, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function AdminsPage() {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [department, setDepartment] = useState("All");
  const [isUrgent, setIsUrgent] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !message) return;
    setSuccess(true);
    setTimeout(() => {
      setTitle("");
      setMessage("");
      setIsUrgent(false);
      setSuccess(false);
    }, 3000);
  };

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-4 py-8">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-500">
          <ShieldCheck className="size-4" /> Platform Administration
        </div>
        <h1 className="text-3xl font-extrabold font-heading tracking-tight">
          Cohort Admin Moderation Panel
        </h1>
        <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
          Broadcast official heads-up notices, moderate community posts, verify newly created student clubs, and monitor campus engagement.
        </p>
      </div>

      {/* Admin Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="border border-border bg-card rounded-2xl p-4">
          <p className="text-xs text-muted-foreground font-medium">Registered Students</p>
          <p className="text-2xl font-extrabold font-heading text-primary mt-1">350+</p>
        </Card>
        <Card className="border border-border bg-card rounded-2xl p-4">
          <p className="text-xs text-muted-foreground font-medium">Verified Communities</p>
          <p className="text-2xl font-extrabold font-heading text-accent mt-1">10 Clubs</p>
        </Card>
        <Card className="border border-border bg-card rounded-2xl p-4">
          <p className="text-xs text-muted-foreground font-medium">Active Discussions</p>
          <p className="text-2xl font-extrabold font-heading text-foreground mt-1">520+</p>
        </Card>
      </div>

      {/* Broadcast Notice Form */}
      <Card className="border border-border bg-card rounded-2xl p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <Bell className="size-4 text-primary" />
          <h2 className="text-base font-bold font-heading">
            Broadcast Official Campus Notice
          </h2>
        </div>

        <form onSubmit={handleBroadcast} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-muted-foreground">Notice Title</label>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. End Semester Exam Seating Plan & Guidelines"
              required
              className="mt-1 text-sm font-medium"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-muted-foreground">Target Department</label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="mt-1 flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm"
              >
                <option value="All">All Departments</option>
                <option value="Computer">Computer Engineering</option>
                <option value="IT">Information Technology</option>
                <option value="AI & DS">AI & Data Science</option>
                <option value="ENTC">ENTC</option>
                <option value="Mechanical">Mechanical</option>
                <option value="Civil">Civil</option>
              </select>
            </div>

            <div className="flex items-center gap-2 pt-6">
              <input
                type="checkbox"
                id="urgent"
                checked={isUrgent}
                onChange={(e) => setIsUrgent(e.target.checked)}
                className="size-4 rounded text-primary focus:ring-primary"
              />
              <label htmlFor="urgent" className="text-xs font-bold text-destructive cursor-pointer">
                Mark as High Priority / Urgent Alert
              </label>
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-muted-foreground">Notice Content / Instructions</label>
            <Textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write the full circular text..."
              required
              className="mt-1 min-h-[100px] text-sm"
            />
          </div>

          <div className="flex items-center justify-between pt-2">
            {success && (
              <span className="text-xs font-semibold text-emerald-600 flex items-center gap-1">
                <Check className="size-4" /> Notice broadcasted live to HeadsUp feed!
              </span>
            )}
            <Button type="submit" className="gap-2 font-semibold text-xs ml-auto">
              <Plus className="size-3.5" /> Broadcast Notice
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
