import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { MobileBottomNav } from "@/components/site/mobile-bottom-nav";
import { ServiceWorkerRegister } from "@/components/site/service-worker-register";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://revelationchristministries.org"
  ),
  title: {
    default: "Revelation Christ Ministries",
    template: "%s | Revelation Christ Ministries",
  },
  description:
    "A global Christian media hub for free books, daily devotionals, live broadcasts, worship, events, and partnership.",
  openGraph: {
    title: "Revelation Christ Ministries",
    description:
      "Free Gospel resources, daily devotionals, live ministry, and partnership for global outreach.",
    type: "website",
    locale: "en_US",
    siteName: "Revelation Christ Ministries",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-background text-foreground">
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main-content" className="min-h-screen pb-20 md:pb-0">
          {children}
        </main>
        <SiteFooter />
        <MobileBottomNav />
        <ServiceWorkerRegister />
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
