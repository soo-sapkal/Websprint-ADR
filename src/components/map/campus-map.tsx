"use client";

import { useState } from "react";
import { MapPin, Navigation, Info, Search, Building2, Layers } from "lucide-react";
import { CAMPUS_LOCATIONS, CampusLocation } from "@/lib/constants";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function CampusMap() {
  const [selectedLocation, setSelectedLocation] = useState<CampusLocation>(CAMPUS_LOCATIONS[0]);
  const [filterCategory, setFilterCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categories = ["All", "Academic", "Labs & Workshops", "Library & Study", "Food & Amenities", "Admin", "Hostel & Sports"];

  const filteredLocations = CAMPUS_LOCATIONS.filter((loc) => {
    const matchesCategory = filterCategory === "All" || loc.category === filterCategory;
    const matchesSearch = loc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          loc.building.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          loc.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="flex flex-col gap-6">
      {/* Search & Filter Header */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search departments, labs, seminar halls, library, canteen..."
            className="pl-9 text-sm"
          />
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilterCategory(cat)}
            className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
              filterCategory === cat
                ? "bg-primary text-primary-foreground shadow-sm"
                : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Interactive Map Canvas Container */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 relative min-h-[460px] rounded-2xl border border-border bg-card overflow-hidden shadow-inner flex items-center justify-center p-4">
          {/* Stylized Campus Ground Grid */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--color-border)_1px,_transparent_1px)] [background-size:24px_24px] opacity-40" />

          {/* Campus Map Graphic & Roads */}
          <svg className="absolute inset-0 size-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
            {/* Campus Outline Perimeter */}
            <rect x="8%" y="8%" width="84%" height="84%" rx="24" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="6 6" className="text-muted-foreground/30" />
            
            {/* Internal Campus Pathways */}
            <path d="M 150 400 L 400 400 L 400 150 L 700 150 L 700 450" fill="none" stroke="currentColor" strokeWidth="12" className="text-muted/60" />
            <path d="M 400 400 L 400 650" fill="none" stroke="currentColor" strokeWidth="12" className="text-muted/60" />
            
            {/* Main Garden Lawn */}
            <circle cx="50%" cy="50%" r="60" fill="currentColor" className="text-emerald-500/10" />
            <text x="50%" y="50%" textAnchor="middle" dy=".3em" fill="currentColor" className="text-[10px] font-bold uppercase tracking-widest text-emerald-600/70">
              Campus Green Lawn
            </text>
          </svg>

          {/* Campus Location Pins */}
          {CAMPUS_LOCATIONS.map((loc) => {
            const isSelected = selectedLocation.id === loc.id;
            return (
              <button
                key={loc.id}
                onClick={() => setSelectedLocation(loc)}
                style={{ left: `${loc.coordinates.x}%`, top: `${loc.coordinates.y}%` }}
                className={`group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center transition-all duration-300 z-10 ${
                  isSelected ? "scale-125 z-20" : "hover:scale-110"
                }`}
              >
                <div
                  className={`flex size-10 items-center justify-center rounded-2xl shadow-lg transition-all ${
                    isSelected
                      ? "bg-primary text-primary-foreground ring-4 ring-primary/30"
                      : "bg-card text-foreground border border-border group-hover:border-primary group-hover:text-primary"
                  }`}
                >
                  <Building2 className="size-5" />
                </div>
                <span
                  className={`mt-1.5 whitespace-nowrap rounded-md px-2 py-0.5 text-[11px] font-bold shadow-md transition-all ${
                    isSelected
                      ? "bg-primary text-primary-foreground"
                      : "bg-card/90 text-foreground border border-border backdrop-blur-sm"
                  }`}
                >
                  {loc.building}
                </span>
              </button>
            );
          })}

          <div className="absolute bottom-3 left-3 bg-card/90 border border-border backdrop-blur-md rounded-lg px-3 py-1.5 text-[11px] text-muted-foreground flex items-center gap-2">
            <span className="size-2 rounded-full bg-primary animate-ping" />
            Click any building pin to view floor details & facilities
          </div>
        </div>

        {/* Selected Building Details Sidebar */}
        <div className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary mb-2">
            <Layers className="size-4" />
            Building Specifications
          </div>

          <h3 className="text-xl font-bold font-heading text-foreground mb-1">
            {selectedLocation.name}
          </h3>

          <div className="flex items-center gap-2 my-2">
            <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
              {selectedLocation.category}
            </span>
            <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
              {selectedLocation.floor || "Multiple Floors"}
            </span>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed my-4">
            {selectedLocation.description}
          </p>

          <div className="mt-auto space-y-3 pt-4 border-t border-border">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Campus Zone:</span>
              <span className="font-semibold text-foreground">{selectedLocation.building}</span>
            </div>
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Wheelchair Accessible:</span>
              <span className="font-semibold text-emerald-600">Yes (Ramp & Elevator)</span>
            </div>
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>High Speed Campus Wi-Fi:</span>
              <span className="font-semibold text-emerald-600">Available</span>
            </div>

            <Button className="w-full mt-2 gap-2" size="sm">
              <Navigation className="size-4" /> Get Walking Directions
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}