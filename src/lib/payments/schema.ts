import { z } from "zod";

export const donationCurrencies = ["USD", "GBP", "KES", "EUR", "CAD"] as const;
export const donationFrequencies = ["once", "monthly"] as const;
export const donationProviders = ["stripe", "paypal", "mpesa"] as const;
export const donationCauses = [
  "media-ministry",
  "free-books",
  "broadcasts",
  "crusades",
  "general",
] as const;

export const donationDetailsSchema = z.object({
  firstName: z.string().trim().min(2, "First name is required"),
  lastName: z.string().trim().min(2, "Last name is required"),
  email: z.string().trim().email("A valid email is required"),
  country: z.string().trim().min(2, "Country is required"),
  phone: z.string().trim().optional(),
  createAccount: z.boolean().default(false),
  subscribeDevotional: z.boolean().default(false),
});

export const donationRequestSchema = z.object({
  amount: z.coerce.number().positive().min(1).max(100000),
  currency: z.enum(donationCurrencies),
  frequency: z.enum(donationFrequencies),
  cause: z.enum(donationCauses),
  provider: z.enum(donationProviders),
  campaignSlug: z.string().optional(),
  donor: donationDetailsSchema,
});

export type DonationRequest = z.infer<typeof donationRequestSchema>;

export function defaultProviderForCurrency(currency: DonationRequest["currency"]) {
  return currency === "KES" ? "mpesa" : "stripe";
}

export function providerSupportsCurrency(
  provider: DonationRequest["provider"],
  currency: DonationRequest["currency"]
) {
  if (provider === "mpesa") return currency === "KES";
  return true;
}
