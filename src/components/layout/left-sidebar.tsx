"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import {
  Bell,
  CalendarDays,
  Gamepad2,
  Home,
  LogOut,
  Mail,
  MapPin,
  MessageCircle,
  Moon,
  Network,
  Search,
  ShoppingBag,
  Sparkles,
  Sun,
  Users,
  ShieldCheck,
  UserRound,
} from "lucide-react";

import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { COHORT_LOGO } from "@/lib/constants";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface NavItem {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

const NAV_ITEMS: NavItem[] = [
  { href: "/home", label: "Home", icon: Home },
  { href: "/communities", label: "Communities", icon: Users },
  { href: "/network", label: "Friends", icon: Network },
  { href: "/connect", label: "Connect", icon: MessageCircle, badge: "30s" },
  { href: "/exchange", label: "Shop", icon: ShoppingBag },
  { href: "/xd", label: "XD", icon: Sparkles },
  { href: "/maps", label: "Campus Map", icon: MapPin },
  { href: "/calendar", label: "Calendar", icon: CalendarDays },
  { href: "/arcade", label: "Arcade", icon: Gamepad2 },
  { href: "/headsup", label: "HeadsUp", icon: Bell },
];

interface LeftSidebarProps {
  onOpenSearch?: () => void;
}

export function LeftSidebar({ onOpenSearch }: LeftSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  async function handleLogout() {
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
    } catch {}
    router.push("/login");
    router.refresh();
  }

  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-border bg-sidebar/50 backdrop-blur-md px-4 py-6 md:flex">
      {/* Brand Header */}
      <Link href="/home" className="mb-6 flex items-center gap-3 px-2 group">
        <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 p-1.5 transition-transform group-hover:scale-105">
          <img src={COHORT_LOGO} alt="Cohort" className="size-full object-contain" />
        </div>
        <div className="flex flex-col">
          <span className="text-lg font-bold font-heading tracking-tight text-foreground flex items-center gap-1.5">
            Cohort <span className="text-xs px-1.5 py-0.5 rounded bg-primary/15 text-primary font-medium">PCCOE</span>
          </span>
          <span className="text-[11px] text-muted-foreground">Official Student Hub</span>
        </div>
      </Link>

      {/* Global Quick Search Button */}
      <button
        onClick={onOpenSearch}
        className="mb-4 flex items-center justify-between gap-2 rounded-lg border border-border bg-background/80 px-3 py-2 text-xs text-muted-foreground hover:border-primary/50 hover:text-foreground transition-all shadow-sm"
      >
        <span className="flex items-center gap-2">
          <Search className="size-3.5" />
          <span>Quick search...</span>
        </span>
        <kbd className="rounded border bg-muted px-1.5 py-0.5 text-[10px] font-mono">⌘K</kbd>
      </button>

      {/* Nav items */}
      <nav className="flex flex-col gap-1 overflow-y-auto no-scrollbar flex-1 pr-1">
        {NAV_ITEMS.map(({ href, label, icon: Icon, badge }) => {
          const isActive = pathname === href || (href !== "/home" && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-150 ${
                isActive
                  ? "bg-primary text-primary-foreground shadow-sm glow-primary"
                  : "text-muted-foreground hover:bg-sidebar-accent hover:text-foreground"
              }`}
            >
              <span className="flex items-center gap-3">
                <Icon className="size-4 shrink-0" />
                <span>{label}</span>
              </span>
              {badge && (
                <span
                  className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                    isActive
                      ? "bg-primary-foreground/20 text-primary-foreground"
                      : "bg-accent/20 text-accent"
                  }`}
                >
                  {badge}
                </span>
              )}
            </Link>
          );
        })}

        <div className="my-2 h-px bg-border" />

        <Link
          href="/profile"
          className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all ${
            pathname === "/profile"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:bg-sidebar-accent hover:text-foreground"
          }`}
        >
          <UserRound className="size-4" />
          Profile
        </Link>

        <Link
          href="/contact"
          className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all ${
            pathname === "/contact"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:bg-sidebar-accent hover:text-foreground"
          }`}
        >
          <Mail className="size-4" />
          Contact Us
        </Link>

        <Link
          href="/admins"
          className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all ${
            pathname === "/admins"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:bg-sidebar-accent hover:text-foreground"
          }`}
        >
          <ShieldCheck className="size-4" />
          Admins Portal
        </Link>
      </nav>

      {/* Footer controls */}
      <div className="mt-auto pt-4 flex flex-col gap-2 border-t border-border">
        {mounted && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="w-full justify-between gap-2 text-xs font-medium">
                <span className="flex items-center gap-2">
                  {theme === "dark" ? <Moon className="size-3.5 text-primary" /> : <Sun className="size-3.5 text-amber-500" />}
                  <span>{theme === "dark" ? "Dark Mode" : "Light Mode"}</span>
                </span>
                <span className="text-[10px] text-muted-foreground">Switch</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-36">
              <DropdownMenuItem onClick={() => setTheme("light")} className="cursor-pointer text-xs flex items-center gap-2">
                <Sun className="size-3.5 text-amber-500" /> Light
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setTheme("dark")} className="cursor-pointer text-xs flex items-center gap-2">
                <Moon className="size-3.5 text-primary" /> Dark
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setTheme("system")} className="cursor-pointer text-xs">
                System Default
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}

        <Button
          variant="ghost"
          size="sm"
          className="w-full justify-start gap-2 text-xs text-muted-foreground hover:text-destructive hover:bg-destructive/10"
          onClick={handleLogout}
        >
          <LogOut className="size-3.5" />
          Sign Out
        </Button>
      </div>
    </aside>
  );
}