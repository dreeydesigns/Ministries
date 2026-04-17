import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { sendEmail } from "@/lib/email/resend";

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  topic: z.string().min(2),
  message: z.string().min(10),
});

export async function POST(request: NextRequest) {
  const parsed = contactSchema.safeParse(await request.json());

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid contact request" }, { status: 400 });
  }

  await sendEmail({
    to: process.env.MINISTRY_CONTACT_EMAIL || parsed.data.email,
    subject: `RCM contact: ${parsed.data.topic}`,
    html: `<p><strong>${parsed.data.name}</strong> (${parsed.data.email}) wrote:</p><p>${parsed.data.message}</p>`,
  });

  return NextResponse.json({ ok: true });
}
