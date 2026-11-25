import Link from "next/link";
import type { ProjectItem } from "@/data/projects";
import ProjectSchematic from "@/components/Artwork/ProjectSchematic";

export default function NoteCard({ project }: { project: ProjectItem }) {
  return (
    <Link
      href={`/blog/${project.slug}`}
      className="group flex flex-col justify-between rounded-[14px] border border-[#E4E4E4] bg-white p-4 transition-colors hover:border-[#0D0D0D]"
    >
      <div>
        <div className="aspect-[16/10] w-full overflow-hidden rounded-[10px] border border-[#E5E5E5]">
          <ProjectSchematic
            kind={project.art}
            image={project.image}
            alt={project.title}
            className="h-full w-full"
          />
        </div>
        <h2 className="mt-3.5 text-[18px] font-semibold tracking-tight text-[#0D0D0D] group-hover:underline group-hover:underline-offset-4">
          {project.title}
        </h2>
        <p className="mt-1.5 text-[13.5px] leading-[1.5] text-[#525252]">
          {project.guideSummary}
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-[#F0F0F0] pt-3 text-[12.5px] text-[#666666]">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-medium ${
            project.status !== "In progress"
              ? "border-[#0D0D0D] bg-[#0D0D0D] text-white"
              : "border-[#DCDCDC] bg-[#FAFAFA] text-[#0D0D0D]"
          }`}
        >
          {project.status === "In progress" ? "○ Needs work" : `● ${project.status}`}
        </span>
        <span>
          {project.readingTime} · {project.dateLabel}
        </span>
      </div>
    </Link>
  );
}
