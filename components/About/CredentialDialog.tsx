"use client";

import Link from "next/link";
import type { MilestoneItem } from "@/data/profile";
import { CloseIcon } from "@/components/Icons/MonochromeIcons";

interface CredentialDialogProps {
  item: MilestoneItem | null;
  onClose: () => void;
}

export default function CredentialDialog({ item, onClose }: CredentialDialogProps) {
  if (!item) return null;

  const isExternal = item.href?.startsWith("http");

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 px-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-label={item.title}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[520px] rounded-2xl border border-[#0D0D0D] bg-white p-6 shadow-[0_24px_60px_rgba(0,0,0,0.18)]"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-[12px] text-[#666666]">
              {item.issuer} · {item.date}
            </div>
            <h3 className="mt-1 text-[20px] font-semibold text-[#0D0D0D]">
              {item.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close milestone details"
            className="cursor-pointer rounded-lg border border-[#E0E0E0] p-1.5 text-[#333333] hover:border-[#0D0D0D]"
          >
            <CloseIcon size={15} />
          </button>
        </div>

        <p className="mt-4 text-[14.5px] leading-[1.65] text-[#333333]">
          {item.summary}
        </p>

        <div className="mt-6 flex justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-lg border border-[#DCDCDC] px-4 py-2 text-[13.5px] font-medium text-[#333333] hover:border-[#0D0D0D]"
          >
            Close
          </button>
          {item.href &&
            (isExternal ? (
              <a
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg bg-[#0D0D0D] px-4 py-2 text-[13.5px] font-medium text-white hover:opacity-85"
              >
                Open link ↗
              </a>
            ) : (
              <Link
                href={item.href}
                className="rounded-lg bg-[#0D0D0D] px-4 py-2 text-[13.5px] font-medium text-white hover:opacity-85"
              >
                Read build guide →
              </Link>
            ))}
        </div>
      </div>
    </div>
  );
}
