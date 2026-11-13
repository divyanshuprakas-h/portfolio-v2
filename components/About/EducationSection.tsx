import { profile } from "@/data/profile";

export default function EducationSection() {
  return (
    <div className="grid grid-cols-1 border-b border-[#EAEAEA] md:grid-cols-[1.05fr_1fr]">
      <div className="p-6 sm:p-8">
        <div className="mb-3 text-[12px] tracking-[0.08em] text-[#777777] uppercase">
          Education
        </div>
        <div>
          {profile.education.map((edu, idx) => (
            <div
              key={`${edu.title}-${edu.duration}`}
              className={`flex items-start justify-between gap-4 py-2.5 ${
                idx > 0 ? "border-t border-[#F1F1F1]" : ""
              }`}
            >
              <div>
                <div className="text-[14.5px] font-semibold text-[#0D0D0D]">
                  {edu.title}
                </div>
                <div className="mt-0.5 text-[13px] text-[#555555]">
                  {edu.institution}
                </div>
              </div>
              <div className="shrink-0 text-[12.5px] text-[#777777]">
                {edu.duration}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-[#EAEAEA] p-6 sm:p-8 md:border-t-0 md:border-l">
        <div className="mb-3 text-[12px] tracking-[0.08em] text-[#777777] uppercase">
          Principles I build by
        </div>
        <ul className="flex flex-col gap-3">
          {profile.principles.map((principle) => (
            <li
              key={principle}
              className="flex items-start gap-3 text-[14.5px] leading-[1.45] text-[#333333]"
            >
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D0D0D]" />
              <span>{principle}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
