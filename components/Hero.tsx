import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";

export default function Hero() {
  return (
    <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 md:pt-24 flex flex-col md:flex-row items-center gap-12">

      {/* Image Side */}
      <div className="absolute inset-0 w-full h-full md:relative md:w-1/2 md:flex-1 md:max-w-md md:aspect-[3/4] md:h-[600px] rounded-3xl overflow-hidden shadow-2xl border border-zinc-800 z-0 md:order-2">
        <Image
          src="/banner.jpg"
          alt="Master Barber at JKOBBY BARBERSHOP"
          fill
          className="object-cover object-top"
          priority
        />
      </div>

      {/* Dark Overlay - Mobile Only */}
      <div className="absolute inset-0 bg-black/60 md:hidden z-[1] rounded-3xl"></div>

      {/* Text Side */}
      <div className="relative z-10 w-full md:w-1/2 text-center md:text-left md:order-1 py-16 md:py-0">

        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-4">
          Look Good. <br />
          <span className="text-amber-500">Feel Good.</span>
        </h1>

        <p className="text-amber-500 font-semibold tracking-widest uppercase text-sm mb-6">
          Book your chair today.
        </p>

        <p className="text-lg text-zinc-200 md:text-zinc-400 mb-8 max-w-lg mx-auto md:mx-0">
          Experience premium grooming at {site.name}. From classic cuts to sharp fades, we keep you looking your best.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
          <Link
            href="/book"
            className="bg-amber-500 text-black px-8 py-4 rounded-full font-bold text-lg hover:bg-amber-400 transition"
          >
            Book Appointment
          </Link>

          <a
            href={`tel:${site.phoneLink}`}
            className="border border-zinc-700 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-zinc-900 transition"
          >
            Call Us
          </a>
        </div>

      </div>

    </section>
  );
}