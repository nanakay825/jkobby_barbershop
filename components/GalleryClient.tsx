"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { gallery, type GalleryItem } from "@/content/gallery";

const tags = ["All", "Fade", "Line-up", "Beard", "Kids", "Total Transformation"];

export default function GalleryClient() {
  const [selectedTag, setSelectedTag] = useState("All");
  const [activeImage, setActiveImage] = useState<GalleryItem | null>(null);

  const filteredImages =
    selectedTag === "All"
      ? gallery
      : gallery.filter((img) => img.tag === selectedTag);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
          Our <span className="text-amber-500">Work</span>
        </h1>
        <p className="text-zinc-400 max-w-xl mx-auto">
          Take a look at some of our sharpest cuts and fades. Tap any photo to zoom in.
        </p>
      </div>

      {/* Filter Buttons */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {tags.map((tag) => (
          <button
            key={tag}
            onClick={() => setSelectedTag(tag)}
            className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors ${
              selectedTag === tag
                ? "bg-amber-500 text-black"
                : "bg-zinc-900 text-zinc-300 border border-zinc-800 hover:border-amber-500/50"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Image Grid */}
      {filteredImages.length === 0 ? (
        <p className="text-center text-zinc-500 py-12">No photos in this category yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredImages.map((img, index) => (
            <button
              key={index}
              onClick={() => setActiveImage(img)}
              className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-zinc-800 group text-left focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              {/* Tag Badge */}
              <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-sm text-amber-400 text-xs font-bold px-3 py-1 rounded-full border border-white/10">
                {img.tag}
              </div>
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <p className="text-white font-semibold text-lg">{img.alt}</p>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Bottom CTA */}
      <div className="mt-20 text-center bg-zinc-900 border border-zinc-800 rounded-3xl p-10">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
          Ready for a fresh cut?
        </h2>
        <p className="text-zinc-400 mb-8">
          Book your chair today and get that clean, sharp look.
        </p>
        <Link
          href="/book"
          className="bg-amber-500 hover:bg-amber-400 text-black px-8 py-4 rounded-full font-bold text-lg transition inline-block"
        >
          Book Appointment
        </Link>
      </div>

      {/* Lightbox Modal */}
      {activeImage && (
        <div
          onClick={() => setActiveImage(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl aspect-[4/5] md:aspect-square rounded-2xl overflow-hidden border border-zinc-700"
          >
            <Image
              src={activeImage.src}
              alt={activeImage.alt}
              fill
              className="object-contain bg-black"
            />
            {/* Close Button */}
            <button
              onClick={() => setActiveImage(null)}
              className="absolute top-4 right-4 bg-black/70 hover:bg-amber-500 hover:text-black text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg transition"
            >
              ✕
            </button>
            {/* Caption */}
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 to-transparent p-6">
              <span className="text-amber-400 text-xs font-bold uppercase tracking-wider">
                {activeImage.tag}
              </span>
              <p className="text-white font-semibold text-lg">{activeImage.alt}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}