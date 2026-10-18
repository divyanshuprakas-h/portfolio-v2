export type ProjectCategory =
  | "pcb-hardware"
  | "systems-kernel"
  | "robotics-cv"
  | "ai-backend"
  | "web-ui";

export type ProjectArtKind =
  | "pcb-esc"
  | "pcb-fc"
  | "kernel"
  | "ebpf"
  | "microtrace"
  | "aqi"
  | "voice-ai"
  | "rust-api"
  | "drone"
  | "slam"
  | "tracking"
  | "pid"
  | "rag"
  | "js100";

export interface ProjectBenchmark {
  stage: string;
  latency: string;
  throughput: string;
  notes: string;
}

export interface ProjectSection {
  id: string;
  heading: string;
  body: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  kicker: string;
  category: ProjectCategory;
  categoryLabel: string;
  art: ProjectArtKind;
  image?: string;
  year: string;
  dateLabel: string;
  readingTime: string;
  status: "Completed" | "In progress" | "Live";
  featured: boolean;
  hasGuide: boolean;
  isPrivateRepo?: boolean;
  shortDescription: string;
  guideSummary: string;
  tags: string[];
  repoUrl: string;
  liveUrl?: string;
  specs: { label: string; value: string }[];
  architectureFlow: string[];
  whatBroke: string;
  codeFile: string;
  codeLang: string;
  codeSnippet: string;
  sections: ProjectSection[];
  completedItems: string[];
  todoItems: string[];
  benchmarks: ProjectBenchmark[];
}

export const projectCategories: { id: "all" | ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "pcb-hardware", label: "PCBs & Hardware" },
  { id: "systems-kernel", label: "Systems & eBPF" },
  { id: "robotics-cv", label: "Robotics & CV" },
  { id: "ai-backend", label: "AI & Backend" },
  { id: "web-ui", label: "Web & UI" },
];

export const projects: ProjectItem[] = [
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}
