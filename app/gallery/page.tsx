// app/gallery/page.tsx
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GalleryClient from "@/components/GalleryClient";

export const metadata: Metadata = {
  title: "Gallery | JKOBBY BARBERSHOP",
  description: "View our recent haircuts, fades, line-ups, and beard grooming work.",
};

export default function GalleryPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-zinc-950">
        <GalleryClient />
      </main>
      <Footer />
    </>
  );
}