import { Resend } from "resend";

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

type EmailInput = {
  to: string;
  subject: string;
  html: string;
};

export async function sendEmail(input: EmailInput) {
  if (!resend) {
    return { id: "demo-email", skipped: true };
  }

  return resend.emails.send({
    from:
      process.env.RECEIPTS_FROM ||
      "Revelation Christ Ministries <receipts@example.com>",
    ...input,
  });
}

export function donationReceiptHtml({
  firstName,
  amount,
  currency,
  frequency,
}: {
  firstName: string;
  amount: number;
  currency: string;
  frequency: string;
}) {
  return `
    <div style="font-family: Inter, Arial, sans-serif; color: #1A1A2E;">
      <h1 style="color: #0B1F4A;">Thank you, ${firstName}</h1>
      <p>Your ${currency} ${amount.toFixed(2)} ${frequency} gift to Revelation Christ Ministries has been received for processing.</p>
      <p>Your partnership helps keep Gospel resources free and available to people around the world.</p>
      <p>This message confirms receipt of your giving request. Official tax language will be provided only where applicable.</p>
    </div>
  `;
}
