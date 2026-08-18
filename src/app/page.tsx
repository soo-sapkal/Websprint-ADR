"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import {
  Users,
  MessageCircle,
  ShoppingBag,
  MapPin,
  Calendar,
  Sparkles,
  ArrowRight,
  Shield,
  Sun,
  Moon,
  ChevronDown,
  Flame,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { COHORT_LOGO, INITIAL_CLUBS } from "@/lib/constants";
import { LandingLoader } from "@/components/common/LandingLoader";
import { FluidBackground } from "@/components/common/FluidBackground";
import { SpiderOverlay } from "@/components/common/SpiderOverlay";

export default function LandingPage() {
  const { theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const [loadingComplete, setLoadingComplete] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const features = [
    {
      icon: Users,
      title: "30+ Campus Communities",
      desc: "Connect directly with GDGC, ACM, OWASP, GFG, AIMSA, Robotics, NSS, and Art Circle in unified club hubs.",
      link: "/communities",
      tag: "Community",
    },
    {
      icon: MessageCircle,
      title: "30s Ephemeral Chat",
      desc: "Peer-to-peer direct conversations with automatic 30-second self-destruct timers for complete student privacy.",
      link: "/connect",
      tag: "Connect",
    },
    {
      icon: ShoppingBag,
      title: "Campus Exchange & Shop",
      desc: "Buy and sell mini drafters, Casio calculators, books, sensor kits, and cycles safely with campus seniors.",
      link: "/exchange",
      tag: "Marketplace",
    },
    {
      icon: MapPin,
      title: "Interactive Campus Map",
      desc: "Find computer labs, mechanical workshops, seminar halls, library floors, and amenities effortlessly.",
      link: "/maps",
      tag: "Navigation",
    },
    {
      icon: Calendar,
      title: "Academic & Exam Calendar",
      desc: "Never miss SPPU In-Sem / End-Sem exam dates, hackathon deadlines, or college cultural festivals.",
      link: "/calendar",
      tag: "Schedule",
    },
    {
      icon: Flame,
      title: "XD Media & Meme Feed",
      desc: "Discover viral developer memes, Reddit tech highlights, and trending campus humor with quick swipe reels.",
      link: "/xd",
      tag: "Entertainment",
    },
  ];

  const faqs = [
    {
      q: "Who can join and use Cohort PCCOE?",
      a: "Cohort PCCOE is strictly designed for authenticated students, faculty, and alumni of Pimpri Chinchwad College of Engineering (PCCOE Pune) using their @pccoepune.org email accounts.",
    },
    {
      q: "How does the ephemeral 30-second chat work?",
      a: "When you send a message on the Connect tab, the timer starts as soon as the recipient reads it. Exactly 30 seconds later, the message permanently vanishes from both devices.",
    },
    {
      q: "Can I list second-hand items for sale or donation?",
      a: "Yes! In the Exchange tab, any PCCOE student can post textbooks, drafters, calculators, or project components to sell or pass down to juniors.",
    },
    {
      q: "How are campus notices verified?",
      a: "All notices in the HeadsUp circular feed are vetted and published directly by official department coordinators, T&P cell representatives, and verified club admins.",
    },
  ];

  return (
    <div className="relative min-h-screen text-foreground flex flex-col selection:bg-primary selection:text-primary-foreground">
      {/* Interactive fluid background + floating stickers */}
      <FluidBackground />
      <SpiderOverlay />

      <div className="relative z-10 flex min-h-screen flex-col">
      {/* Video Loader Overlay */}
      {!loadingComplete && (
        <LandingLoader onLoadingComplete={() => setLoadingComplete(true)} />
      )}

      {/* Top Navbar */}
      <header className="sticky top-0 z-50 w-full border-b border-border/80 bg-background/80 backdrop-blur-md px-6 py-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="size-9 rounded-xl bg-primary/10 border border-primary/20 p-1.5 flex items-center justify-center transition-transform group-hover:scale-105">
              <img src={COHORT_LOGO} alt="Cohort" className="size-full object-contain" />
            </div>
            <span className="font-heading font-extrabold text-xl tracking-tight">
              Cohort <span className="text-primary text-sm font-semibold">PCCOE</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition-colors">Features</a>
            <a href="#communities" className="hover:text-foreground transition-colors">Communities</a>
            <a href="#faq" className="hover:text-foreground transition-colors">FAQ</a>
            <Link href="/privacy-policy" className="hover:text-foreground transition-colors">Privacy</Link>
          </div>

          <div className="flex items-center gap-3">
            {mounted && (
              <Button
                variant="ghost"
                size="icon"
                className="size-9 rounded-full"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              >
                {theme === "dark" ? <Sun className="size-4 text-amber-500" /> : <Moon className="size-4 text-primary" />}
              </Button>
            )}

            <Link href="/login">
              <Button size="sm" className="rounded-xl px-4 font-bold text-xs shadow-md gap-1.5">
                <span>Enter Platform</span>
                <ArrowRight className="size-3.5" />
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-32">
        <div className="mx-auto max-w-5xl px-6 text-center">
          {/* Floating glowing pill */}
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-bold text-primary shadow-sm mb-6 animate-pulse">
            <Sparkles className="size-3.5" />
            <span>The Official Student Platform for PCCOE Pune</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black font-heading tracking-tight leading-[1.1] mb-6">
            Connect, Collaborate & <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Elevate Your Campus Life.
            </span>
          </h1>

          <p className="mx-auto max-w-2xl text-base sm:text-lg text-muted-foreground leading-relaxed mb-8">
            A unified digital campus ecosystem for PCCOE students. Discover 30+ clubs, chat with self-destructing privacy, trade student gear, and navigate campus with live maps.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/login" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto rounded-2xl px-8 h-12 text-sm font-bold shadow-xl glow-primary gap-2">
                <span>Get Started with College ID</span>
                <ArrowRight className="size-4" />
              </Button>
            </Link>

            <Link href="/communities" className="w-full sm:w-auto">
              <Button size="lg" variant="outline" className="w-full sm:w-auto rounded-2xl px-8 h-12 text-sm font-bold">
                Explore Communities
              </Button>
            </Link>
          </div>

          {/* Real-time stats bar */}
          <div className="mt-16 grid grid-cols-3 divide-x divide-border border border-border/80 rounded-2xl bg-card/60 backdrop-blur-md p-6 max-w-2xl mx-auto shadow-sm">
            <div>
              <p className="text-2xl sm:text-3xl font-black font-heading text-primary">350+</p>
              <p className="text-xs text-muted-foreground font-medium mt-0.5">Active Students</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-black font-heading text-accent">30+</p>
              <p className="text-xs text-muted-foreground font-medium mt-0.5">Student Clubs</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-black font-heading text-foreground">500+</p>
              <p className="text-xs text-muted-foreground font-medium mt-0.5">Peer Discussions</p>
            </div>
          </div>
        </div>

        {/* Ambient background glows */}
        <div className="absolute top-1/4 -left-48 size-96 rounded-full bg-primary/20 blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 -right-48 size-96 rounded-full bg-accent/20 blur-3xl pointer-events-none" />
      </section>

      {/* Infinite Curved Loop Banner Text Marquee */}
      <div className="w-full overflow-hidden bg-primary py-4 text-primary-foreground font-black font-heading uppercase text-sm sm:text-base tracking-widest select-none shadow-md">
        <div className="animate-curved-marquee flex gap-12 whitespace-nowrap">
          <span>GDGC PCCOE</span>
          <span>•</span>
          <span>ACM CHAPTER</span>
          <span>•</span>
          <span>OWASP SECURITY</span>
          <span>•</span>
          <span>GFG PCCOE</span>
          <span>•</span>
          <span>AIMSA AI/ML</span>
          <span>•</span>
          <span>ROBOTICS & IOT</span>
          <span>•</span>
          <span>ART CIRCLE CULTURAL</span>
          <span>•</span>
          <span>NSS UNIT</span>
          <span>•</span>
          <span>30S EPHEMERAL CHAT</span>
          <span>•</span>
          <span>CAMPUS SHOP</span>
          <span>•</span>
          <span>PCCOE MAPS</span>
          <span>•</span>
          <span>XD MEDIA FEED</span>
          <span>•</span>
        </div>
      </div>

      {/* Feature Grid */}
      <section id="features" className="py-20 px-6 max-w-6xl mx-auto w-full">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-primary">
            Comprehensive Suite
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading tracking-tight">
            Built Exclusively for the PCCOE Student Journey
          </h2>
          <p className="text-sm text-muted-foreground">
            Everything you need for academic synchronization, technical collaboration, and campus social life in one place.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <Link key={i} href={f.link} className="group">
                <Card className="h-full border border-border/80 bg-card rounded-2xl p-6 transition-all duration-300 hover:border-primary/40 hover:shadow-xl hover:-translate-y-1 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="size-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        <Icon className="size-6" />
                      </div>
                      <span className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                        {f.tag}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold font-heading text-foreground group-hover:text-primary transition-colors">
                      {f.title}
                    </h3>

                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {f.desc}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-border/60 flex items-center text-xs font-semibold text-primary gap-1">
                    <span>Explore feature</span>
                    <ArrowRight className="size-3 transition-transform group-hover:translate-x-1" />
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Communities Showcase Carousel */}
      <section id="communities" className="py-16 bg-muted/30 border-y border-border px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-primary">Student Chapters</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-heading">Explore Campus Clubs</h2>
            </div>
            <Link href="/communities">
              <Button variant="outline" size="sm" className="font-semibold text-xs gap-1.5">
                <span>View All 10+ Clubs</span>
                <ArrowRight className="size-3.5" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {INITIAL_CLUBS.slice(0, 5).map((club) => (
              <Link key={club.id} href={`/communities/${club.clubusername}`} className="group">
                <Card className="border border-border bg-card p-4 rounded-2xl text-center flex flex-col items-center gap-3 hover:border-primary/50 transition-all hover:scale-105">
                  <div className="size-16 rounded-2xl bg-muted p-2 border flex items-center justify-center">
                    <img src={club.logolink} alt={club.clubtitle} className="size-full object-contain" />
                  </div>
                  <div className="min-w-0 w-full">
                    <h4 className="font-bold text-xs truncate group-hover:text-primary transition-colors">
                      {club.clubtitle}
                    </h4>
                    <p className="text-[10px] text-muted-foreground truncate">{club.category}</p>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 px-6 max-w-4xl mx-auto w-full">
        <div className="text-center mb-12 space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-primary">Frequently Asked Questions</span>
          <h2 className="text-3xl font-extrabold font-heading">Got Questions? We&apos;ve Got Answers.</h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = activeFaq === idx;
            return (
              <Card
                key={idx}
                className="border border-border bg-card rounded-2xl overflow-hidden cursor-pointer transition-all"
                onClick={() => setActiveFaq(isOpen ? null : idx)}
              >
                <div className="flex items-center justify-between p-5 text-left font-bold text-sm font-heading">
                  <span>{faq.q}</span>
                  <ChevronDown className={`size-4 transition-transform duration-200 ${isOpen ? "rotate-180 text-primary" : ""}`} />
                </div>
                {isOpen && (
                  <div className="px-5 pb-5 text-xs text-muted-foreground leading-relaxed border-t border-border/40 pt-3">
                    {faq.a}
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      </section>

      {/* CTA Footer Banner */}
      <section className="py-16 px-6 max-w-5xl mx-auto w-full mb-12">
        <div className="rounded-3xl bg-gradient-to-r from-primary to-accent p-8 sm:p-12 text-center text-primary-foreground shadow-2xl relative overflow-hidden">
          <div className="relative z-10 max-w-xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-4xl font-black font-heading">
              Ready to Join Your Fellow Students?
            </h2>
            <p className="text-xs sm:text-sm text-primary-foreground/90 leading-relaxed">
              Login seamlessly with your institutional email and explore campus life together.
            </p>
            <Link href="/login" className="inline-block mt-2">
              <Button size="lg" className="rounded-2xl bg-background text-foreground hover:bg-background/90 font-extrabold text-sm h-11 px-8 shadow-xl">
                Sign In with PCCOE ID
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-border bg-card/60 px-6 py-8 text-xs text-muted-foreground">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <img src={COHORT_LOGO} alt="Cohort" className="size-6 object-contain" />
            <span className="font-bold text-foreground">Cohort PCCOE</span>
            <span>• Developed by Students for Students</span>
          </div>

          <div className="flex items-center gap-6">
            <Link href="/terms" className="hover:text-foreground transition-colors">Terms of Service</Link>
            <Link href="/privacy-policy" className="hover:text-foreground transition-colors">Privacy Policy</Link>
            <Link href="/contact" className="hover:text-foreground transition-colors">Contact</Link>
          </div>
        </div>
      </footer>
      </div>
    </div>
  );
}