import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { sendEmail } from "@/lib/email/resend";

const prayerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email().optional().or(z.literal("")),
  request: z.string().min(10),
  consent: z.boolean().refine(Boolean),
});

export async function POST(request: NextRequest) {
  const parsed = prayerSchema.safeParse(await request.json());

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid prayer request" }, { status: 400 });
  }

  await sendEmail({
    to: process.env.MINISTRY_CONTACT_EMAIL || "prayer@example.com",
    subject: "New RCM prayer request",
    html: `<p><strong>${parsed.data.name}</strong> submitted a prayer request.</p><p>${parsed.data.request}</p>`,
  });

  return NextResponse.json({ ok: true });
}
