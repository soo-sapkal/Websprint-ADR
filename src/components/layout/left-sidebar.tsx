"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import {
  Bell,
  CalendarDays,
  Gamepad2,
  Home,
  LogOut,
  Mail,
  Map,
  MessageCircle,
  Moon,
  Network,
  Search,
  Sparkles,
  Sun,
  Users,
} from "lucide-react";

import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const NAV_ITEMS = [
  { href: "/home", label: "Home", icon: Home },
  { href: "/communities", label: "Communities", icon: Users },
  { href: "/network", label: "Network", icon: Network },
  { href: "/connect", label: "Connect", icon: MessageCircle },
  { href: "/xd", label: "XD", icon: Sparkles },
  { href: "/maps", label: "Map", icon: Map },
  { href: "/calendar", label: "Calendar", icon: CalendarDays },
  { href: "/arcade", label: "Arcade", icon: Gamepad2 },
  { href: "/headsup", label: "HeadsUp", icon: Bell },
] as const;

export function LeftSidebar() {
  const router = useRouter();
  const { setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col border-r bg-background px-4 py-6 md:flex">
      <Link href="/home" className="mb-8 flex items-center gap-2 px-2">
        <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <Users className="size-5" />
        </span>
        <span className="text-lg font-semibold">Cohort</span>
      </Link>

      <nav className="flex flex-col gap-1">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className="flex items-center gap-3 rounded-md px-2 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            <Icon className="size-4" />
            {label}
          </Link>
        ))}
        <Link
          href="/contact"
          className="flex items-center gap-3 rounded-md px-2 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
        >
          <Mail className="size-4" />
          Contact
        </Link>
        <Link
          href="/search"
          className="flex items-center gap-3 rounded-md px-2 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
        >
          <Search className="size-4" />
          Search
        </Link>
      </nav>

      <div className="mt-auto flex flex-col gap-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="justify-start gap-3 px-2">
              {mounted ? (
                <Sun className="size-4" />
              ) : (
                <Moon className="size-4" />
              )}
              Dark mode
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            <DropdownMenuItem onClick={() => setTheme("light")}>
              Light
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setTheme("dark")}>
              Dark
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setTheme("system")}>
              System
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <Button
          variant="ghost"
          className="justify-start gap-3 px-2"
          onClick={handleLogout}
        >
          <LogOut className="size-4" />
          Log out
        </Button>
      </div>
    </aside>
  );
}