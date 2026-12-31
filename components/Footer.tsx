import { SITE_CONTENT } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="relative z-20 w-full border-t border-white/5 px-5 py-7 text-center sm:px-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-1.5">
        <p className="text-xs font-medium tracking-[0.2em] text-starlight/85 uppercase">
          {SITE_CONTENT.organization}
        </p>
        <p className="font-serif text-sm italic text-gold-300/85">
          &ldquo;{SITE_CONTENT.slogan}&rdquo;
        </p>
        <p className="mt-1 text-[11px] text-mist/70">
          &copy; {SITE_CONTENT.copyrightYear} {SITE_CONTENT.organization}. All
          rights reserved.
        </p>
      </div>
    </footer>
  );
}