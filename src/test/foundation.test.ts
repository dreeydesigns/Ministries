import { describe, expect, it } from "vitest";
import { searchContent } from "@/lib/content";
import { donationRequestSchema, providerSupportsCurrency } from "@/lib/payments/schema";
import { buildShareLinks } from "@/lib/share";

describe("donation validation", () => {
  it("accepts a complete monthly Stripe gift", () => {
    const result = donationRequestSchema.safeParse({
      amount: 25,
      currency: "USD",
      frequency: "monthly",
      cause: "free-books",
      provider: "stripe",
      donor: {
        firstName: "Amina",
        lastName: "Otieno",
        email: "amina@example.com",
        country: "Kenya",
        phone: "",
        createAccount: false,
        subscribeDevotional: false,
      },
    });

    expect(result.success).toBe(true);
  });

  it("keeps M-Pesa limited to KES", () => {
    expect(providerSupportsCurrency("mpesa", "KES")).toBe(true);
    expect(providerSupportsCurrency("mpesa", "USD")).toBe(false);
  });
});

describe("search indexing", () => {
  it("finds resources by content text", async () => {
    const results = await searchContent("prayer");
    expect(results.some((result) => result.title.toLowerCase().includes("prayer"))).toBe(true);
  });
});

describe("share links", () => {
  it("creates canonical social sharing URLs", () => {
    const links = buildShareLinks("Daily Hope", "https://example.com/devotional/2026-04-17");
    expect(links.whatsapp).toContain("Daily%20Hope");
    expect(links.facebook).toContain(encodeURIComponent("https://example.com/devotional/2026-04-17"));
    expect(links.email).toContain("mailto:");
  });
});
