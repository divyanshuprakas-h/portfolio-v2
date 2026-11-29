import type { Metadata } from "next";
import PortfolioShell from "@/components/Shell/PortfolioShell";
import NotesHubView from "@/components/Blog/NotesHubView";

export const metadata: Metadata = {
  title: "Build Notes — Divyanshu Prakash",
};

export default function BlogPage() {
  return (
    <PortfolioShell>
      <NotesHubView />
    </PortfolioShell>
  );
}
