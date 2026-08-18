"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Bell,
  AlertCircle,
  Sparkles,
  Search,
  ExternalLink,
  Tag,
  Bookmark,
  Share2,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { INITIAL_NOTICES, HeadsUpNotice } from "@/lib/constants";
import { getHeadsUpNotices } from "@/lib/supabase-service";

export default function HeadsUpPage() {
  const [notices, setNotices] = useState<HeadsUpNotice[]>(INITIAL_NOTICES);
  const [selectedType, setSelectedType] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const types = ["All", "Urgent", "Academics", "Placement", "Events", "General"];

  useEffect(() => {
    getHeadsUpNotices().then(setNotices);
  }, []);

  const filteredNotices = notices.filter((n) => {
    const matchesType =
      selectedType === "All" ||
      (selectedType === "Urgent" ? n.is_urgent : n.type === selectedType);
    const matchesSearch =
      n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.department.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-8">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
          <Sparkles className="size-4" /> Official College Bulletins
        </div>
        <h1 className="text-3xl font-extrabold font-heading tracking-tight">
          HeadsUp — Announcements & Circulars
        </h1>
        <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
          Stay updated with high-priority academic notices, exam circulars, training & placement cell hiring drives, and scholarship updates.
        </p>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col gap-3">
        <div className="relative">
          <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search exam timetables, placement drives, library circulars..."
            className="pl-9 text-sm"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {types.map((t) => (
            <button
              key={t}
              onClick={() => setSelectedType(t)}
              className={`whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                selectedType === t
                  ? "bg-primary text-primary-foreground shadow-sm glow-primary"
                  : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Notices Grid */}
      <div className="space-y-4">
        {filteredNotices.map((n) => (
          <Card
            key={n.id}
            className={`border rounded-2xl overflow-hidden shadow-sm transition-all p-5 ${
              n.is_urgent
                ? "border-amber-500/40 bg-amber-500/5 dark:bg-amber-500/10"
                : "border-border bg-card"
            }`}
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-2 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  {n.is_urgent && (
                    <span className="flex items-center gap-1 rounded-full bg-destructive text-destructive-foreground px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide">
                      <AlertCircle className="size-3" /> Urgent
                    </span>
                  )}
                  <span className="rounded-full bg-primary/10 text-primary px-2.5 py-0.5 text-[11px] font-semibold">
                    {n.type}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    Dept: <strong className="text-foreground">{n.department}</strong>
                  </span>
                  <span className="text-xs text-muted-foreground flex items-center gap-1 ml-auto sm:ml-0">
                    <Clock className="size-3" /> {n.created_at}
                  </span>
                </div>

                <h3 className="text-base font-bold text-foreground font-heading">
                  {n.title}
                </h3>

                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {n.message}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0 sm:self-center w-full sm:w-auto">
                {n.action_url && (
                  <Link href={n.action_url} className="w-full sm:w-auto">
                    <Button size="sm" className="w-full sm:w-auto gap-1.5 text-xs font-semibold">
                      <span>{n.action_label || "Open Circular"}</span>
                      <ExternalLink className="size-3" />
                    </Button>
                  </Link>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
