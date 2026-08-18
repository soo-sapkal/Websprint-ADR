"use client";

import { useState } from "react";
import { Sparkles, Video, Play, ExternalLink, Flame, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function XDPage() {
  const [selectedTag, setSelectedTag] = useState("All");

  const highlights = [
    {
      id: "xd1",
      title: "Building Autonomous Rovers with ROS2 @ PCCOE Robotics Lab",
      category: "Robotics & Hardware",
      author: "IoT & Robotics Club",
      views: "1.2k views",
      duration: "4:20",
      image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&auto=format&fit=crop&q=80",
      description: "An insider look at how the PCCOE robotics team engineers autonomous path-planning rovers with LiDAR and Jetson Nano.",
    },
    {
      id: "xd2",
      title: "How to Crack Google & Siemens Campus Placements: Senior AMA",
      category: "Career & Tech",
      author: "Chirag Ferwani",
      views: "3.4k views",
      duration: "12:45",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop&q=80",
      description: "Step-by-step roadmap for DSA mastery, system design rounds, and resume optimization for top product companies.",
    },
    {
      id: "xd3",
      title: "Firodiya Karandak 2026 Drama Journey — Behind The Scenes",
      category: "Cultural & Arts",
      author: "Art Circle PCCOE",
      views: "2.1k views",
      duration: "6:15",
      image: "https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?w=800&auto=format&fit=crop&q=80",
      description: "Rehearsals, set design, live orchestra, and theatrical passion from the Art Circle cultural contingent.",
    },
  ];

  const tags = ["All", "Robotics & Hardware", "Career & Tech", "Cultural & Arts", "AI/ML"];

  const filtered = highlights.filter(
    (h) => selectedTag === "All" || h.category === selectedTag
  );

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-8">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
          <Sparkles className="size-4" /> c/xd • Discover
        </div>
        <h1 className="text-3xl font-extrabold font-heading tracking-tight">
          XD — Curated Campus Video Highlights
        </h1>
        <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
          Explore student-made short videos, technical demos, hackathon recap reels, and placement journey podcasts.
        </p>
      </div>

      {/* Tags */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {tags.map((tag) => (
          <button
            key={tag}
            onClick={() => setSelectedTag(tag)}
            className={`whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
              selectedTag === tag
                ? "bg-primary text-primary-foreground shadow-sm glow-primary"
                : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Video Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item) => (
          <Card
            key={item.id}
            className="border border-border bg-card rounded-2xl overflow-hidden shadow-sm hover:border-primary/40 hover:shadow-md transition-all group flex flex-col justify-between"
          >
            <div>
              <div className="relative h-48 w-full bg-muted overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="size-full object-cover transition-transform group-hover:scale-105 duration-300"
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                  <div className="size-12 rounded-full bg-primary/90 text-primary-foreground flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                    <Play className="size-5 fill-primary-foreground ml-0.5" />
                  </div>
                </div>
                <span className="absolute bottom-2.5 right-2.5 rounded bg-black/80 backdrop-blur-sm px-2 py-0.5 text-[10px] font-bold text-white">
                  {item.duration}
                </span>
              </div>

              <CardContent className="p-4 flex flex-col gap-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-primary">{item.category}</span>
                  <span className="text-muted-foreground">{item.views}</span>
                </div>

                <h3 className="font-bold text-sm text-foreground line-clamp-2 leading-snug">
                  {item.title}
                </h3>

                <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                  {item.description}
                </p>
              </CardContent>
            </div>

            <div className="p-4 pt-0 border-t border-border/60 mt-2 flex items-center justify-between text-xs text-muted-foreground">
              <span>By <strong>{item.author}</strong></span>
              <Button size="sm" variant="ghost" className="h-7 text-xs font-semibold gap-1 text-primary">
                <span>Watch</span>
                <ExternalLink className="size-3" />
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
