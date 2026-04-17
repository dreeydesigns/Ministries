import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/contact-forms";
import { SectionHeading } from "@/components/content/section-heading";

export const metadata: Metadata = {
  title: "Contact and Prayer",
  description: "Contact RCM, submit a prayer request, or send a ministry inquiry.",
};

export default function ContactPage() {
  return (
    <section className="section-shell py-16">
      <SectionHeading
        eyebrow="Contact"
        title="Prayer, ministry inquiries, and pastoral care"
        description="Prayer requests are received with care and are never connected to donation priority."
      />
      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <div>
          <h2 className="mb-4 text-2xl font-bold text-rcm-navy">Send a message</h2>
          <ContactForm />
        </div>
        <div id="prayer">
          <h2 className="mb-4 text-2xl font-bold text-rcm-navy">Prayer request</h2>
          <ContactForm prayer />
        </div>
      </div>
    </section>
  );
}
