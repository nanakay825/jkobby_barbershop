import { site } from "@/content/site";
import { Year } from "./Year";
export default function Footer() {
  return (
    <footer className="bg-black border-t border-zinc-800 py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-zinc-400 text-sm">
          &copy; <Year /> {site.name}. All rights reserved.
        </p>
        <div className="mt-4 flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-6 text-sm text-zinc-500">
          <a
            href={site.socials.tiktok}
            target="_blank"
            rel="noreferrer"
            className="hover:text-amber-500"
          >
            TikTok
          </a>
          <a href={`mailto:${site.email}`} className="hover:text-amber-500">
            Email Us
          </a>
          <span>{site.location.label}</span>
        </div>
      </div>
    </footer>
  );
}