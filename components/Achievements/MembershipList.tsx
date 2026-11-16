import { memberships } from "@/data/achievements";

export default function MembershipList() {
  return (
    <section className="rounded-2xl border border-[#E4E4E4] bg-white p-6">
      <div className="mb-4 flex items-baseline justify-between">
        <h2 className="text-[17px] font-semibold text-[#0D0D0D]">Memberships</h2>
        <span className="text-[12.5px] text-[#777777]">Communities &amp; clubs</span>
      </div>

      <div className="divide-y divide-[#F0F0F0]">
        {memberships.map((item) => (
          <div
            key={item.organization}
            className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
          >
            <div>
              <div className="text-[14.5px] font-semibold text-[#0D0D0D]">
                {item.organization}
              </div>
              <div className="mt-0.5 text-[13px] text-[#555555]">
                {item.role} · {item.since}
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DCDCDC] bg-[#FAFAFA] px-2.5 py-0.5 text-[11.5px] font-medium text-[#0D0D0D]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0D0D0D]" />
              {item.status}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
