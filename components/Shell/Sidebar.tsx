"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { profile } from "@/data/profile";
import {
  FileIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from "@/components/Icons/MonochromeIcons";
import SidebarAvatar from "@/components/Artwork/SidebarAvatar";
import { isRouteActive, navRoutes } from "./navItems";

interface SidebarProps {
  onOpenCommandPalette: () => void;
}

export default function Sidebar({ onOpenCommandPalette }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="sticky top-7 hidden h-[calc(100vh-56px)] w-[276px] shrink-0 flex-col justify-between rounded-2xl border border-[#E4E4E4] bg-white px-6 py-7 lg:flex">
      <div>
        <Link href="/" className="mb-8 flex items-center gap-3.5">
          <SidebarAvatar size={44} />
          <div>
            <div className="text-[15.5px] font-semibold tracking-tight text-[#0D0D0D]">
              {profile.name}
            </div>
            <div className="mt-0.5 inline-flex items-center gap-1.5 text-[12px] text-[#555555]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0D0D0D] animate-pulse" />
              <span>{profile.role}</span>
            </div>
          </div>
        </Link>

        <nav aria-label="Primary navigation" className="flex flex-col gap-1">
          {navRoutes.map((item) => {
            const active = isRouteActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center justify-between rounded-[10px] px-3.5 py-2.5 text-[15px] transition-colors ${
                  active
                    ? "bg-[#F2F2F2] font-semibold text-[#0D0D0D]"
                    : "font-normal text-[#555555] hover:bg-[#F7F7F7] hover:text-[#0D0D0D]"
                }`}
              >
                <span>
                  {item.label}
                  {item.suffix ? ` ${item.suffix}` : ""}
                </span>
                {active && <span className="h-1.5 w-1.5 rounded-full bg-[#0D0D0D]" />}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={onOpenCommandPalette}
          className="mt-6 flex w-full cursor-pointer items-center justify-between rounded-[10px] border border-[#E5E5E5] bg-[#FAFAFA] px-3.5 py-2.5 text-[13.5px] text-[#666666] transition-colors hover:border-[#0D0D0D] hover:text-[#0D0D0D]"
        >
          <span>Quick jump...</span>
          <kbd className="rounded-md border border-[#DCDCDC] bg-white px-1.5 py-0.5 font-mono text-[11px] text-[#111111]">
            ⌘K
          </kbd>
        </button>
      </div>

      <div className="flex flex-col gap-3.5 border-t border-[#EFEFEF] pt-4">
        <div className="flex items-center justify-between text-[12.5px] text-[#666666]">
          <span className="inline-flex items-center gap-2 font-medium text-[#111111]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0D0D0D]" />
            {profile.availability}
          </span>
          <span>{profile.location}</span>
        </div>

        <div className="flex items-center gap-4 text-[#111111]">
          <a
            href={profile.socialLinks[1].href}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="transition-opacity hover:opacity-60"
          >
            <GitHubIcon size={17} />
          </a>
          <a
            href={profile.socialLinks[2].href}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="transition-opacity hover:opacity-60"
          >
            <LinkedInIcon size={17} />
          </a>
          <a
            href={profile.socialLinks[0].href}
            aria-label="Email"
            className="transition-opacity hover:opacity-60"
          >
            <MailIcon size={17} />
          </a>
          <Link
            href="/blog"
            aria-label="Build Notes"
            className="transition-opacity hover:opacity-60"
          >
            <FileIcon size={17} />
          </Link>
        </div>
      </div>
    </aside>
  );
}
