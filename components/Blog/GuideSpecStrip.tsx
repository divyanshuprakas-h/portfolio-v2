export default function GuideSpecStrip({
  specs,
}: {
  specs: { label: string; value: string }[];
}) {
  return (
    <div className="grid grid-cols-2 divide-x divide-y divide-[#E4E4E4] overflow-hidden rounded-xl border border-[#E4E4E4] bg-[#FAFAFA] sm:grid-cols-4 sm:divide-y-0">
      {specs.map((spec) => (
        <div key={spec.label} className="px-4 py-3">
          <div className="text-[11px] tracking-[0.06em] text-[#777777] uppercase">
            {spec.label}
          </div>
          <div className="mt-1 text-[14px] font-semibold text-[#0D0D0D]">
            {spec.value}
          </div>
        </div>
      ))}
    </div>
  );
}
