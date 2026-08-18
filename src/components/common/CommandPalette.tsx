"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  Users,
  MessageCircle,
  ShoppingBag,
  Calendar,
  Bell,
  MapPin,
  Gamepad2,
  Sparkles,
  User,
  ExternalLink,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { INITIAL_CLUBS, INITIAL_PEERS, INITIAL_MARKETPLACE, INITIAL_NOTICES } from "@/lib/constants";

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [open, onOpenChange]);

  const navItems = [
    { label: "Home Feed", href: "/home", icon: Sparkles, category: "Navigation" },
    { label: "Communities & Clubs", href: "/communities", icon: Users, category: "Navigation" },
    { label: "Connect (Ephemeral Chat)", href: "/connect", icon: MessageCircle, category: "Navigation" },
    { label: "Friends & Student Directory", href: "/network", icon: Users, category: "Navigation" },
    { label: "Shop / Marketplace", href: "/exchange", icon: ShoppingBag, category: "Navigation" },
    { label: "Campus Map & Navigation", href: "/maps", icon: MapPin, category: "Navigation" },
    { label: "Events & Exam Calendar", href: "/calendar", icon: Calendar, category: "Navigation" },
    { label: "HeadsUp Notices", href: "/headsup", icon: Bell, category: "Navigation" },
    { label: "Arcade Games", href: "/arcade", icon: Gamepad2, category: "Navigation" },
    { label: "My Profile", href: "/profile", icon: User, category: "Navigation" },
  ];

  const filteredNav = navItems.filter((i) =>
    i.label.toLowerCase().includes(query.toLowerCase())
  );

  const filteredClubs = INITIAL_CLUBS.filter(
    (c) =>
      c.clubtitle.toLowerCase().includes(query.toLowerCase()) ||
      c.category.toLowerCase().includes(query.toLowerCase())
  );

  const filteredPeers = INITIAL_PEERS.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.branch.toLowerCase().includes(query.toLowerCase()) ||
      p.skills.some((s) => s.toLowerCase().includes(query.toLowerCase()))
  );

  const filteredItems = INITIAL_MARKETPLACE.filter(
    (m) =>
      m.itemname.toLowerCase().includes(query.toLowerCase()) ||
      m.category.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelect = (href: string) => {
    onOpenChange(false);
    setQuery("");
    router.push(href);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl p-0 overflow-hidden border border-border bg-card shadow-2xl">
        <DialogHeader className="sr-only">
          <DialogTitle>Search Cohort</DialogTitle>
        </DialogHeader>

        <div className="flex items-center border-b px-4 py-3">
          <Search className="mr-3 size-5 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search communities, peers, marketplace, notices, or quick jump... (Cmd+K)"
            className="border-0 bg-transparent text-base focus-visible:ring-0 focus-visible:ring-offset-0 px-0"
            autoFocus
          />
          <kbd className="hidden sm:inline-flex select-none items-center gap-1 rounded border bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
            ESC
          </kbd>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-4 no-scrollbar">
          {/* Navigation Shortcuts */}
          {filteredNav.length > 0 && (
            <div>
              <p className="px-2 mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Quick Navigation
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {filteredNav.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.href}
                      onClick={() => handleSelect(item.href)}
                      className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-left hover:bg-accent hover:text-accent-foreground transition-colors group"
                    >
                      <span className="flex size-7 items-center justify-center rounded-md bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        <Icon className="size-4" />
                      </span>
                      <span className="font-medium flex-1 truncate">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Communities Results */}
          {filteredClubs.length > 0 && (
            <div>
              <p className="px-2 mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Communities ({filteredClubs.length})
              </p>
              <div className="space-y-1">
                {filteredClubs.slice(0, 4).map((club) => (
                  <button
                    key={club.id}
                    onClick={() => handleSelect(`/communities/${club.clubusername}`)}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left hover:bg-accent transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img src={club.logolink} alt={club.clubtitle} className="size-7 rounded-full object-contain bg-muted p-1" />
                      <div className="min-w-0">
                        <p className="font-medium text-sm truncate">{club.clubtitle}</p>
                        <p className="text-xs text-muted-foreground truncate">{club.tagline}</p>
                      </div>
                    </div>
                    <span className="text-xs text-primary font-medium px-2 py-0.5 rounded-full bg-primary/10 shrink-0">
                      {club.category}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Peers Results */}
          {filteredPeers.length > 0 && query.trim() !== "" && (
            <div>
              <p className="px-2 mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Students & Peers
              </p>
              <div className="space-y-1">
                {filteredPeers.slice(0, 3).map((peer) => (
                  <button
                    key={peer.id}
                    onClick={() => handleSelect(`/network`)}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left hover:bg-accent transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img src={peer.avatar_url} alt={peer.name} className="size-7 rounded-full object-cover" />
                      <div className="min-w-0">
                        <p className="font-medium text-sm truncate">{peer.name}</p>
                        <p className="text-xs text-muted-foreground truncate">{peer.branch} • {peer.year}</p>
                      </div>
                    </div>
                    <span className="text-xs text-muted-foreground">{peer.skills.slice(0, 2).join(", ")}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Marketplace Results */}
          {filteredItems.length > 0 && query.trim() !== "" && (
            <div>
              <p className="px-2 mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Shop Listings
              </p>
              <div className="space-y-1">
                {filteredItems.slice(0, 3).map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleSelect(`/exchange`)}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left hover:bg-accent transition-colors"
                  >
                    <p className="text-sm font-medium truncate">{item.itemname}</p>
                    <span className="text-sm font-semibold text-emerald-600">₹{item.price}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {filteredNav.length === 0 && filteredClubs.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              <p className="text-sm">No results found for &ldquo;{query}&rdquo;</p>
              <p className="text-xs mt-1">Try searching for club names, exams, drafters, or maps.</p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
