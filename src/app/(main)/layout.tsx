"use client";

import { useState } from "react";
import { LeftSidebar } from "@/components/layout/left-sidebar";
import { RightSidebar } from "@/components/layout/right-sidebar";
import { Navbar } from "@/components/layout/Navbar";
import { CommandPalette } from "@/components/common/CommandPalette";
import { BuddyWidget } from "@/components/common/BuddyWidget";
import { SpiderOverlay } from "@/components/common/SpiderOverlay";
import { FluidBackground } from "@/components/common/FluidBackground";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <div className="relative min-h-screen text-foreground">
      {/* Interactive fluid background (fixed, behind content) */}
      <FluidBackground />

      <div className="relative z-10 flex min-h-screen">
        {/* Left Collapsible Navigation */}
        <LeftSidebar onOpenSearch={() => setSearchOpen(true)} />

        {/* Main Content Area */}
        <div className="flex flex-1 flex-col min-w-0">
          <Navbar onOpenSearch={() => setSearchOpen(true)} />
          <main className="flex-1 overflow-y-auto">{children}</main>
        </div>

        {/* Right Contextual Widget Bar */}
        <RightSidebar />

        {/* Global Interactive Utilities */}
        <CommandPalette open={searchOpen} onOpenChange={setSearchOpen} />
        <BuddyWidget />
        <SpiderOverlay />
      </div>
    </div>
  );
}