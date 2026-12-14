// app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: `${site.name} | Premium Grooming in Zenu, Ashaiman`,
  description:
    "Fresh cuts, sharp looks, and professional grooming. Book your chair at JKOBBY BARBERSHOP today.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} bg-zinc-950 text-zinc-50 min-h-screen flex flex-col`}
      >
        {children}
      </body>
    </html>
  );
}