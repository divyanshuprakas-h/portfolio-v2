"use client";

import { useMemo, useState } from "react";
import { projects, type ProjectCategory } from "@/data/projects";
import NotesHeader from "./NotesHeader";
import NotesSectionSidebar from "./NotesSectionSidebar";
import NoteCard from "./NoteCard";

export default function NotesHubView() {
  const [query, setQuery] = useState("");
  const [guidesOnly, setGuidesOnly] = useState(false);
  const [activeSection, setActiveSection] = useState<"all" | ProjectCategory>("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (activeSection !== "all" && p.category !== activeSection) return false;
      if (guidesOnly && !p.hasGuide) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.guideSummary.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [query, guidesOnly, activeSection]);

  return (
    <div className="flex flex-col gap-6">
      <NotesHeader
        query={query}
        onChangeQuery={setQuery}
        guidesOnly={guidesOnly}
        onToggleGuidesOnly={() => setGuidesOnly((prev) => !prev)}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[190px_1fr]">
        <NotesSectionSidebar
          activeSection={activeSection}
          onSelectSection={setActiveSection}
        />

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-[#E4E4E4] bg-white p-10 text-center text-[14.5px] text-[#666666]">
            No build notes match that filter.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {filtered.map((project) => (
              <NoteCard key={project.slug} project={project} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
