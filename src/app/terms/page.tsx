import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use",
};

export default function TermsPage() {
  return (
    <section className="section-shell py-16">
      <article className="max-w-4xl rounded-lg border border-rcm-border bg-white p-8">
        <p className="eyebrow">Trust</p>
        <h1 className="mt-3 font-heading text-5xl font-bold text-rcm-navy">Terms of Use</h1>
        <p className="mt-6 text-rcm-charcoal">
          Free resources may be read, shared, and downloaded for personal,
          pastoral, and ministry encouragement where the ministry owns or has
          permission to distribute the material. Content may not be resold,
          misrepresented, or altered in ways that change its message.
        </p>
        <p className="mt-4 text-rcm-fog">
          Final terms should be reviewed by counsel before public launch.
        </p>
      </article>
    </section>
  );
}
