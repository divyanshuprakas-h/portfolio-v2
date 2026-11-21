"use client";

import { projectCategories, projects, type ProjectCategory } from "@/data/projects";

export type ProjectViewMode = "cards" | "index" | "status";

interface ProjectFiltersProps {
  activeCategory: "all" | ProjectCategory;
  onSelectCategory: (cat: "all" | ProjectCategory) => void;
  viewMode: ProjectViewMode;
  onChangeViewMode: (mode: ProjectViewMode) => void;
}

export default function ProjectFilters({
  activeCategory,
  onSelectCategory,
  viewMode,
  onChangeViewMode,
}: ProjectFiltersProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="text-[36px] font-semibold tracking-[-0.03em] text-[#0D0D0D] sm:text-[44px]">
          Projects
        </h1>

        <div
          role="group"
          aria-label="Projects layout toggle"
          className="inline-flex rounded-[10px] border border-[#DCDCDC] bg-white p-[3px] text-[13.5px]"
        >
          <button
            type="button"
            onClick={() => onChangeViewMode("cards")}
            className={`cursor-pointer rounded-[7px] px-3.5 py-1.5 transition-colors ${
              viewMode === "cards"
                ? "bg-[#0D0D0D] font-medium text-white"
                : "text-[#666666] hover:text-[#0D0D0D]"
            }`}
          >
            Cards
          </button>
          <button
            type="button"
            onClick={() => onChangeViewMode("index")}
            className={`cursor-pointer rounded-[7px] px-3.5 py-1.5 transition-colors ${
              viewMode === "index"
                ? "bg-[#0D0D0D] font-medium text-white"
                : "text-[#666666] hover:text-[#0D0D0D]"
            }`}
          >
            Index table
          </button>
          <button
            type="button"
            onClick={() => onChangeViewMode("status")}
            className={`cursor-pointer rounded-[7px] px-3.5 py-1.5 transition-colors ${
              viewMode === "status"
                ? "bg-[#0D0D0D] font-medium text-white"
                : "text-[#666666] hover:text-[#0D0D0D]"
            }`}
          >
            Status list
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2.5">
        {projectCategories.map((cat) => {
          const count =
            cat.id === "all"
              ? projects.length
              : projects.filter((p) => p.category === cat.id).length;
          const active = activeCategory === cat.id;

          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              className={`cursor-pointer rounded-full border px-4 py-1.5 text-[13.5px] transition-colors ${
                active
                  ? "border-[#0D0D0D] bg-[#0D0D0D] font-medium text-white"
                  : "border-[#DCDCDC] bg-white text-[#444444] hover:border-[#0D0D0D] hover:text-[#0D0D0D]"
              }`}
            >
              {cat.id === "all" ? `${cat.label} (${count})` : cat.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
