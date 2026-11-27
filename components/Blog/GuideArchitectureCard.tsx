import React from "react";

interface GuideArchitectureCardProps {
  nodes: string[];
  whatBroke: string;
}

export default function GuideArchitectureCard({
  nodes,
  whatBroke,
}: GuideArchitectureCardProps) {
  return (
    <div className="flex flex-col justify-between rounded-xl border border-[#E4E4E4] bg-[#FAFAFA] p-4 sm:p-5">
      <div>
        <div className="text-[11px] tracking-[0.06em] text-[#777777] uppercase">
          Architecture Pipeline
        </div>
        <div className="my-4 flex flex-wrap items-center gap-2">
          {nodes.map((node, idx) => {
            const isLast = idx === nodes.length - 1;
            return (
              <React.Fragment key={node}>
                <span
                  className={`flex-1 rounded-lg border px-2.5 py-2.5 text-center text-[12.5px] font-semibold ${
                    isLast
                      ? "border-[#0D0D0D] bg-[#0D0D0D] text-white"
                      : "border-[#CFCFCF] bg-white text-[#0D0D0D]"
                  }`}
                >
                  {node}
                </span>
                {!isLast && (
                  <span className="text-[13px] text-[#777777]" aria-hidden="true">
                    →
                  </span>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      <div className="border-t border-[#E6E6E6] pt-3 text-[13px] leading-[1.55] text-[#444444]">
        <strong className="text-[#0D0D0D]">What broke first:</strong> {whatBroke}
      </div>
    </div>
  );
}
