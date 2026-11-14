import Link from "next/link";
import StorySection from "./StorySection";
import EducationSection from "./EducationSection";
import MilestonesSection from "./MilestonesSection";

export default function AboutView() {
  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-[36px] font-semibold tracking-[-0.03em] text-[#0D0D0D] sm:text-[44px]">
            About
          </h1>
          <p className="mt-1.5 text-[15.5px] text-[#555555]">
            AI systems, computer vision &amp; embedded robotics.
          </p>
        </div>

        <Link
          href="/achievements"
          className="rounded-[10px] border border-[#DCDCDC] bg-white px-4 py-2 text-[13.5px] font-medium text-[#0D0D0D] transition-colors hover:border-[#0D0D0D]"
        >
          Ratings, memberships &amp; confs →
        </Link>
      </header>

      <section className="overflow-hidden rounded-2xl border border-[#E4E4E4] bg-white">
        <StorySection />
        <EducationSection />
        <MilestonesSection />
      </section>
    </div>
  );
}
