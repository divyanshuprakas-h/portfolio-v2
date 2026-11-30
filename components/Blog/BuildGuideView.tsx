import Link from "next/link";
import type { ProjectItem } from "@/data/projects";
import ProjectSchematic from "@/components/Artwork/ProjectSchematic";
import GuideSpecStrip from "./GuideSpecStrip";
import GuideArchitectureCard from "./GuideArchitectureCard";
import GuideCodeBlock from "./GuideCodeBlock";
import GuideBenchmarksTable from "./GuideBenchmarksTable";
import GuideChecklistCard from "./GuideChecklistCard";
import GuideToc from "./GuideToc";

export default function BuildGuideView({ project }: { project: ProjectItem }) {
  return (
    <div className="min-h-screen bg-white text-[#0D0D0D]">
      <div className="mx-auto grid max-w-[1260px] grid-cols-1 gap-12 px-5 py-8 sm:px-10 lg:grid-cols-[1fr_220px] lg:py-10">
        <article className="min-w-0 pb-20">
          {/* Top navigation */}
          <div className="mb-6 flex items-center justify-between border-b border-[#EAEAEA] pb-4 text-[14px]">
            <Link
              href="/blog"
              className="font-medium text-[#555555] transition-colors hover:text-[#0D0D0D]"
            >
              ← Back to Build Notes
            </Link>
            <div className="flex items-center gap-2.5">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg border border-[#DCDCDC] px-3 py-1.5 text-[13px] font-medium text-[#0D0D0D] hover:border-[#0D0D0D]"
                >
                  Live ↗
                </a>
              )}
              {project.isPrivateRepo ? (
                <span
                  title="Source repository is private for academic integrity"
                  className="rounded-lg border border-[#DCDCDC] bg-[#F7F7F7] px-3.5 py-1.5 text-[13px] font-medium text-[#555555]"
                >
                  Private Repo
                </span>
              ) : (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg border border-[#0D0D0D] px-3.5 py-1.5 text-[13px] font-medium text-[#0D0D0D] transition-colors hover:bg-[#0D0D0D] hover:text-white"
                >
                  GitHub Source ↗
                </a>
              )}
            </div>
          </div>

          {/* Header */}
          <header id="overview">
            <div className="mb-2.5 flex flex-wrap items-center gap-2.5 text-[13px] text-[#666666]">
              <span>{project.categoryLabel}</span>
              <span>·</span>
              <span>{project.dateLabel}</span>
              <span>·</span>
              <span>{project.readingTime}</span>
            </div>
            <h1 className="text-[32px] leading-[1.12] font-semibold tracking-[-0.03em] text-[#0D0D0D] sm:text-[42px]">
              {project.title}
            </h1>
            <p className="mt-3 max-w-[70ch] text-[16.5px] leading-[1.58] text-[#4A4A4A]">
              {project.guideSummary}
            </p>
          </header>

          {/* Hero Image / Schematic */}
          <div className="mt-6 h-[240px] w-full overflow-hidden rounded-xl border border-[#E4E4E4] sm:h-[320px]">
            <ProjectSchematic
              kind={project.art}
              image={project.image}
              alt={project.title}
              fit="contain"
              className="h-full w-full"
            />
          </div>

          <div className="mt-5">
            <GuideSpecStrip specs={project.specs} />
          </div>

          {/* Architecture + Code */}
          <section id="architecture" className="mt-8">
            <h2 className="mb-3 text-[21px] font-semibold tracking-tight text-[#0D0D0D]">
              Pipeline &amp; core implementation
            </h2>
            <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
              <GuideArchitectureCard
                nodes={project.architectureFlow}
                whatBroke={project.whatBroke}
              />
              <GuideCodeBlock
                filename={project.codeFile}
                language={project.codeLang}
                code={project.codeSnippet}
              />
            </div>
          </section>

          {/* Narrative Sections */}
          {project.sections.map((section) => (
            <section key={section.id} id={section.id} className="mt-8">
              <h2 className="mb-2.5 text-[21px] font-semibold tracking-tight text-[#0D0D0D]">
                {section.heading}
              </h2>
              <p className="max-w-[72ch] text-[15.5px] leading-[1.7] text-[#262626]">
                {section.body}
              </p>
            </section>
          ))}

          {/* Benchmarks */}
          <section id="benchmarks" className="mt-8">
            <h2 className="mb-3 text-[21px] font-semibold tracking-tight text-[#0D0D0D]">
              Measured benchmarks
            </h2>
            <GuideBenchmarksTable benchmarks={project.benchmarks} />
          </section>

          <GuideChecklistCard project={project} />
        </article>

        <GuideToc sections={project.sections} />
      </div>
    </div>
  );
}
