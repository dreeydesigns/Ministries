import type { Metadata } from "next";
import { AccountPanel } from "@/components/site/account-panel";
import { SectionHeading } from "@/components/content/section-heading";

export const metadata: Metadata = {
  title: "Account",
  description: "Optional RCM account access for saved resources and giving history.",
};

export default function AccountPage() {
  return (
    <section className="section-shell py-16">
      <SectionHeading
        eyebrow="Account"
        title="Optional profile for saved resources and giving history"
        description="Resources and giving remain available without account creation. Accounts add convenience for returning visitors."
      />
      <div className="mt-10 max-w-xl">
        <AccountPanel />
      </div>
    </section>
  );
}
