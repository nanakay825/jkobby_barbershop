// app/api/cal-webhook/route.ts
import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { appendBookingRow } from "@/lib/sheets";

export async function POST(req: NextRequest) {
  const rawBody = await req.text();
  const signature = req.headers.get("x-cal-signature-256");
  const secret = process.env.CAL_WEBHOOK_SECRET;

  // Verify signature if secret is set
  if (secret) {
    if (!signature) {
      return NextResponse.json({ error: "Missing signature" }, { status: 400 });
    }
    const expected = crypto
        .createHmac("sha256", secret)
        .update(rawBody)
        .digest("hex");

    if (signature !== expected) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
    }
  }

  let body: any;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  // Only handle booking created
  if (body.triggerEvent !== "BOOKING_CREATED") {
    return NextResponse.json({ ok: true, skipped: true });
  }

  const p = body.payload || {};
  const attendee = p.attendees?.[0] || {};

  // Extract phone from responses if present
  const responses = p.responses || {};
  const phone =
    responses.phone?.value ||
    responses.phone_number?.value ||
    responses.attendeePhoneNumber?.value ||
    "";

  const row = [
    new Date().toISOString(),           // Timestamp
    attendee.name || "",                // Name
    attendee.email || "",               // Email
    phone,                              // Phone
    p.title || p.eventTitle || "",      // Service
    p.startTime || "",                  // Start Time
    p.endTime || "",                    // End Time
    p.status || "ACCEPTED",             // Status
    p.uid || "",                        // Booking UID
  ];

  try {
    await appendBookingRow(row);
    return NextResponse.json({ ok: true });
  } catch (err: any) {
    console.error("Sheets append error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}