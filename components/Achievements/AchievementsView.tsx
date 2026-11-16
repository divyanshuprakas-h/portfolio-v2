import { competitiveProfiles } from "@/data/achievements";
import AchievementsDoodle from "@/components/Artwork/AchievementsDoodle";
import RatingCard from "./RatingCard";
import MembershipList from "./MembershipList";
import ConferencesList from "./ConferencesList";

export default function AchievementsView() {
  return (
    <div className="flex flex-col gap-6">
      <header className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-[36px] font-semibold tracking-[-0.03em] text-[#0D0D0D] sm:text-[44px]">
            Achievements
          </h1>
          <p className="mt-1.5 text-[15.5px] text-[#555555]">
            Competitive ratings, memberships, conferences &amp; milestones.
          </p>
        </div>

        <AchievementsDoodle />
      </header>

      <section aria-label="Competitive programming ratings" className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {competitiveProfiles.map((item) => (
          <RatingCard key={item.platform} item={item} />
        ))}
      </section>

      <MembershipList />
      <ConferencesList />
    </div>
  );
}
