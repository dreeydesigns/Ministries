import Stripe from "stripe";
import type { DonationRequest } from "@/lib/payments/schema";
import { providerSupportsCurrency } from "@/lib/payments/schema";

type DonationCheckoutResult = {
  provider: DonationRequest["provider"];
  status: "demo" | "created" | "pending";
  redirectUrl?: string;
  reference: string;
  message: string;
};

const stripeApiVersion = "2026-03-25.dahlia";

export async function createDonationCheckout(
  donation: DonationRequest,
  origin: string
): Promise<DonationCheckoutResult> {
  if (!providerSupportsCurrency(donation.provider, donation.currency)) {
    throw new Error(`${donation.provider} does not support ${donation.currency}`);
  }

  if (donation.provider === "stripe") {
    return createStripeCheckout(donation, origin);
  }

  if (donation.provider === "paypal") {
    return createPayPalOrder(donation, origin);
  }

  return createMpesaPush(donation, origin);
}

async function createStripeCheckout(
  donation: DonationRequest,
  origin: string
): Promise<DonationCheckoutResult> {
  if (!process.env.STRIPE_SECRET_KEY) {
    return demoResult("stripe", donation, origin);
  }

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
    apiVersion: stripeApiVersion,
  });

  const amount = Math.round(donation.amount * 100);
  const session = await stripe.checkout.sessions.create({
    mode: donation.frequency === "monthly" ? "subscription" : "payment",
    customer_email: donation.donor.email,
    success_url: `${origin}/give/thank-you?provider=stripe&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/give?cancelled=stripe`,
    metadata: {
      cause: donation.cause,
      campaignSlug: donation.campaignSlug || "",
      frequency: donation.frequency,
      firstName: donation.donor.firstName,
      lastName: donation.donor.lastName,
      country: donation.donor.country,
    },
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: donation.currency.toLowerCase(),
          product_data: {
            name: "Revelation Christ Ministries Partnership Gift",
            description: `Support for ${donation.cause.replaceAll("-", " ")}`,
          },
          unit_amount: amount,
          ...(donation.frequency === "monthly"
            ? { recurring: { interval: "month" as const } }
            : {}),
        },
      },
    ],
  });

  return {
    provider: "stripe",
    status: "created",
    redirectUrl: session.url || undefined,
    reference: session.id,
    message: "Stripe Checkout session created.",
  };
}

async function createPayPalOrder(
  donation: DonationRequest,
  origin: string
): Promise<DonationCheckoutResult> {
  if (!process.env.PAYPAL_CLIENT_ID || !process.env.PAYPAL_CLIENT_SECRET) {
    return demoResult("paypal", donation, origin);
  }

  const baseUrl =
    process.env.PAYPAL_ENVIRONMENT === "live"
      ? "https://api-m.paypal.com"
      : "https://api-m.sandbox.paypal.com";
  const auth = Buffer.from(
    `${process.env.PAYPAL_CLIENT_ID}:${process.env.PAYPAL_CLIENT_SECRET}`
  ).toString("base64");

  const tokenResponse = await fetch(`${baseUrl}/v1/oauth2/token`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${auth}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
  });

  if (!tokenResponse.ok) {
    throw new Error("Unable to authenticate PayPal request");
  }

  const token = (await tokenResponse.json()) as { access_token: string };
  const orderResponse = await fetch(`${baseUrl}/v2/checkout/orders`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token.access_token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      intent: "CAPTURE",
      purchase_units: [
        {
          reference_id: donation.campaignSlug || donation.cause,
          amount: {
            currency_code: donation.currency,
            value: donation.amount.toFixed(2),
          },
          description: `RCM ${donation.frequency} partnership gift`,
        },
      ],
      payment_source: {
        paypal: {
          experience_context: {
            brand_name: "Revelation Christ Ministries",
            landing_page: "LOGIN",
            user_action: "PAY_NOW",
            return_url: `${origin}/give/thank-you?provider=paypal`,
            cancel_url: `${origin}/give?cancelled=paypal`,
          },
        },
      },
    }),
  });

  if (!orderResponse.ok) {
    throw new Error("Unable to create PayPal order");
  }

  const order = (await orderResponse.json()) as {
    id: string;
    links?: { href: string; rel: string }[];
  };

  return {
    provider: "paypal",
    status: "created",
    redirectUrl: order.links?.find((link) => link.rel === "payer-action")?.href,
    reference: order.id,
    message: "PayPal order created.",
  };
}

