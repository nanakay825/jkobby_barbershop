import Image from "next/image";
import Link from "next/link";
import { gallery } from "@/content/gallery";

export default function GalleryPreview() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Recent Work</h2>
          <p className="text-zinc-400">See the quality for yourself.</p>
        </div>
        <Link
          href="/gallery"
          className="text-amber-500 font-semibold hover:text-amber-400 hidden sm:block"
        >
          View Full Gallery &rarr;
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {gallery.slice(0, 3).map((img, i) => (
          <div
            key={i}
            className="relative aspect-square md:aspect-[4/5] rounded-2xl overflow-hidden border border-zinc-800 group"
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
              <span className="text-white font-semibold">{img.tag}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 text-center sm:hidden">
        <Link href="/gallery" className="text-amber-500 font-semibold">
          View Full Gallery &rarr;
        </Link>
      </div>
    </section>
  );
}