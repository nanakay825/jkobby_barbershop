// app/api/cal-webhook/route.ts
import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { appendBookingRow } from "@/lib/sheets";
import { google } from "googleapis";

// Formats an ISO date string into readable Ghana time.
// Example: "2026-12-17T08:00:00.000Z" -> "17 Dec 2026, 08:00 am"
function formatDate(iso?: string) {
  if (!iso) return "";
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleString("en-GB", {
    timeZone: "Africa/Accra", // Ghana is UTC+0 (GMT)
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

function getAuth() {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const key = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");
  if (!email || !key) throw new Error("Missing Google credentials");
  return new google.auth.JWT({
    email,
    key,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });
}

async function findRowByUid(uid: string): Promise<number> {
  const sheetId = process.env.GOOGLE_SHEET_ID;
  if (!sheetId) throw new Error("Missing GOOGLE_SHEET_ID");

  const auth = getAuth();
  const sheets = google.sheets({ version: "v4", auth });

  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: sheetId,
    range: "Sheet1!I:I",
  });

  const uids = res.data.values || [];
  const rowIndex = uids.findIndex((row) => row[0] === uid);
  if (rowIndex === -1) return -1;
  return rowIndex + 1; // 1-based sheet row
}

async function updateCells(row: number, values: (string | number)[][], range: string) {
  const sheetId = process.env.GOOGLE_SHEET_ID;
  if (!sheetId) throw new Error("Missing GOOGLE_SHEET_ID");
  const auth = getAuth();
  const sheets = google.sheets({ version: "v4", auth });

  await sheets.spreadsheets.values.update({
    spreadsheetId: sheetId,
    range,
    valueInputOption: "USER_ENTERED",
    requestBody: { values },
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

  const p = body.payload || {};
  const uid = p.uid || "";
  const rescheduleUid = p.rescheduleUid || p.rescheduleUidOld || "";
  const trigger = body.triggerEvent;

  // ── BOOKING CANCELLED ──  handles cancellations from cal.com webhook
  if (trigger === "BOOKING_CANCELLED") {
    if (!uid) return NextResponse.json({ ok: true, skipped: true });
    try {
      const row = await findRowByUid(uid);
      if (row === -1) {
        console.log("Cancel: UID not found", uid);
        return NextResponse.json({ ok: true, notFound: true });
      }
      await updateCells(row, [["CANCELLED"]], `Sheet1!H${row}`);
      return NextResponse.json({ ok: true, updated: "CANCELLED" });
    } catch (err: any) {
      console.error("Cancel update error:", err);
      return NextResponse.json({ error: err.message }, { status: 500 });
    }
  }

  // ── BOOKING RESCHEDULED ──  handles reschedules from cal.com webhook
  if (trigger === "BOOKING_RESCHEDULED") {
    if (!uid) return NextResponse.json({ ok: true, skipped: true });
    try {
      // Mark the OLD row as RESCHEDULED if Cal.com gave us the old UID
      if (rescheduleUid && rescheduleUid !== uid) {
        const oldRow = await findRowByUid(rescheduleUid);
        if (oldRow !== -1) {
          await updateCells(oldRow, [["RESCHEDULED"]], `Sheet1!H${oldRow}`);
        }
      }

      const row = await findRowByUid(uid);
      if (row === -1) {
        // If rescheduled UID not found, treat it as a new booking row (ACCEPTED)
        const attendee = p.attendees?.[0] || {};
        const responses = p.responses || {};
        // Extract phone from responses if present
        const phone =
          responses.phone?.value ||
          responses.phone_number?.value ||
          responses.attendeePhoneNumber?.value ||
          "";

        const newRow = [
          formatDate(new Date().toISOString()), // Timestamp (readable local time)
          attendee.name || "",                  // Name
          attendee.email || "",                 // Email
          phone,                                // Phone
          p.title || p.eventTitle || "",        // Service
          formatDate(p.startTime || ""),        // Start Time (readable local time)
          formatDate(p.endTime || ""),          // End Time (readable local time)
          "ACCEPTED",                           // Status (new active booking)
          uid,                                  // Booking UID
        ];
        await appendBookingRow(newRow);
        return NextResponse.json({ ok: true, appended: true });
      }

      // Same UID reused → update the time in-place and mark ACCEPTED
      await updateCells(
        row,
        [[formatDate(p.startTime || ""), formatDate(p.endTime || ""), "ACCEPTED"]],
        `Sheet1!F${row}:H${row}`
      );
      return NextResponse.json({ ok: true, updated: "ACCEPTED" });
    } catch (err: any) {
      console.error("Reschedule update error:", err);
      return NextResponse.json({ error: err.message }, { status: 500 });
    }
  }

  // ── BOOKING CREATED ──  handles new bookings from cal.com webhook
  // Only handle booking created
  if (trigger !== "BOOKING_CREATED") {
    return NextResponse.json({ ok: true, skipped: true });
  }

  // A reschedule can also arrive as BOOKING_CREATED with rescheduleUid set
  if (rescheduleUid && rescheduleUid !== uid) {
    try {
      const oldRow = await findRowByUid(rescheduleUid);
      if (oldRow !== -1) {
        await updateCells(oldRow, [["RESCHEDULED"]], `Sheet1!H${oldRow}`);
      }
    } catch (err) {
      console.error("Failed marking old reschedule row:", err);
    }
  }

  const attendee = p.attendees?.[0] || {};
  const responses = p.responses || {};

  // Extract phone from responses if present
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
    uid,                                  // Booking UID
  ];

  try {
    await appendBookingRow(row);
    return NextResponse.json({ ok: true });
  } catch (err: any) {
    console.error("Sheets append error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}