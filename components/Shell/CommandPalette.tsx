"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { projects } from "@/data/projects";
import { CloseIcon, SearchIcon } from "@/components/Icons/MonochromeIcons";
import { navRoutes } from "./navItems";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

interface PaletteEntry {
  id: string;
  group: "Pages" | "Projects & Guides";
  title: string;
  subtitle: string;
  href: string;
}

export default function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const entries = useMemo<PaletteEntry[]>(() => {
    const pageEntries: PaletteEntry[] = navRoutes.map((route) => ({
      id: `page-${route.href}`,
      group: "Pages",
      title: route.label,
      subtitle: route.href,
      href: route.href,
    }));

    const projectEntries: PaletteEntry[] = projects.map((project) => ({
      id: `proj-${project.slug}`,
      group: "Projects & Guides",
      title: project.title,
      subtitle: `${project.categoryLabel} · ${project.tags.join(", ")}`,
      href: `/blog/${project.slug}`,
    }));

    return [...pageEntries, ...projectEntries];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries;
    return entries.filter(
      (entry) =>
        entry.title.toLowerCase().includes(q) ||
        entry.subtitle.toLowerCase().includes(q)
    );
  }, [entries, query]);

  const activeIndex =
    filtered.length > 0 ? Math.min(selectedIndex, filtered.length - 1) : 0;

  const handleClose = () => {
    setQuery("");
    setSelectedIndex(0);
    onClose();
  };

  useEffect(() => {
    if (!open) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev + 1) % filtered.length : 0
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault();
        router.push(filtered[activeIndex].href);
        handleClose();
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  });

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/30 px-4 pt-24 backdrop-blur-[2px]"
      onClick={handleClose}
    >
      <div
        role="dialog"
        aria-label="Quick jump palette"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[540px] overflow-hidden rounded-2xl border border-[#0D0D0D] bg-white shadow-[0_24px_60px_rgba(0,0,0,0.18)]"
      >
        <div className="flex items-center gap-3 border-b border-[#EAEAEA] px-4 py-3.5">
          <SearchIcon size={16} className="text-[#666666]" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Jump to page, project, or build guide..."
            className="flex-1 bg-transparent text-[14.5px] text-[#0D0D0D] placeholder-[#777777] outline-none"
          />
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close palette"
            className="cursor-pointer rounded-md p-1 text-[#666666] hover:bg-[#F2F2F2]"
          >
            <CloseIcon size={15} />
          </button>
        </div>

        <div className="max-h-[340px] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center text-[13.5px] text-[#666666]">
              No matching pages or build notes.
            </div>
          ) : (
            filtered.map((entry, idx) => (
              <button
                key={entry.id}
                type="button"
                onClick={() => {
                  router.push(entry.href);
                  handleClose();
                }}
                className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                  idx === activeIndex
                    ? "bg-[#0D0D0D] text-white"
                    : "text-[#0D0D0D] hover:bg-[#F4F4F4]"
                }`}
              >
                <div>
                  <div className="text-[14px] font-medium">{entry.title}</div>
                  <div
                    className={`text-[12px] ${
                      idx === activeIndex ? "text-white/70" : "text-[#666666]"
                    }`}
                  >
                    {entry.subtitle}
                  </div>
                </div>
                <span
                  className={`text-[11px] ${
                    idx === activeIndex ? "text-white/75" : "text-[#888888]"
                  }`}
                >
                  {entry.group}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
