import type { Metadata } from "next";
import PortfolioShell from "@/components/Shell/PortfolioShell";
import ContactView from "@/components/Contact/ContactView";

export const metadata: Metadata = {
  title: "Contact — Divyanshu Prakash",
};

export default function ContactPage() {
  return (
    <PortfolioShell>
      <ContactView />
    </PortfolioShell>
  );
}
