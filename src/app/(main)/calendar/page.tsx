"use client";

import { useEffect, useState } from "react";
import {
  Calendar as CalendarIcon,
  Clock,
  MapPin,
  Sparkles,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Filter,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { INITIAL_EVENTS, CalendarEvent } from "@/lib/constants";
import { getCalendarEvents } from "@/lib/supabase-service";

export default function CalendarPage() {
  const [events, setEvents] = useState<CalendarEvent[]>(INITIAL_EVENTS);
  const [selectedType, setSelectedType] = useState<string>("All");

  const types = ["All", "Hackathon", "Workshop", "Exam", "Club Meet", "Holiday", "Placement"];

  useEffect(() => {
    getCalendarEvents().then(setEvents);
  }, []);

  const filteredEvents = events.filter(
    (e) => selectedType === "All" || e.event_type === selectedType
  );

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
            <Sparkles className="size-4" /> Academic & Extracurricular Schedule
          </div>
          <h1 className="text-3xl font-extrabold font-heading tracking-tight mt-1">
            Campus Calendar & Events
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Stay synchronized with SPPU exam dates, hackathons, workshops, club auditions, and college holidays.
          </p>
        </div>
      </div>

      {/* Filter Tabs */}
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

      {/* Events List */}
      <div className="space-y-4">
        {filteredEvents.map((ev) => (
          <Card
            key={ev.id}
            className="border border-border/80 bg-card rounded-2xl overflow-hidden shadow-sm hover:border-primary/40 hover:shadow-md transition-all p-5"
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                {/* Date Badge */}
                <div className="flex flex-col items-center justify-center size-16 rounded-2xl bg-primary/10 border border-primary/20 text-primary font-bold shrink-0">
                  <span className="text-[11px] uppercase tracking-wider">
                    {new Date(ev.start_date).toLocaleString("default", { month: "short" })}
                  </span>
                  <span className="text-xl font-black font-heading">
                    {new Date(ev.start_date).getDate()}
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        ev.event_type === "Exam"
                          ? "bg-rose-500/10 text-rose-600"
                          : ev.event_type === "Hackathon"
                          ? "bg-purple-500/10 text-purple-600"
                          : "bg-primary/10 text-primary"
                      }`}
                    >
                      {ev.event_type}
                    </span>
                    <span className="text-xs text-muted-foreground">By {ev.organizer}</span>
                  </div>

                  <h3 className="text-base font-bold text-foreground font-heading">
                    {ev.event_name}
                  </h3>

                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {ev.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground pt-1">
                    {ev.time && (
                      <span className="flex items-center gap-1.5">
                        <Clock className="size-3.5 text-primary" /> {ev.time}
                      </span>
                    )}
                    <span className="flex items-center gap-1.5">
                      <MapPin className="size-3.5" /> {ev.location}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 sm:self-center w-full sm:w-auto">
                {ev.link ? (
                  <a href={ev.link} target="_blank" rel="noreferrer" className="w-full sm:w-auto">
                    <Button size="sm" className="w-full sm:w-auto gap-1.5 text-xs font-semibold">
                      <span>Register</span>
                      <ExternalLink className="size-3" />
                    </Button>
                  </a>
                ) : (
                  <Button size="sm" variant="outline" className="w-full sm:w-auto text-xs font-semibold">
                    Set Reminder
                  </Button>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
