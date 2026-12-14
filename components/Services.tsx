import Link from "next/link";
import { services } from "@/content/services";
import { site } from "@/content/site";

export default function Services() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Services</h2>
        <p className="text-zinc-400">Payments at shop only. No deposits required.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((service) => (
          <div
            key={service.id}
            className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 flex flex-col hover:border-amber-500/50 transition-colors"
          >
            <span className="text-amber-500 font-semibold text-sm tracking-wider uppercase mb-2">
              {service.audience}
            </span>
            <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
            <div className="text-3xl font-extrabold text-white mb-6">{service.price}</div>
            <ul className="flex-grow space-y-3 mb-8">
              {service.features.map((feature, i) => (
                <li key={i} className="flex items-start text-sm text-zinc-400">
                  <span className="text-amber-500 mr-2">✓</span> {feature}
                </li>
              ))}
            </ul>
            {service.isHomeService ? (
              <a
                href={`tel:${site.phoneLink}`}
                className="w-full py-3 text-center rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-semibold transition"
              >
                Call for Price
              </a>
            ) : (
              <Link
                href="/book"
                className="w-full py-3 text-center rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-semibold transition"
              >
                Book Now
              </Link>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}