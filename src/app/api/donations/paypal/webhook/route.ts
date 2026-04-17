import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const payload = await request.json();

  return NextResponse.json({
    received: true,
    mode: process.env.PAYPAL_WEBHOOK_ID ? "configured" : "demo",
    eventType: payload.event_type || "unknown",
  });
}
