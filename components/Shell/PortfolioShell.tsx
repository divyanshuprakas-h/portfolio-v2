"use client";

import { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import MobileNav from "./MobileNav";
import CommandPalette from "./CommandPalette";
import BuddyDock from "@/components/Buddy/BuddyDock";

interface PortfolioShellProps {
  children: React.ReactNode;
}

export default function PortfolioShell({ children }: PortfolioShellProps) {
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const handleShortcut = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  return (
    <div className="min-h-screen bg-[#F4F4F4] text-[#0D0D0D]">
      <MobileNav onOpenCommandPalette={() => setPaletteOpen(true)} />

      <div className="mx-auto flex w-full max-w-[1480px] gap-9 px-4 py-6 sm:px-7 lg:px-10 lg:py-7">
        <Sidebar onOpenCommandPalette={() => setPaletteOpen(true)} />
        <main className="min-w-0 flex-1 pb-24 lg:pb-12">{children}</main>
      </div>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
      />
      <BuddyDock />
    </div>
  );
}
