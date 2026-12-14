import { site } from "@/content/site";

export default function Location() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800 flex flex-col md:flex-row">
        
        <div className="p-8 md:p-12 md:w-1/2 flex flex-col justify-center">
          <h2 className="text-3xl font-bold mb-6">Visit Us</h2>
          <div className="space-y-4 mb-8">
            <p className="text-zinc-300">
              <strong className="text-white">Address:</strong> {site.location.address}
            </p>
            <p className="text-zinc-300">
              <strong className="text-white">Ghana Post GPS:</strong> {site.location.gps}
            </p>
          </div>

          <h3 className="text-xl font-bold mb-4">Business Hours</h3>
          <ul className="space-y-2 mb-8 text-sm text-zinc-400">
            {site.hours.map((h, i) => (
              <li key={i} className="flex justify-between border-b border-zinc-800 pb-2">
                <span>{h.day}</span>
                <span>
                  {h.open} {h.close ? `- ${h.close}` : ""}
                </span>
              </li>
            ))}
          </ul>

          <a
            href={site.location.mapsLink}
            target="_blank"
            rel="noreferrer"
            className="bg-white text-black px-6 py-3 rounded-xl font-bold text-center hover:bg-zinc-200 transition self-start"
          >
            Get Directions
          </a>
        </div>

        <div className="md:w-1/2 min-h-[400px]">
          <iframe
            src={site.location.mapEmbed}
            width="100%"
            height="100%"
            style={{ border: 0, minHeight: "400px" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Barbershop Location"
          />
        </div>

      </div>
    </section>
  );
}