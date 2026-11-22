import Link from "next/link";
import type { ProjectItem } from "@/data/projects";

export default function ProjectStatusList({ items }: { items: ProjectItem[] }) {
  const completed = items.filter((p) => p.status !== "In progress");
  const pending = items.filter((p) => p.status === "In progress");

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      {/* Completed & Live */}
      <section className="rounded-2xl border border-[#E4E4E4] bg-white p-5 sm:p-6">
        <div className="mb-4 flex items-baseline justify-between border-b border-[#EFEFEF] pb-3">
          <h2 className="text-[18px] font-semibold tracking-tight text-[#0D0D0D]">
            Complete &amp; Live
          </h2>
          <span className="font-mono text-[12.5px] text-[#555555]">
            {completed.length} projects
          </span>
        </div>

        <ul className="divide-y divide-[#F0F0F0]">
          {completed.map((project) => (
            <li key={project.slug} className="py-3.5 first:pt-0 last:pb-0">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <Link
                    href={`/blog/${project.slug}`}
                    className="text-[14.5px] font-semibold text-[#0D0D0D] hover:underline hover:underline-offset-4"
                  >
                    {project.title}
                  </Link>
                  <p className="mt-0.5 text-[12.5px] text-[#555555]">
                    {project.completedItems[project.completedItems.length - 1]}
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-[#0D0D0D] px-2.5 py-0.5 text-[11px] font-medium text-white">
                  {project.status}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Needs to be done */}
      <section className="rounded-2xl border border-[#E4E4E4] bg-white p-5 sm:p-6">
        <div className="mb-4 flex items-baseline justify-between border-b border-[#EFEFEF] pb-3">
          <h2 className="text-[18px] font-semibold tracking-tight text-[#0D0D0D]">
            Needs to be done
          </h2>
          <span className="font-mono text-[12.5px] text-[#555555]">
            {pending.length} projects
          </span>
        </div>

        <ul className="divide-y divide-[#F0F0F0]">
          {pending.map((project) => (
            <li key={project.slug} className="py-3.5 first:pt-0 last:pb-0">
              <div className="flex items-start justify-between gap-3">
                <Link
                  href={`/blog/${project.slug}`}
                  className="text-[14.5px] font-semibold text-[#0D0D0D] hover:underline hover:underline-offset-4"
                >
                  {project.title}
                </Link>
                <span className="shrink-0 rounded-full border border-[#0D0D0D] px-2.5 py-0.5 text-[11px] font-medium text-[#0D0D0D]">
                  In progress
                </span>
              </div>
              <ul className="mt-2 space-y-1 text-[12.5px] text-[#525252]">
                {project.todoItems.map((todo) => (
                  <li key={todo} className="flex items-start gap-2">
                    <span className="mt-1 inline-block h-1.5 w-1.5 shrink-0 rounded-full border border-[#0D0D0D]" />
                    <span>{todo}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
