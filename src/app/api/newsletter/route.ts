import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { sendEmail } from "@/lib/email/resend";

const newsletterSchema = z.object({
  email: z.string().email(),
  devotionalSeries: z.string().optional(),
});

export async function POST(request: NextRequest) {
  const parsed = newsletterSchema.safeParse(await request.json());

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid email address" }, { status: 400 });
  }

  await sendEmail({
    to: parsed.data.email,
    subject: "Welcome to RCM updates",
    html: "<p>Thank you for subscribing. We will send ministry updates and devotionals with care.</p>",
  });

  return NextResponse.json({ ok: true });
}
