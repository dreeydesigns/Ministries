import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const payload = await request.json();
  const result = payload?.Body?.stkCallback?.ResultCode;

  return NextResponse.json({
    received: true,
    status: result === 0 ? "success" : "failed",
    checkoutRequestId: payload?.Body?.stkCallback?.CheckoutRequestID,
  });
}
