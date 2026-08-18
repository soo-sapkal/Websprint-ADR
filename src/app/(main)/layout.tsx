import type { ReactNode } from "react";

import { LeftSidebar } from "@/components/layout/left-sidebar";
import { RightSidebar } from "@/components/layout/right-sidebar";

export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <LeftSidebar />
      <main className="min-w-0 flex-1">{children}</main>
      <RightSidebar />
    </div>
  );
}