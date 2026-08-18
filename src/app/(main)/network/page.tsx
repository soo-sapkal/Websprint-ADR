"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Users,
  Search,
  UserPlus,
  Check,
  MessageCircle,
  Sparkles,
  GraduationCap,
  Briefcase,
  Layers,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { INITIAL_PEERS, UserProfile } from "@/lib/constants";
import { getPeers, toggleFollowPeer } from "@/lib/supabase-service";

export default function NetworkPage() {
  const [peers, setPeers] = useState<UserProfile[]>(INITIAL_PEERS);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBranch, setSelectedBranch] = useState("All");
  const [selectedYear, setSelectedYear] = useState("All");

  const branches = ["All", "Computer", "IT", "AI & Data Science", "ENTC", "Mechanical", "Civil"];
  const years = ["All", "First Year (FE)", "Second Year (SE)", "Third Year (TE)", "Final Year (BE)"];

  useEffect(() => {
    getPeers().then(setPeers);
  }, []);

  const handleFollow = async (id: string) => {
    const updated = await toggleFollowPeer(id);
    setPeers(updated);
  };

  const filteredPeers = peers.filter((p) => {
    const matchesBranch = selectedBranch === "All" || p.branch.toLowerCase().includes(selectedBranch.toLowerCase());
    const matchesYear = selectedYear === "All" || p.year.toLowerCase().includes(selectedYear.split(" ")[0].toLowerCase());
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.bio.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.skills.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesBranch && matchesYear && matchesSearch;
  });

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-8">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
          <Sparkles className="size-4" /> PCCOE Student Network
        </div>
        <h1 className="text-3xl font-extrabold font-heading tracking-tight">
          Friends & Peer Directory
        </h1>
        <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
          Connect with classmates, collaborate on capstone projects, find mentors from senior years, and discover technical peers across departments.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3">
        <div className="relative">
          <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by student name, username, skill (e.g. React, PyTorch, CAD), or bio..."
            className="pl-9 text-sm"
          />
        </div>

        {/* Branch Filter Pills */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {branches.map((b) => (
            <button
              key={b}
              onClick={() => setSelectedBranch(b)}
              className={`whitespace-nowrap rounded-full px-3.5 py-1 text-xs font-semibold transition-all ${
                selectedBranch === b
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
              }`}
            >
              {b}
            </button>
          ))}
        </div>
      </div>

      {/* Peers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredPeers.map((peer) => (
          <Card
            key={peer.id}
            className="border border-border/80 bg-card rounded-2xl overflow-hidden shadow-sm hover:border-primary/40 hover:shadow-md transition-all flex flex-col justify-between"
          >
            <CardContent className="p-5 flex flex-col gap-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="size-12 border-2 border-border shadow-sm">
                    <AvatarImage src={peer.avatar_url} alt={peer.name} />
                    <AvatarFallback>{peer.name[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-bold text-sm text-foreground">{peer.name}</h3>
                    <p className="text-xs text-muted-foreground">@{peer.username}</p>
                  </div>
                </div>

                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
                  {peer.year.split(" ")[0]}
                </span>
              </div>

              <div className="text-xs text-muted-foreground flex items-center gap-1.5 font-medium">
                <GraduationCap className="size-3.5 text-primary shrink-0" />
                <span className="truncate">{peer.branch}</span>
              </div>

              <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                {peer.bio}
              </p>

              {/* Skills Tags */}
              <div className="flex flex-wrap gap-1 mt-1">
                {peer.skills.slice(0, 3).map((skill, i) => (
                  <span
                    key={i}
                    className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-primary/10 text-primary"
                  >
                    {skill}
                  </span>
                ))}
                {peer.skills.length > 3 && (
                  <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-md bg-muted text-muted-foreground">
                    +{peer.skills.length - 3}
                  </span>
                )}
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-border/60 mt-2">
                <span className="text-[11px] text-muted-foreground font-medium">
                  {peer.followers} connections
                </span>

                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant={peer.is_following ? "secondary" : "outline"}
                    className="h-8 text-xs font-semibold px-3"
                    onClick={() => handleFollow(peer.id)}
                  >
                    {peer.is_following ? (
                      <>
                        <Check className="size-3.5 mr-1 text-emerald-600" /> Connected
                      </>
                    ) : (
                      <>
                        <UserPlus className="size-3.5 mr-1" /> Connect
                      </>
                    )}
                  </Button>

                  <Link href="/connect">
                    <Button size="icon" className="size-8 rounded-lg" title="Send Ephemeral Message">
                      <MessageCircle className="size-3.5" />
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
