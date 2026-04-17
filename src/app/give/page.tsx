import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { DonationFlow } from "@/components/donation/donation-flow";

export const metadata: Metadata = {
  title: "Give / Partner",
  description: "Partner with RCM through secure one-time or monthly giving.",
};

export default function GivePage() {
  return (
    <section className="section-shell grid gap-10 py-16 lg:grid-cols-[0.8fr_1.2fr]">
      <div>
        <p className="eyebrow">Give / Partner</p>
        <h1 className="mt-3 font-heading text-5xl font-bold leading-tight text-rcm-navy">
          Your gift helps keep Gospel resources free.
        </h1>
        <p className="mt-5 text-lg text-rcm-fog">
          Join us in taking the Good News to every corner of the globe. Gifts of
          any size empower free books, teachings, broadcasts, devotionals, and
          outreach for people who need encouragement.
        </p>
        <div className="mt-8 rounded-lg border border-rcm-border bg-white p-5">
          <ShieldCheck className="size-7 text-rcm-gold" aria-hidden />
          <h2 className="mt-3 text-xl font-bold text-rcm-navy">Security and trust</h2>
          <p className="mt-2 text-sm text-rcm-fog">
            Payments are processed by provider-hosted secure systems. RCM does
            not store raw card numbers. Receipts are sent by email when provider
            credentials are connected.
          </p>
        </div>
      </div>
      <DonationFlow />
    </section>
  );
}
