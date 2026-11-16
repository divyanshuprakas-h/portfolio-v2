import { conferences, highlights } from "@/data/achievements";

export default function ConferencesList() {
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      <section className="rounded-2xl border border-[#E4E4E4] bg-white p-6">
        <div className="mb-4 flex items-baseline justify-between">
          <h2 className="text-[17px] font-semibold text-[#0D0D0D]">
            Conferences &amp; Hackathons
          </h2>
          <span className="text-[12.5px] text-[#777777]">Events</span>
        </div>

        <div className="divide-y divide-[#F0F0F0]">
          {conferences.map((conf) => (
            <div
              key={`${conf.event}-${conf.year}`}
              className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
            >
              <div>
                <div className="text-[14.5px] font-semibold text-[#0D0D0D]">
                  {conf.event}
                </div>
                <div className="mt-0.5 text-[13px] text-[#555555]">
                  {conf.role} · {conf.location}
                </div>
              </div>
              <span className="font-mono text-[12.5px] text-[#666666]">
                {conf.year}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-[#E4E4E4] bg-white p-6">
        <div className="mb-4 flex items-baseline justify-between">
          <h2 className="text-[17px] font-semibold text-[#0D0D0D]">Highlights</h2>
          <span className="text-[12.5px] text-[#777777]">Milestones</span>
        </div>

        <div className="divide-y divide-[#F0F0F0]">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
            >
              <div>
                <div className="text-[14.5px] font-semibold text-[#0D0D0D]">
                  {item.title}
                </div>
                <div className="mt-0.5 text-[13px] text-[#555555]">
                  {item.context}
                </div>
              </div>
              <span className="font-mono text-[12.5px] text-[#666666]">
                {item.year}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
