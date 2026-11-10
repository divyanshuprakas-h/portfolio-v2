"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { profile } from "@/data/profile";
import {
  CloseIcon,
  MenuIcon,
  SearchIcon,
} from "@/components/Icons/MonochromeIcons";
import SidebarAvatar from "@/components/Artwork/SidebarAvatar";
import { isRouteActive, navRoutes } from "./navItems";

interface MobileNavProps {
  onOpenCommandPalette: () => void;
}

export default function MobileNav({ onOpenCommandPalette }: MobileNavProps) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-[#E4E4E4] bg-white px-4 py-3 lg:hidden">
        <Link href="/" className="flex items-center gap-2.5">
          <SidebarAvatar size={34} />
          <span className="text-[15px] font-semibold text-[#0D0D0D]">
            {profile.name}
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Quick search"
            className="cursor-pointer rounded-lg border border-[#E4E4E4] bg-[#FAFAFA] p-2 text-[#111111]"
          >
            <SearchIcon size={16} />
          </button>
          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-label={drawerOpen ? "Close menu" : "Open menu"}
            className="cursor-pointer rounded-lg border border-[#E4E4E4] bg-white p-2 text-[#111111]"
          >
            {drawerOpen ? <CloseIcon size={18} /> : <MenuIcon size={18} />}
          </button>
        </div>
      </header>

      {drawerOpen && (
        <div className="fixed inset-x-0 top-[57px] bottom-0 z-40 bg-white p-5 lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
            {navRoutes.map((item) => {
              const active = isRouteActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setDrawerOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-[16px] ${
                    active
                      ? "bg-[#F2F2F2] font-semibold text-[#0D0D0D]"
                      : "text-[#555555]"
                  }`}
                >
                  <span>
                    {item.label}
                    {item.suffix ? ` ${item.suffix}` : ""}
                  </span>
                  {active && <span className="h-1.5 w-1.5 rounded-full bg-[#0D0D0D]" />}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </>
  );
}
