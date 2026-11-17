import type { Metadata } from "next";
import PortfolioShell from "@/components/Shell/PortfolioShell";
import AchievementsView from "@/components/Achievements/AchievementsView";

export const metadata: Metadata = {
  title: "Achievements — Divyanshu Prakash",
};

export default function AchievementsPage() {
  return (
    <PortfolioShell>
      <AchievementsView />
    </PortfolioShell>
  );
}
