import type { CompetitiveProfile } from "@/data/achievements";
import RatingSparkline from "@/components/Artwork/RatingSparkline";

export default function RatingCard({ item }: { item: CompetitiveProfile }) {
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noreferrer"
      className="group flex flex-col justify-between gap-4 rounded-2xl border border-[#E4E4E4] bg-white p-5 transition-colors hover:border-[#0D0D0D]"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-[12px] tracking-[0.06em] text-[#777777] uppercase">
            {item.platform}
          </div>
          <div className="mt-1 text-[28px] font-semibold tracking-tight text-[#0D0D0D]">
            {item.rating}
          </div>
        </div>
        <span className="rounded-full border border-[#DCDCDC] bg-[#FAFAFA] px-2.5 py-1 font-mono text-[11.5px] text-[#333333] group-hover:border-[#0D0D0D]">
          {item.handle} ↗
        </span>
      </div>

      <RatingSparkline points={item.curve} />

      <div className="flex items-center justify-between border-t border-[#F0F0F0] pt-3 text-[12.5px] text-[#555555]">
        <span>{item.peakOrRank}</span>
        <span>{item.solvedOrContests}</span>
      </div>
    </a>
  );
}
