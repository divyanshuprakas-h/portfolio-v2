"use client";

import { useState } from "react";
import { profile, type SocialLinkItem } from "@/data/profile";
import {
  CheckIcon,
  CodeIcon,
  FileIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  PlayIcon,
} from "@/components/Icons/MonochromeIcons";

function SocialPlatformIcon({ id }: { id: SocialLinkItem["id"] }) {
  switch (id) {
    case "email":
      return <MailIcon size={18} />;
    case "github":
      return <GitHubIcon size={18} />;
    case "linkedin":
      return <LinkedInIcon size={18} />;
    case "medium":
      return <FileIcon size={18} />;
    case "leetcode":
      return <CodeIcon size={18} />;
    case "youtube":
      return <PlayIcon size={18} />;
  }
}

export default function SocialLinksGrid() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopy = async (e: React.MouseEvent, value: string) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(value);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {profile.socialLinks.map((link) => (
        <a
          key={link.id}
          href={link.href}
          target={link.id === "email" ? undefined : "_blank"}
          rel={link.id === "email" ? undefined : "noreferrer"}
          className="group flex items-center justify-between gap-3 rounded-xl border border-[#E4E4E4] bg-white px-5 py-4 transition-colors hover:border-[#0D0D0D]"
        >
          <div className="flex min-w-0 items-center gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[#F4F4F4] text-[#111111]">
              <SocialPlatformIcon id={link.id} />
            </div>
            <div className="min-w-0">
              <div className="text-[15px] font-semibold text-[#0D0D0D]">
                {link.label}
              </div>
              <div className="truncate text-[13px] text-[#666666]">
                {link.handle}
              </div>
            </div>
          </div>

          {link.copyValue ? (
            <button
              type="button"
              onClick={(e) => handleCopy(e, link.copyValue!)}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-md border border-[#DCDCDC] bg-[#FAFAFA] px-2.5 py-1 text-[11.5px] text-[#111111] transition-colors hover:border-[#0D0D0D]"
            >
              {copiedEmail ? (
                <>
                  <CheckIcon size={12} />
                  <span>Copied</span>
                </>
              ) : (
                <span>Copy</span>
              )}
            </button>
          ) : (
            <span className="text-[#555555] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0D0D0D]">
              ↗
            </span>
          )}
        </a>
      ))}
    </div>
  );
}
