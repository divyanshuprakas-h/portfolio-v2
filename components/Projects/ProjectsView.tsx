"use client";

import { useMemo, useState } from "react";
import { projects, type ProjectCategory } from "@/data/projects";
import ProjectFilters, { type ProjectViewMode } from "./ProjectFilters";
import ProjectCard from "./ProjectCard";
import ProjectIndexTable from "./ProjectIndexTable";
import ProjectStatusList from "./ProjectStatusList";

export default function ProjectsView() {
  const [activeCategory, setActiveCategory] = useState<"all" | ProjectCategory>("all");
  const [viewMode, setViewMode] = useState<ProjectViewMode>("cards");

  const filteredProjects = useMemo(() => {
    if (activeCategory === "all") return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="flex flex-col gap-6">
      <ProjectFilters
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        viewMode={viewMode}
        onChangeViewMode={setViewMode}
      />

      {viewMode === "cards" && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      )}
      {viewMode === "index" && <ProjectIndexTable items={filteredProjects} />}
      {viewMode === "status" && <ProjectStatusList items={filteredProjects} />}
    </div>
  );
}
