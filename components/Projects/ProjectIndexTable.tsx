import Link from "next/link";
import type { ProjectItem } from "@/data/projects";

export default function ProjectIndexTable({
  items,
}: {
  items: ProjectItem[];
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#E4E4E4] bg-white">
      <div className="hidden grid-cols-[72px_1.5fr_1fr_1.2fr_140px] border-b border-[#EAEAEA] bg-[#FAFAFA] px-5 py-3 text-[12px] font-medium tracking-wider text-[#666666] uppercase md:grid">
        <span>Year</span>
        <span>Project</span>
        <span>Domain</span>
        <span>Stack</span>
        <span className="text-right">Links</span>
      </div>

      <div className="divide-y divide-[#F0F0F0]">
        {items.map((project) => (
          <div
            key={project.slug}
            className="grid grid-cols-1 items-center gap-2 px-5 py-4 transition-colors hover:bg-[#FAFAFA] md:grid-cols-[72px_1.5fr_1fr_1.2fr_140px] md:gap-4"
          >
            <span className="font-mono text-[12.5px] text-[#666666]">
              {project.year}
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href={`/blog/${project.slug}`}
                  className="text-[15px] font-semibold text-[#0D0D0D] hover:underline hover:underline-offset-4"
                >
                  {project.title}
                </Link>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10.5px] font-medium ${
                    project.status === "In progress"
                      ? "border border-[#D4D4D4] text-[#555555]"
                      : "bg-[#0D0D0D] text-white"
                  }`}
                >
                  {project.status === "In progress" ? "Needs work" : project.status}
                </span>
              </div>
              <p className="mt-0.5 text-[13px] text-[#555555]">
                {project.shortDescription}
              </p>
            </div>
            <span className="text-[13px] text-[#555555]">
              {project.categoryLabel}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-[#F3F3F3] px-2 py-0.5 text-[11.5px] text-[#333333]"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-3 text-[13px] font-medium md:justify-end">
              <Link
                href={`/blog/${project.slug}`}
                className="text-[#0D0D0D] underline underline-offset-4"
              >
                Guide ↗
              </Link>
              {project.isPrivateRepo ? (
                <span
                  title="Source repository is private for academic integrity"
                  className="text-[#888888]"
                >
                  Private
                </span>
              ) : (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#666666] hover:text-[#0D0D0D]"
                >
                  Code
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
