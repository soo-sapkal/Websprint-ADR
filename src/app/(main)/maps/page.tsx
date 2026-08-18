"use client";

import { CampusMap } from "@/components/map/campus-map";
import { Sparkles, MapPin } from "lucide-react";

export default function CampusMapPage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
          <Sparkles className="size-4" /> PCCOE Campus Navigation
        </div>
        <h1 className="text-3xl font-extrabold font-heading tracking-tight">
          Interactive Campus Map
        </h1>
        <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
          Navigate PCCOE&apos;s sprawling academic blocks, computer laboratories, mechanical workshops, central library, reading hall, and amenities.
        </p>
      </div>

      <CampusMap />
    </div>
  );
}
