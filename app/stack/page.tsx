import type { Metadata } from "next";
import PortfolioShell from "@/components/Shell/PortfolioShell";
import StackView from "@/components/Stack/StackView";

export const metadata: Metadata = {
  title: "Stack — Divyanshu Prakash",
};

export default function StackPage() {
  return (
    <PortfolioShell>
      <StackView />
    </PortfolioShell>
  );
}
