import type { Metadata } from "next";
import PortfolioShell from "@/components/Shell/PortfolioShell";
import ProjectsView from "@/components/Projects/ProjectsView";

export const metadata: Metadata = {
  title: "Projects — Divyanshu Prakash",
};

export default function ProjectsPage() {
  return (
    <PortfolioShell>
      <ProjectsView />
    </PortfolioShell>
  );
}
