"use client";

import { projectCategories, projects, type ProjectCategory } from "@/data/projects";

interface NotesSectionSidebarProps {
  activeSection: "all" | ProjectCategory;
  onSelectSection: (section: "all" | ProjectCategory) => void;
}

export default function NotesSectionSidebar({
  activeSection,
  onSelectSection,
}: NotesSectionSidebarProps) {
  return (
    <aside aria-label="Note categories" className="flex flex-row gap-1.5 overflow-x-auto lg:flex-col">
      {projectCategories.map((cat) => {
        const count =
          cat.id === "all"
            ? projects.length
            : projects.filter((p) => p.category === cat.id).length;
        const active = activeSection === cat.id;

        return (
          <button
            key={cat.id}
            type="button"
            onClick={() => onSelectSection(cat.id)}
            className={`flex shrink-0 cursor-pointer items-center justify-between gap-4 rounded-lg px-3 py-2 text-[14px] transition-colors ${
              active
                ? "border border-[#E2E2E2] bg-white font-semibold text-[#0D0D0D]"
                : "border border-transparent text-[#555555] hover:text-[#0D0D0D]"
            }`}
          >
            <span>{cat.id === "all" ? "All notes" : cat.label}</span>
            <span className="text-[12.5px] text-[#777777]">{count}</span>
          </button>
        );
      })}
    </aside>
  );
}
