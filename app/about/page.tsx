import type { Metadata } from "next";
import PortfolioShell from "@/components/Shell/PortfolioShell";
import AboutView from "@/components/About/AboutView";

export const metadata: Metadata = {
  title: "About — Divyanshu Prakash",
};

export default function AboutPage() {
  return (
    <PortfolioShell>
      <AboutView />
    </PortfolioShell>
  );
}
