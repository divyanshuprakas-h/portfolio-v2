import Link from "next/link";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import ProjectSchematic from "@/components/Artwork/ProjectSchematic";

export default function SelectedWork() {
  const featured = projects.filter((p) => p.featured).slice(0, 4);

  return (
    <section className="rounded-2xl border border-[#E4E4E4] bg-white p-5 sm:p-7">
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-[#0D0D0D]">
          Selected Work
        </h2>
        <span className="text-[13px] text-[#666666]">4 featured builds</span>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        {featured.map((project) => (
          <Link
            key={project.slug}
            href={`/blog/${project.slug}`}
            className="group grid grid-cols-1 items-center gap-4 rounded-xl border border-[#ECECEC] bg-[#FCFCFC] p-3 transition-colors hover:border-[#0D0D0D] sm:grid-cols-[215px_1fr]"
          >
            <div className="aspect-[16/10] w-full overflow-hidden rounded-lg border border-[#E2E2E2]">
              <ProjectSchematic
                kind={project.art}
                image={project.image}
                alt={project.title}
                className="h-full w-full"
              />
            </div>
            <div>
              <div className="text-[11.5px] text-[#777777]">{project.kicker}</div>
              <h3 className="mt-1 text-[16.5px] font-semibold tracking-tight text-[#0D0D0D]">
                {project.title}
              </h3>
              <p className="mt-1 text-[13px] leading-[1.4] text-[#525252]">
                {project.shortDescription}
              </p>
              <span className="mt-2 inline-block text-[12.5px] font-medium text-[#0D0D0D] underline underline-offset-4 group-hover:opacity-70">
                Guide →
              </span>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#EFEFEF] pt-4 pr-0 text-[13.5px] text-[#555555] lg:pr-24">
        <span>{profile.dailyStackLine}</span>
        <Link
          href="/projects"
          className="font-medium text-[#0D0D0D] hover:underline hover:underline-offset-4"
        >
          View all {projects.length} projects →
        </Link>
      </div>
    </section>
  );
}