async function createMpesaPush(
  donation: DonationRequest,
  origin: string
): Promise<DonationCheckoutResult> {
  if (
    !process.env.MPESA_CONSUMER_KEY ||
    !process.env.MPESA_CONSUMER_SECRET ||
    !process.env.MPESA_PASSKEY ||
    !process.env.MPESA_SHORTCODE
  ) {
    return demoResult("mpesa", donation, origin);
  }

  const phone = normalizeKenyaPhone(donation.donor.phone || "");
  if (!phone) {
    throw new Error("A Kenya phone number is required for M-Pesa gifts");
  }

  const auth = Buffer.from(
    `${process.env.MPESA_CONSUMER_KEY}:${process.env.MPESA_CONSUMER_SECRET}`
  ).toString("base64");
  const tokenResponse = await fetch(
    "https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials",
    { headers: { Authorization: `Basic ${auth}` } }
  );

  if (!tokenResponse.ok) {
    throw new Error("Unable to authenticate M-Pesa request");
  }

  const token = (await tokenResponse.json()) as { access_token: string };
  const timestamp = new Date()
    .toISOString()
    .replace(/[-:TZ.]/g, "")
    .slice(0, 14);
  const password = Buffer.from(
    `${process.env.MPESA_SHORTCODE}${process.env.MPESA_PASSKEY}${timestamp}`
  ).toString("base64");

  const callbackUrl =
    process.env.MPESA_CALLBACK_URL || `${origin}/api/donations/mpesa/callback`;
  const response = await fetch(
    "https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token.access_token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        BusinessShortCode: process.env.MPESA_SHORTCODE,
        Password: password,
        Timestamp: timestamp,
        TransactionType: "CustomerPayBillOnline",
        Amount: Math.round(donation.amount),
        PartyA: phone,
        PartyB: process.env.MPESA_SHORTCODE,
        PhoneNumber: phone,
        CallBackURL: callbackUrl,
        AccountReference: "RCM Gift",
        TransactionDesc: `RCM ${donation.cause}`,
      }),
    }
  );

  if (!response.ok) {
    throw new Error("Unable to start M-Pesa STK Push");
  }

  const payload = (await response.json()) as {
    CheckoutRequestID?: string;
    MerchantRequestID?: string;
  };

  return {
    provider: "mpesa",
    status: "pending",
    reference: payload.CheckoutRequestID || payload.MerchantRequestID || "mpesa-pending",
    message: "M-Pesa STK Push sent. Complete the prompt on your phone.",
  };
}

function demoResult(
  provider: DonationRequest["provider"],
  donation: DonationRequest,
  origin: string
): DonationCheckoutResult {
  const reference = `demo_${provider}_${Date.now()}`;
  return {
    provider,
    status: "demo",
    redirectUrl: `${origin}/give/thank-you?provider=${provider}&demo=1&amount=${donation.amount}&currency=${donation.currency}&firstName=${encodeURIComponent(donation.donor.firstName)}`,
    reference,
    message:
      "Provider credentials are not configured yet, so this request completed in demo mode.",
  };
}

function normalizeKenyaPhone(value: string) {
  const digits = value.replace(/\D/g, "");
  if (digits.startsWith("254") && digits.length === 12) return digits;
  if (digits.startsWith("0") && digits.length === 10) return `254${digits.slice(1)}`;
  if (digits.length === 9) return `254${digits}`;
  return "";
}
