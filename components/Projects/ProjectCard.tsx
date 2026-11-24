import Link from "next/link";
import type { ProjectItem } from "@/data/projects";
import ProjectSchematic from "@/components/Artwork/ProjectSchematic";

export default function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <article className="flex flex-col justify-between rounded-[14px] border border-[#E4E4E4] bg-white p-4 transition-colors hover:border-[#0D0D0D]">
      <div>
        <Link
          href={`/blog/${project.slug}`}
          className="block aspect-[16/10] w-full overflow-hidden rounded-[10px] border border-[#E6E6E6]"
        >
          <ProjectSchematic
            kind={project.art}
            image={project.image}
            alt={project.title}
            className="h-full w-full"
          />
        </Link>

        <div className="mt-3.5 flex items-start justify-between gap-2">
          <h2 className="text-[17px] font-semibold tracking-tight text-[#0D0D0D]">
            {project.title}
          </h2>
          <span
            className={`mt-0.5 shrink-0 rounded-full px-2 py-0.5 text-[10.5px] font-medium ${
              project.status === "In progress"
                ? "border border-[#D0D0D0] bg-[#FAFAFA] text-[#444444]"
                : "bg-[#0D0D0D] text-white"
            }`}
          >
            {project.status === "In progress" ? "Needs work" : project.status}
          </span>
        </div>
        <p className="mt-1.5 text-[13.5px] leading-[1.48] text-[#525252]">
          {project.shortDescription}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-[#F3F3F3] px-2.5 py-1 text-[11.5px] text-[#333333]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-[#F0F0F0] pt-3 text-[13px] font-medium">
        <Link
          href={`/blog/${project.slug}`}
          className="text-[#0D0D0D] underline underline-offset-4 hover:opacity-70"
        >
          {project.hasGuide ? "Build Guide ↗" : "Architecture ↗"}
        </Link>
        <div className="flex items-center gap-3 text-[#666666]">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#0D0D0D]"
            >
              Live
            </a>
          )}
          {project.isPrivateRepo ? (
            <span
              title="Source repository is private for academic integrity"
              className="text-[#888888]"
            >
              Private Repo
            </span>
          ) : (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#0D0D0D]"
            >
              GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
