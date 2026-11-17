import type { StackTool } from "@/data/stack";
import { StackToolIcon } from "@/components/Icons/StackToolIcon";

export default function StackToolCard({ tool }: { tool: StackTool }) {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-[#EFEFEF] bg-[#FCFCFC] px-3.5 py-3">
      <div className="flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-xl border border-[#E5E5E5] bg-[#F3F3F3] text-[#111111]">
        <StackToolIcon kind={tool.icon} />
      </div>

      <div>
        <div className="flex items-center gap-2 text-[15.5px] font-semibold text-[#0D0D0D]">
          <span>{tool.name}</span>
          <span className="rounded-full border border-[#DCDCDC] bg-white px-2 py-0.5 text-[11px] font-medium text-[#555555]">
            {tool.role}
          </span>
        </div>
        <p className="mt-1 text-[13.5px] leading-[1.45] text-[#525252]">
          {tool.note}
        </p>
      </div>
    </div>
  );
}
