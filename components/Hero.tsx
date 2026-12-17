import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";

export default function Hero() {
  return (
    <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 md:pt-24 pb-8 md:pb-0">
      
      <div className="relative md:flex md:flex-row md:items-center md:gap-12">
        
        {/* Mobile Background Card (Flush top, rounded bottom) */}
        <div className="absolute inset-0 rounded-b-3xl overflow-hidden md:relative md:w-1/2 md:flex-1 md:max-w-md md:aspect-[3/4] md:h-[600px] md:rounded-3xl shadow-2xl border border-zinc-800 z-0 md:order-2">
          <Image
            src="/banner.jpg"
            alt="Master Barber at JKOBBY BARBERSHOP"
            fill
            className="object-cover object-[center_25%] md:object-top"
            priority
          />
          
          {/* Mobile-only gradient overlay: lighter at top, darker at bottom for text */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/65 to-black/90 md:hidden" />
        </div>

        {/* Text Side */}
        <div className="relative z-10 w-full md:w-1/2 text-center md:text-left md:order-1 py-14 md:py-0 min-h-[560px] md:min-h-0 flex flex-col justify-center">
          
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-3 drop-shadow-lg">
            Look Good. <br />
            <span className="text-amber-500">Feel Good.</span>
          </h1>

          <p className="text-amber-400 font-semibold tracking-widest uppercase text-sm mb-5 drop-shadow">
            Book your chair today.
          </p>

          <p className="text-base sm:text-lg text-zinc-100 md:text-zinc-400 mb-8 max-w-lg mx-auto md:mx-0 drop-shadow">
            Experience premium grooming at {site.name}. From classic cuts to sharp fades, we keep you looking your best.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start max-w-sm sm:max-w-none mx-auto md:mx-0 w-full">
            <Link
              href="/book"
              className="bg-amber-500 text-black px-8 py-4 rounded-full font-bold text-lg hover:bg-amber-400 transition shadow-lg text-center"
            >
              Book Appointment
            </Link>

            <a
              href={`tel:${site.phoneLink}`}
              className="bg-black/40 backdrop-blur-md border border-white/50 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/15 transition text-center"
            >
              Call Us
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}