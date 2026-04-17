import { NextRequest, NextResponse } from "next/server";
import { donationRequestSchema } from "@/lib/payments/schema";
import { createDonationCheckout } from "@/lib/payments/providers";
import { donationReceiptHtml, sendEmail } from "@/lib/email/resend";

export async function POST(request: NextRequest) {
  const payload = await request.json();
  const parsed = donationRequestSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid donation details", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const origin = request.nextUrl.origin;
  const result = await createDonationCheckout(parsed.data, origin);

  if (result.status === "demo") {
    await sendEmail({
      to: parsed.data.donor.email,
      subject: "Your RCM giving request",
      html: donationReceiptHtml({
        firstName: parsed.data.donor.firstName,
        amount: parsed.data.amount,
        currency: parsed.data.currency,
        frequency: parsed.data.frequency,
      }),
    });
  }

  return NextResponse.json(result);
}
