import { alsoFamiliarWith } from "@/data/stack";

export default function StackFamiliarBar() {
  return (
    <section className="border-t border-[#EAEAEA] bg-[#FAFAFA] px-6 py-5 sm:px-8">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-[16px] font-semibold text-[#0D0D0D]">
          Also familiar with
        </h2>
        <span className="text-[13px] text-[#777777]">
          Used on projects &amp; coursework
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {alsoFamiliarWith.map((item) => (
          <span
            key={item}
            className="rounded-full border border-[#DCDCDC] bg-white px-3.5 py-1 text-[13px] text-[#333333]"
          >
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}
