import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Donation Policy",
};

export default function DonationPolicyPage() {
  return (
    <section className="section-shell py-16">
      <article className="max-w-4xl rounded-lg border border-rcm-border bg-white p-8">
        <p className="eyebrow">Giving</p>
        <h1 className="mt-3 font-heading text-5xl font-bold text-rcm-navy">Donation Policy</h1>
        <p className="mt-6 text-rcm-charcoal">
          Giving to RCM is presented as voluntary partnership in the Gospel,
          never as payment for access, priority prayer, or guaranteed outcomes.
          Donation receipts are sent by email when payment provider credentials
          are connected.
        </p>
        <p className="mt-4 text-rcm-fog">
          Tax-deductible language must be added only after the ministry provides
          verified registration details for each applicable country.
        </p>
      </article>
    </section>
  );
}
