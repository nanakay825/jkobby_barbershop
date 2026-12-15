// app/book/page.tsx
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BookingClient from "@/components/BookingClient";

export const metadata: Metadata = {
  title: "Book Appointment | JKOBBY BARBERSHOP",
  description: "Book your haircut or grooming appointment at JKOBBY BARBERSHOP in Zenu, Ashaiman.",
};

export default function BookPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-zinc-950">
        <BookingClient />
      </main>
      <Footer />
    </>
  );
}