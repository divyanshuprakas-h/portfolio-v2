import type { ProjectSection } from "@/data/projects";

interface GuideTocProps {
  sections: ProjectSection[];
}

export default function GuideToc({ sections }: GuideTocProps) {
  return (
    <aside aria-label="Table of contents" className="hidden lg:block">
      <div className="sticky top-10 pt-10">
        <div className="mb-3.5 text-[11.5px] tracking-[0.08em] text-[#777777] uppercase">
          On this page
        </div>
        <nav className="flex flex-col gap-2.5 border-l border-[#E5E5E5] pl-3.5 text-[13.5px] text-[#666666]">
          <a href="#overview" className="font-semibold text-[#0D0D0D]">
            Overview
          </a>
          <a href="#architecture" className="hover:text-[#0D0D0D]">
            Pipeline &amp; what broke
          </a>
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="hover:text-[#0D0D0D]"
            >
              {section.heading}
            </a>
          ))}
          <a href="#benchmarks" className="hover:text-[#0D0D0D]">
            Measured benchmarks
          </a>
          <a href="#status" className="hover:text-[#0D0D0D]">
            Done vs needs work
          </a>
        </nav>
      </div>
    </aside>
  );
}
