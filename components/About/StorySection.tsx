import { profile } from "@/data/profile";
import AboutVennArt from "@/components/Artwork/AboutVennArt";

export default function StorySection() {
  return (
    <div className="grid grid-cols-1 items-center border-b border-[#EAEAEA] md:grid-cols-[1.05fr_1fr]">
      <div className="p-6 sm:p-8">
        <div className="mb-3 text-[12px] tracking-[0.08em] text-[#777777] uppercase">
          Overview
        </div>
        {profile.storyParagraphs.map((paragraph, idx) => (
          <p
            key={paragraph}
            className={`text-[15.5px] leading-[1.6] text-[#262626] ${
              idx > 0 ? "mt-2.5" : ""
            }`}
          >
            {paragraph}
          </p>
        ))}

        <div className="mt-5 flex flex-wrap gap-2">
          {profile.exploringNow.map((item) => (
            <span
              key={item}
              className="rounded-full border border-[#DCDCDC] bg-[#FAFAFA] px-3 py-1 text-[12.5px] text-[#222222]"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-center border-t border-[#EAEAEA] bg-[#FCFCFC] p-6 sm:p-8 md:border-t-0 md:border-l">
        <AboutVennArt />
      </div>
    </div>
  );
}
