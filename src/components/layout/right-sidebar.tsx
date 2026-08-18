"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Users, ArrowUpRight, MessageCircle, UserPlus, Check, Sparkles } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { INITIAL_CLUBS, INITIAL_PEERS, Club, UserProfile } from "@/lib/constants";
import { getCommunities, getPeers, toggleFollowPeer } from "@/lib/supabase-service";

export function RightSidebar() {
  const [clubs, setClubs] = useState<Club[]>(INITIAL_CLUBS.slice(0, 3));
  const [peers, setPeers] = useState<UserProfile[]>(INITIAL_PEERS);

  useEffect(() => {
    getCommunities().then((res) => setClubs(res.slice(0, 4)));
    getPeers().then((res) => setPeers(res));
  }, []);

  const handleFollow = async (id: string) => {
    const updated = await toggleFollowPeer(id);
    setPeers(updated);
  };

  return (
    <aside className="sticky top-0 hidden h-screen w-80 shrink-0 flex-col gap-6 overflow-y-auto border-l border-border bg-sidebar/30 backdrop-blur-md px-5 py-6 lg:flex no-scrollbar">
      {/* Featured Clubs */}
      <section>
        <div className="flex items-center justify-between mb-3 px-1">
          <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
            <Users className="size-3.5 text-primary" />
            Top Communities
          </h2>
          <Link
            href="/communities"
            className="text-xs font-medium text-primary hover:underline flex items-center gap-0.5"
          >
            View all <ArrowUpRight className="size-3" />
          </Link>
        </div>

        <div className="flex flex-col gap-2">
          {clubs.map((club) => (
            <Link
              key={club.id}
              href={`/communities/${club.clubusername}`}
              className="flex items-center gap-3 rounded-xl border border-border/60 bg-card p-2.5 transition-all hover:bg-accent/40 hover:border-primary/30 group"
            >
              <div className="size-9 shrink-0 rounded-lg bg-muted p-1 flex items-center justify-center border border-border">
                <img
                  src={club.logolink}
                  alt={club.clubtitle}
                  className="size-full object-contain"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-semibold text-foreground group-hover:text-primary transition-colors">
                  {club.clubtitle}
                </p>
                <p className="text-[11px] text-muted-foreground truncate">
                  {club.members_count} active students
                </p>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium shrink-0">
                {club.category}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Online Friends & Connect */}
      <section>
        <div className="flex items-center justify-between mb-3 px-1">
          <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
            <Sparkles className="size-3.5 text-accent" />
            Connect & Peers
          </h2>
          <Link
            href="/network"
            className="text-xs font-medium text-primary hover:underline flex items-center gap-0.5"
          >
            Directory <ArrowUpRight className="size-3" />
          </Link>
        </div>

        <div className="flex flex-col gap-2">
          {peers.slice(0, 4).map((peer) => (
            <div
              key={peer.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-border/60 bg-card p-2.5 hover:border-border transition-all"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="relative shrink-0">
                  <Avatar className="size-9 border">
                    <AvatarImage src={peer.avatar_url} alt={peer.name} />
                    <AvatarFallback>{peer.name[0]}</AvatarFallback>
                  </Avatar>
                  <span className="absolute bottom-0 right-0 size-2.5 rounded-full bg-emerald-500 ring-2 ring-background" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold">{peer.name}</p>
                  <p className="text-[11px] text-muted-foreground truncate">
                    {peer.branch.split(" ")[0]} • {peer.year.split(" ")[0]}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <Button
                  size="sm"
                  variant={peer.is_following ? "secondary" : "outline"}
                  className="h-7 px-2.5 text-[11px] font-medium"
                  onClick={() => handleFollow(peer.id)}
                >
                  {peer.is_following ? (
                    <>
                      <Check className="size-3 mr-1 text-emerald-600" />
                      Following
                    </>
                  ) : (
                    <>
                      <UserPlus className="size-3 mr-1" />
                      Follow
                    </>
                  )}
                </Button>
                <Link href="/connect">
                  <Button
                    size="icon"
                    variant="ghost"
                    className="size-7 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10"
                    title="Send Ephemeral Message"
                  >
                    <MessageCircle className="size-3.5" />
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Campus Notice Banner */}
      <div className="mt-auto rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/10 via-accent/5 to-transparent p-4">
        <div className="flex items-center gap-2 text-xs font-bold text-primary mb-1">
          <span className="flex size-2 rounded-full bg-primary animate-pulse" />
          Campus Tip
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed">
          Need second-hand calculators, books, or drafting kits? Check out the{" "}
          <Link href="/exchange" className="font-semibold text-foreground underline underline-offset-2">
            Campus Shop
          </Link>{" "}
          to connect with seniors.
        </p>
      </div>
    </aside>
  );
}