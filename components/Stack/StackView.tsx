"use client";

import { useMemo, useState } from "react";
import { stackGroups, type StackSectionId } from "@/data/stack";
import StackCategoryBar from "./StackCategoryBar";
import StackToolCard from "./StackToolCard";
import StackFamiliarBar from "./StackFamiliarBar";

export default function StackView() {
  const [activeFilter, setActiveFilter] = useState<"all" | StackSectionId>("all");

  const visibleGroups = useMemo(() => {
    if (activeFilter === "all") return stackGroups;
    return stackGroups.filter((group) => group.id === activeFilter);
  }, [activeFilter]);

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="text-[36px] font-semibold tracking-[-0.03em] text-[#0D0D0D] sm:text-[44px]">
            Stack
          </h1>
          <p className="mt-1 text-[15.5px] text-[#555555]">
            Tools I reach for daily.
          </p>
        </div>

        <StackCategoryBar
          activeFilter={activeFilter}
          onSelectFilter={setActiveFilter}
        />
      </header>

      <div className="overflow-hidden rounded-2xl border border-[#E4E4E4] bg-white">
        {visibleGroups.map((group, idx) => (
          <section
            key={group.id}
            className={`px-6 py-6 sm:px-8 ${
              idx > 0 ? "border-t border-[#EAEAEA]" : ""
            }`}
          >
            <div className="mb-4 flex items-baseline justify-between gap-2">
              <h2 className="text-[17.5px] font-semibold text-[#0D0D0D]">
                {group.title}
              </h2>
              <span className="text-[13px] text-[#777777]">{group.subtitle}</span>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {group.tools.map((tool) => (
                <StackToolCard key={tool.name} tool={tool} />
              ))}
            </div>
          </section>
        ))}

        <StackFamiliarBar />
      </div>
    </div>
  );
}
