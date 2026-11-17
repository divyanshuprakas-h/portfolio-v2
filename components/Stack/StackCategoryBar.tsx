"use client";

import { stackFilters, type StackSectionId } from "@/data/stack";

interface StackCategoryBarProps {
  activeFilter: "all" | StackSectionId;
  onSelectFilter: (id: "all" | StackSectionId) => void;
}

export default function StackCategoryBar({
  activeFilter,
  onSelectFilter,
}: StackCategoryBarProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {stackFilters.map((filter) => {
        const active = activeFilter === filter.id;
        return (
          <button
            key={filter.id}
            type="button"
            onClick={() => onSelectFilter(filter.id)}
            className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-[13px] transition-colors ${
              active
                ? "border-[#0D0D0D] bg-[#0D0D0D] font-medium text-white"
                : "border-[#DCDCDC] bg-white text-[#333333] hover:border-[#0D0D0D]"
            }`}
          >
            {filter.label}
          </button>
        );
      })}
    </div>
  );
}
