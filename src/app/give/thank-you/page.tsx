import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Thank You",
  description: "Thank you for partnering with Revelation Christ Ministries.",
};

export default async function ThankYouPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const firstName = typeof params.firstName === "string" ? params.firstName : "";
  const demo = params.demo === "1";

  return (
    <section className="section-shell grid min-h-[70vh] place-items-center py-16">
      <div className="max-w-2xl rounded-lg border border-rcm-border bg-white p-8 text-center">
        <CheckCircle2 className="mx-auto size-14 text-rcm-gold" aria-hidden />
        <h1 className="mt-6 font-heading text-5xl font-bold text-rcm-navy">
          Thank you{firstName ? `, ${firstName}` : ""}.
        </h1>
        <p className="mt-5 text-lg text-rcm-fog">
          Your gift is already pointed toward free resources, broadcasts, and
          ministry outreach. A confirmation email is sent when provider
          credentials are connected.
        </p>
        {demo ? (
          <p className="mt-4 rounded-md bg-rcm-ivory p-4 text-sm text-rcm-charcoal">
            Demo mode was used because live provider credentials are not present yet.
          </p>
        ) : null}
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild className="h-12 bg-rcm-gold text-rcm-navy hover:bg-rcm-gold-lt">
            <Link href="/devotional">Read today&apos;s devotional</Link>
          </Button>
          <Button asChild variant="outline" className="h-12">
            <Link href="/partner">See impact stories</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
