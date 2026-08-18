"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import {
  Users,
  Calendar,
  ExternalLink,
  Globe,
  ArrowLeft,
  Check,
  Plus,
  Sparkles,
  MapPin,
  Clock,
  Send,
  MessageSquare,
  Share2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { INITIAL_CLUBS, Club } from "@/lib/constants";
import { getCommunityBySlug, getJoinedClubs, toggleJoinClub } from "@/lib/supabase-service";

export default function CommunityDetailPage({
  params,
}: {
  params: Promise<{ clubusername: string }>;
}) {
  const resolvedParams = use(params);
  const [club, setClub] = useState<Club | null>(null);
  const [isJoined, setIsJoined] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCommunityBySlug(resolvedParams.clubusername).then((data) => {
      if (data) {
        setClub(data);
      } else {
        const fallback = INITIAL_CLUBS.find(
          (c) => c.clubusername.toLowerCase() === resolvedParams.clubusername.toLowerCase()
        );
        if (fallback) setClub(fallback);
      }
      setLoading(false);
    });

    const joined = getJoinedClubs();
    setIsJoined(joined.includes(resolvedParams.clubusername));
  }, [resolvedParams.clubusername]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="size-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
      </div>
    );
  }

  if (!club) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center justify-center gap-4 py-20 text-center">
        <h2 className="text-xl font-bold">Community Not Found</h2>
        <p className="text-sm text-muted-foreground">The requested club hub does not exist.</p>
        <Link href="/communities">
          <Button variant="outline">Back to Communities</Button>
        </Link>
      </div>
    );
  }

  const handleJoinToggle = () => {
    const updated = toggleJoinClub(club.clubusername);
    setIsJoined(updated.includes(club.clubusername));
  };

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-6">
      {/* Back button */}
      <Link href="/communities" className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground hover:text-foreground w-fit">
        <ArrowLeft className="size-3.5" /> Back to All Communities
      </Link>

      {/* Cover Banner */}
      <div className="relative h-48 sm:h-64 w-full overflow-hidden rounded-3xl border border-border bg-muted">
        <img src={club.coverlink} alt={club.clubtitle} className="size-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent" />

        <div className="absolute bottom-4 left-6 right-6 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="size-16 sm:size-20 rounded-2xl bg-card p-2 border-2 border-border shadow-xl flex items-center justify-center shrink-0">
              <img src={club.logolink} alt={club.clubtitle} className="size-full object-contain" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black font-heading text-foreground">
                  {club.clubtitle}
                </h1>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-primary text-primary-foreground font-semibold">
                  {club.category}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">{club.tagline}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              onClick={handleJoinToggle}
              variant={isJoined ? "secondary" : "default"}
              className="gap-1.5 font-semibold text-xs shadow-md"
            >
              {isJoined ? (
                <>
                  <Check className="size-4 text-emerald-600" /> Joined Member
                </>
              ) : (
                <>
                  <Plus className="size-4" /> Join Community
                </>
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Tabs Layout */}
      <Tabs defaultValue="about" className="w-full">
        <TabsList className="grid w-full grid-cols-3 max-w-md bg-muted/60 p-1">
          <TabsTrigger value="about" className="text-xs font-semibold">About & Info</TabsTrigger>
          <TabsTrigger value="events" className="text-xs font-semibold">
            Upcoming Events ({club.upcoming_events?.length || 0})
          </TabsTrigger>
          <TabsTrigger value="discussion" className="text-xs font-semibold">Discussions</TabsTrigger>
        </TabsList>

        {/* Tab 1: About */}
        <TabsContent value="about" className="mt-6 flex flex-col gap-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="md:col-span-2 border border-border bg-card rounded-2xl p-6">
              <h3 className="text-base font-bold font-heading mb-3">About {club.clubtitle}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
                {club.description}
              </p>

              <div className="mt-6 pt-6 border-t border-border flex flex-col gap-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Club Leadership</h4>
                <p className="text-sm font-semibold text-foreground">{club.leads}</p>
              </div>
            </Card>

            <Card className="border border-border bg-card rounded-2xl p-6 flex flex-col gap-4">
              <h3 className="text-sm font-bold font-heading">Connect & Socials</h3>
              <div className="flex flex-col gap-2.5 text-xs">
                {club.website && (
                  <a
                    href={club.website}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2.5 rounded-lg border p-2 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                  >
                    <Globe className="size-4 text-primary" />
                    <span className="font-medium truncate">Official Website</span>
                    <ExternalLink className="size-3 ml-auto" />
                  </a>
                )}
                {club.instagram && (
                  <a
                    href={club.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2.5 rounded-lg border p-2 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                  >
                    <Share2 className="size-4 text-rose-500" />
                    <span className="font-medium truncate">Instagram Page</span>
                    <ExternalLink className="size-3 ml-auto" />
                  </a>
                )}
                {club.linkedin && (
                  <a
                    href={club.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2.5 rounded-lg border p-2 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                  >
                    <Share2 className="size-4 text-blue-600" />
                    <span className="font-medium truncate">LinkedIn Chapter</span>
                    <ExternalLink className="size-3 ml-auto" />
                  </a>
                )}
              </div>

              <div className="mt-auto pt-4 border-t text-center">
                <p className="text-xs text-muted-foreground">Active Campus Members</p>
                <p className="text-2xl font-black font-heading text-primary mt-1">
                  {club.members_count + (isJoined ? 1 : 0)}
                </p>
              </div>
            </Card>
          </div>
        </TabsContent>

        {/* Tab 2: Events */}
        <TabsContent value="events" className="mt-6 flex flex-col gap-4">
          {club.upcoming_events && club.upcoming_events.length > 0 ? (
            club.upcoming_events.map((ev) => (
              <Card key={ev.id} className="border border-border bg-card rounded-2xl p-5 hover:border-primary/40 transition-all">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                        {ev.type}
                      </span>
                      <h4 className="text-base font-bold text-foreground">{ev.title}</h4>
                    </div>
                    <p className="text-xs text-muted-foreground">{ev.description}</p>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground pt-1">
                      <span className="flex items-center gap-1.5 font-medium text-foreground">
                        <Calendar className="size-3.5 text-primary" /> {ev.date}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="size-3.5" /> {ev.time}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin className="size-3.5" /> {ev.location}
                      </span>
                    </div>
                  </div>

                  <Button size="sm" className="shrink-0 text-xs font-semibold">
                    Register Slot
                  </Button>
                </div>
              </Card>
            ))
          ) : (
            <div className="text-center py-12 text-muted-foreground border rounded-2xl bg-card">
              <Calendar className="size-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm font-semibold">No upcoming events scheduled right now</p>
              <p className="text-xs mt-1">Check back soon for new hackathons and workshops.</p>
            </div>
          )}
        </TabsContent>

        {/* Tab 3: Discussions */}
        <TabsContent value="discussion" className="mt-6 flex flex-col gap-4">
          <Card className="border border-border bg-card rounded-2xl p-6 text-center">
            <MessageSquare className="size-8 mx-auto mb-2 text-primary" />
            <h4 className="text-sm font-bold">Community Discussion Room</h4>
            <p className="text-xs text-muted-foreground max-w-md mx-auto mt-1 mb-4">
              Join the official {club.clubtitle} chat on the Connect tab to brainstorm projects, ask questions, or form hackathon teams.
            </p>
            <Link href="/connect">
              <Button size="sm" className="gap-2 text-xs">
                <Send className="size-3.5" /> Open Connect Chat
              </Button>
            </Link>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
