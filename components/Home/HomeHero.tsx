import Link from "next/link";
import { profile } from "@/data/profile";
import HeroMakerScene from "@/components/Artwork/HeroMakerScene";
import {
  KubernetesMark,
  OpenSuseMark,
} from "@/components/Artwork/CommunityBadges";

export default function HomeHero() {
  return (
    <section className="flex flex-col justify-between gap-6 rounded-2xl border border-[#E4E4E4] bg-white p-6 sm:flex-row sm:items-center sm:p-8">
      <div className="flex flex-col gap-4">
        <div>
          <h1 className="text-[34px] leading-[1.08] font-semibold tracking-[-0.035em] text-[#0D0D0D] sm:text-[42px]">
            {profile.heroGreeting}
          </h1>
          <p className="mt-2.5 text-[15.5px] text-[#4A4A4A] sm:text-[16px]">
            {profile.heroLead}
          </p>
        </div>

        {/* Crisp monochrome membership badges */}
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/achievements"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#DCDCDC] bg-[#FAFAFA] px-3 py-1 text-[12.5px] font-medium text-[#0D0D0D] transition-colors hover:border-[#0D0D0D]"
          >
            <KubernetesMark size={14} />
            <span>Kubernetes</span>
          </Link>
          <Link
            href="/achievements"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#DCDCDC] bg-[#FAFAFA] px-3 py-1 text-[12.5px] font-medium text-[#0D0D0D] transition-colors hover:border-[#0D0D0D]"
          >
            <OpenSuseMark size={14} />
            <span>openSUSE</span>
          </Link>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <Link
            href="/blog"
            className="inline-flex items-center rounded-[10px] border border-[#D4D4D4] bg-white px-4 py-2 text-[14px] font-medium text-[#0D0D0D] transition-colors hover:border-[#0D0D0D]"
          >
            Build notes
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center rounded-[10px] bg-[#0D0D0D] px-4 py-2 text-[14px] font-medium text-white transition-opacity hover:opacity-85"
          >
            Write to me →
          </Link>
        </div>
      </div>

      <HeroMakerScene />
    </section>
  );
}
