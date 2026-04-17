import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  return (
    <section className="section-shell py-16">
      <article className="max-w-4xl rounded-lg border border-rcm-border bg-white p-8">
        <p className="eyebrow">Trust</p>
        <h1 className="mt-3 font-heading text-5xl font-bold text-rcm-navy">Privacy Policy</h1>
        <p className="mt-6 text-rcm-charcoal">
          RCM collects only the data needed to respond to contact requests,
          process giving through secure providers, send requested devotionals,
          and support optional accounts. Prayer requests and donor information
          must be handled with explicit consent, secure storage, and deletion
          pathways when requested.
        </p>
        <p className="mt-4 text-rcm-fog">
          Final legal language should be reviewed against GDPR, Kenya Data
          Protection Act 2019, and any country-specific donor requirements before launch.
        </p>
      </article>
    </section>
  );
}
