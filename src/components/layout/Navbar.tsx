"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Search, Sparkles, Bell, Menu, X, Users, MessageCircle, ShoppingBag, MapPin, CalendarDays, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { COHORT_LOGO, CURRENT_USER, UserProfile } from "@/lib/constants";
import { getActiveUser } from "@/lib/supabase-service";

interface NavbarProps {
  onOpenSearch?: () => void;
}

export function Navbar({ onOpenSearch }: NavbarProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<UserProfile>(CURRENT_USER);

  useEffect(() => {
    getActiveUser().then(setUser);
  }, []);

  const navLinks = [
    { href: "/home", label: "Home" },
    { href: "/communities", label: "Communities" },
    { href: "/connect", label: "Connect" },
    { href: "/network", label: "Friends" },
    { href: "/exchange", label: "Shop" },
    { href: "/maps", label: "Map" },
    { href: "/calendar", label: "Calendar" },
    { href: "/headsup", label: "HeadsUp" },
  ];

  return (
    <header className="sticky top-0 z-40 flex h-14 w-full items-center justify-between border-b border-border bg-background/80 backdrop-blur-md px-4 lg:hidden">
      <Link href="/home" className="flex items-center gap-2">
        <img src={COHORT_LOGO} alt="Cohort" className="size-7 object-contain" />
        <span className="font-heading font-bold text-base">Cohort PCCOE</span>
      </Link>

      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="icon"
          className="size-8 rounded-full"
          onClick={onOpenSearch}
        >
          <Search className="size-4" />
        </Button>

        <Link href="/headsup">
          <Button variant="ghost" size="icon" className="size-8 rounded-full relative">
            <Bell className="size-4" />
            <span className="absolute top-1 right-1 size-2 rounded-full bg-destructive" />
          </Button>
        </Link>

        <Link href="/profile">
          <Avatar className="size-8 border">
            <AvatarImage src={user.avatar_url} alt={user.name} />
            <AvatarFallback>{user.name[0]}</AvatarFallback>
          </Avatar>
        </Link>

        <Button
          variant="ghost"
          size="icon"
          className="size-8"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </Button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="absolute top-14 left-0 w-full border-b border-border bg-background p-4 shadow-xl flex flex-col gap-2">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                pathname === item.href
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
