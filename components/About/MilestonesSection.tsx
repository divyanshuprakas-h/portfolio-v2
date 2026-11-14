"use client";

import { useState } from "react";
import { profile, type MilestoneItem } from "@/data/profile";
import CredentialDialog from "./CredentialDialog";

export default function MilestonesSection() {
  const [selected, setSelected] = useState<MilestoneItem | null>(null);

  return (
    <div className="p-6 sm:p-8">
      <div className="mb-4 text-[12px] tracking-[0.08em] text-[#777777] uppercase">
        Selected Milestones &amp; Credentials
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {profile.milestones.map((item) => (
          <div
            key={item.id}
            className="flex items-start justify-between gap-3 rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] px-4 py-4"
          >
            <div>
              <div className="text-[14.5px] font-semibold text-[#0D0D0D]">
                {item.title}
              </div>
              <div className="mt-1 text-[13px] text-[#555555]">
                {item.subtitle}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSelected(item)}
              className="shrink-0 cursor-pointer rounded-md border border-[#CFCFCF] bg-white px-2.5 py-1 text-[12px] font-medium text-[#0D0D0D] transition-colors hover:border-[#0D0D0D]"
            >
              {item.actionLabel}
            </button>
          </div>
        ))}
      </div>

      <CredentialDialog item={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
