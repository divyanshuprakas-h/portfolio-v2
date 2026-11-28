import type { ProjectItem } from "@/data/projects";

export default function GuideChecklistCard({ project }: { project: ProjectItem }) {
  const isComplete = project.status !== "In progress";

  return (
    <section
      id="status"
      className="mt-8 rounded-2xl border border-[#E4E4E4] bg-white p-5 sm:p-6"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#EFEFEF] pb-3">
        <h2 className="text-[19px] font-semibold tracking-tight text-[#0D0D0D]">
          Project status &amp; checklist
        </h2>
        <span
          className={`rounded-full px-3 py-1 text-[12px] font-medium ${
            isComplete
              ? "bg-[#0D0D0D] text-white"
              : "border border-[#0D0D0D] bg-[#FAFAFA] text-[#0D0D0D]"
          }`}
        >
          {isComplete ? `● ${project.status}` : "○ Needs work"}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div>
          <div className="mb-2 text-[12px] font-semibold tracking-wider text-[#666666] uppercase">
            Done
          </div>
          <ul className="space-y-2 text-[13.5px] leading-[1.45] text-[#222222]">
            {project.completedItems.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D0D0D]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="mb-2 text-[12px] font-semibold tracking-wider text-[#666666] uppercase">
            Needs to be done
          </div>
          {project.todoItems.length === 0 ? (
            <p className="text-[13.5px] text-[#555555]">
              All planned milestones complete.
            </p>
          ) : (
            <ul className="space-y-2 text-[13.5px] leading-[1.45] text-[#444444]">
              {project.todoItems.map((todo) => (
                <li key={todo} className="flex items-start gap-2">
                  <span className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full border border-[#0D0D0D]" />
                  <span>{todo}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
