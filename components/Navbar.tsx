import Link from "next/link";
import Image from "next/image";
import { site } from "@/content/site";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-zinc-950/90 backdrop-blur-md border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Logo + Split Name */}
        <Link href="/" className="flex items-center gap-3">
          <div className="relative w-16 h-16 rounded-full overflow-hidden border border-zinc-700 bg-black p-1">
            <Image src="/logo.png" alt="Logo" fill className="object-contain p-1" />
          </div>
          <span className="font-bold text-xl tracking-wider hidden sm:block">
            <span className="text-amber-500">JKOBBY</span>{" "}
            <span className="text-white">BARBERSHOP</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden md:flex gap-8 font-medium text-sm text-zinc-300">
          <Link href="/" className="hover:text-amber-500 transition-colors">Home</Link>
          <Link href="/gallery" className="hover:text-amber-500 transition-colors">Gallery</Link>
          <Link href="/book" className="hover:text-amber-500 transition-colors">Book Now</Link>
        </nav>

        {/* Call + Book CTA */}
        <div className="flex items-center gap-4">
          <a
            href={`tel:${site.phoneLink}`}
            className="text-sm font-semibold hover:text-amber-500 transition-colors hidden sm:block"
          >
            Call: {site.phoneDisplay}
          </a>
          <Link
            href="/book"
            className="bg-amber-500 text-black px-5 py-2.5 rounded-full font-bold text-sm hover:bg-amber-400 transition-transform hover:scale-105"
          >
            Book Now
          </Link>
        </div>

      </div>
    </header>
  );
}