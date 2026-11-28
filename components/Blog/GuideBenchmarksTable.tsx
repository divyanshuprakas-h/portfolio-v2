import type { ProjectBenchmark } from "@/data/projects";

export default function GuideBenchmarksTable({
  benchmarks,
}: {
  benchmarks: ProjectBenchmark[];
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-[#E4E4E4] text-[13.5px]">
      <div className="hidden grid-cols-[1.4fr_1fr_1fr_1.4fr] border-b border-[#E4E4E4] bg-[#FAFAFA] px-4 py-2.5 font-medium text-[#666666] sm:grid">
        <span>Stage</span>
        <span>Latency</span>
        <span>Throughput</span>
        <span>Notes</span>
      </div>
      <div className="divide-y divide-[#F0F0F0] bg-white">
        {benchmarks.map((row) => (
          <div
            key={row.stage}
            className="grid grid-cols-1 gap-1 px-4 py-3 sm:grid-cols-[1.4fr_1fr_1fr_1.4fr] sm:gap-3"
          >
            <strong className="font-semibold text-[#0D0D0D]">{row.stage}</strong>
            <span className="text-[#262626]">{row.latency}</span>
            <span className="text-[#262626]">{row.throughput}</span>
            <span className="text-[#555555]">{row.notes}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
