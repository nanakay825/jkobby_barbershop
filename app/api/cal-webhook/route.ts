// app/api/cal-webhook/route.ts
import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { appendBookingRow } from "@/lib/sheets";

// Formats an ISO date string into readable Ghana time.
// Example: "2026-12-17T08:00:00.000Z" -> "17 Dec 2026, 08:00:00 am"
function formatDate(iso: string) {
  if (!iso) return "";
  const d = new Date(iso);
  return d.toLocaleString("en-GB", {
    timeZone: "Africa/Accra", // Ghana is UTC+0 (GMT)
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });
}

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
    formatDate(new Date().toISOString()), // Timestamp (readable local time)
    attendee.name || "",                  // Name
    attendee.email || "",                 // Email
    phone,                                // Phone
    p.title || p.eventTitle || "",        // Service
    formatDate(p.startTime || ""),        // Start Time (readable local time)
    formatDate(p.endTime || ""),          // End Time (readable local time)
    p.status || "ACCEPTED",               // Status
    p.uid || "",                          // Booking UID
  ];

  try {
    await appendBookingRow(row);
    return NextResponse.json({ ok: true });
  } catch (err: any) {
    console.error("Sheets append error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}