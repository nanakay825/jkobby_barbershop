// components/BookingClient.tsx
"use client";

import { useState, useEffect } from "react";
import Cal, { getCalApi } from "@calcom/embed-react";
import { bookingEvents } from "@/content/booking";
import { site } from "@/content/site";

type BookingResult = {
  title?: string;
  startTime?: string;
  notes?: string;
  attendee?: { name?: string; email?: string };
};

// Format ISO date into readable Ghana time (Africa/Accra)
function formatDate(iso?: string) {
  if (!iso) return "";
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso; // fallback if invalid
  return d.toLocaleString("en-GB", {
    timeZone: "Africa/Accra",
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

export default function BookingClient() {
  const [selectedEvent, setSelectedEvent] = useState(bookingEvents[0]);
  const [bookingResult, setBookingResult] = useState<BookingResult | null>(null);

  // Initialize Cal API and listen for booking success
  useEffect(() => {
    (async () => {
      const cal = await getCalApi();
      cal("on", {
        action: "bookingSuccessfulV2",
        callback: (e: any) => {
          const detail = e?.detail?.data ?? e?.detail ?? {};
          const responses = detail?.responses || {};

          // Extract "Additional notes" or "What is this meeting about" from Cal responses
          const notes =
            responses.notes?.value ||
            responses.additionalNotes?.value ||
            responses.whatIsThisMeetingAbout?.value ||
            responses["what-is-this-meeting-about"]?.value ||
            "";

          setBookingResult({
            title: detail?.title || selectedEvent.label,
            startTime: detail?.startTime || "",
            notes: typeof notes === "string" ? notes : "",
            attendee: detail?.attendees?.[0] || detail?.attendee || {},
          });
        },
      });
    })();
  }, [selectedEvent]);

  // Build the WhatsApp wa.me link from booking details
  function buildWhatsAppLink() {
    const lines = [
      "Hello JKOBBY BARBERSHOP, I just booked an appointment:",
      `Service: ${bookingResult?.title || selectedEvent.label}`,
      bookingResult?.startTime
        ? `Time: ${formatDate(bookingResult.startTime)}`
        : "",
      bookingResult?.attendee?.name ? `Name: ${bookingResult.attendee.name}` : "",
      bookingResult?.notes ? `Note: ${bookingResult.notes}` : "",
      "",
      "Please confirm my booking. Thank you!",
    ].filter(Boolean);

    const text = encodeURIComponent(lines.join("\n"));
    return `https://wa.me/${site.whatsapp}?text=${text}`;
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
          Book Your <span className="text-amber-500">Chair</span>
        </h1>
        <p className="text-zinc-400 max-w-xl mx-auto">
          Pick a service and choose an available time. Payment is{" "}
          <strong className="text-white">cash at the shop</strong> — no deposit needed.
        </p>
      </div>

      {/* Service selector */}
      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {bookingEvents.map((evt) => (
          <button
            key={evt.id}
            onClick={() => {
              setSelectedEvent(evt);
              setBookingResult(null); // reset on service change
            }}
            className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-colors ${
              selectedEvent.id === evt.id
                ? "bg-amber-500 text-black"
                : "bg-zinc-900 text-zinc-300 border border-zinc-800 hover:border-amber-500/50"
            }`}
          >
            {evt.label}
          </button>
        ))}
      </div>

      {/* Cal.com embed */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden min-h-[600px]">
        <Cal
          key={selectedEvent.calLink}
          calLink={selectedEvent.calLink}
          style={{ width: "100%", height: "100%", overflow: "scroll" }}
          config={{ layout: "month_view" }}
        />
      </div>

      {/* WhatsApp handoff — only shows after booking success */}
      {bookingResult && (
        <div className="mt-10 bg-zinc-900 border border-amber-500/40 rounded-3xl p-8 text-center">
          <h2 className="text-2xl font-bold text-white mb-2">
            ✅ Booking confirmed!
          </h2>
          <p className="text-zinc-400 mb-6">
            One last step: tap the button below to send your booking details to the barber on WhatsApp so he knows you&apos;re coming.
          </p>
          <a
            href={buildWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-green-500 hover:bg-green-400 text-black px-8 py-4 rounded-full font-bold text-lg transition"
          >
            Send Booking on WhatsApp
          </a>
        </div>
      )}

      {/* Home Service note */}
      <div className="mt-10 text-center text-sm text-zinc-400">
        Need a <strong className="text-white">home service</strong>?{" "}
        <a
          href={`tel:${site.phoneLink}`}
          className="text-amber-500 font-semibold hover:text-amber-400"
        >
          Call {site.phoneDisplay}
        </a>{" "}
        for pricing.
      </div>
    </div>
  );
}