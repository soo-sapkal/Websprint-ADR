"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Users, Search, Check, Plus, ExternalLink, ArrowRight, Shield, Sparkles } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { INITIAL_CLUBS, Club } from "@/lib/constants";
import { getCommunities, getJoinedClubs, toggleJoinClub } from "@/lib/supabase-service";

export default function CommunitiesPage() {
  const [clubs, setClubs] = useState<Club[]>(INITIAL_CLUBS);
  const [joinedClubs, setJoinedClubs] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Technical", "AI & ML", "Cybersecurity", "Cultural", "Social", "Robotics", "Leadership"];

  useEffect(() => {
    getCommunities().then((clubs) => {
      setClubs(clubs);
      setJoinedClubs(getJoinedClubs());
    });
  }, []);

  const handleToggleJoin = (slug: string) => {
    const updated = toggleJoinClub(slug);
    setJoinedClubs(updated);
  };

  const filteredClubs = clubs.filter((c) => {
    const matchesCat = selectedCategory === "All" || c.category === selectedCategory;
    const matchesSearch =
      c.clubtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.tagline.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-8">
      {/* Header Banner */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
          <Sparkles className="size-4" /> PCCOE Student Ecosystem
        </div>
        <h1 className="text-3xl font-extrabold font-heading tracking-tight">
          Campus Communities & Student Chapters
        </h1>
        <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
          Discover, join, and collaborate with over 30 student-driven clubs, technical chapters, cultural teams, and social outreach bodies across PCCOE.
        </p>
      </div>

      {/* Search & Category Filter */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search GDGC, ACM, OWASP, GFG, AIMSA, NSS, Art Circle..."
            className="pl-9 text-sm"
          />
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
              selectedCategory === cat
                ? "bg-primary text-primary-foreground shadow-sm glow-primary"
                : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Clubs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredClubs.map((club) => {
          const isJoined = joinedClubs.includes(club.clubusername);
          return (
            <Card
              key={club.id}
              className="border border-border/80 bg-card rounded-2xl overflow-hidden shadow-sm hover:border-primary/40 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <CardContent className="p-5 flex flex-col gap-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="size-12 rounded-xl bg-muted p-1.5 border border-border flex items-center justify-center shrink-0">
                      <img
                        src={club.logolink}
                        alt={club.clubtitle}
                        className="size-full object-contain"
                      />
                    </div>
                    <div>
                      <h3 className="font-bold font-heading text-base text-foreground leading-snug">
                        {club.clubtitle}
                      </h3>
                      <p className="text-xs text-muted-foreground">{club.tagline}</p>
                    </div>
                  </div>

                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-primary/10 text-primary shrink-0">
                    {club.category}
                  </span>
                </div>

                <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                  {club.description}
                </p>

                <div className="flex items-center justify-between pt-3 border-t border-border/60 text-xs">
                  <div className="flex items-center gap-1.5 text-muted-foreground font-medium">
                    <Users className="size-3.5" />
                    <span>{club.members_count + (isJoined ? 1 : 0)} students</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      variant={isJoined ? "secondary" : "outline"}
                      className="h-8 text-xs font-semibold"
                      onClick={() => handleToggleJoin(club.clubusername)}
                    >
                      {isJoined ? (
                        <>
                          <Check className="size-3.5 mr-1 text-emerald-600" /> Joined
                        </>
                      ) : (
                        <>
                          <Plus className="size-3.5 mr-1" /> Join Club
                        </>
                      )}
                    </Button>

                    <Link href={`/communities/${club.clubusername}`}>
                      <Button size="sm" className="h-8 text-xs font-semibold gap-1">
                        <span>Hub</span>
                        <ArrowRight className="size-3" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
