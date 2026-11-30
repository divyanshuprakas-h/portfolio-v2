import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProjectBySlug, projects } from "@/data/projects";
import BuildGuideView from "@/components/Blog/BuildGuideView";
import BuddyDock from "@/components/Buddy/BuddyDock";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Not Found — Divyanshu Prakash" };
  }
  return {
    title: `${project.title} — Build Notes`,
    description: project.guideSummary,
  };
}

export default async function BuildGuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <BuildGuideView project={project} />
      <BuddyDock />
    </>
  );
}
