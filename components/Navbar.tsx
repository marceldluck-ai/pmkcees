"use client";

import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import { SITE_CONTENT } from "@/lib/content";

interface NavbarProps {
  isCelebration: boolean;
  rightSlot?: React.ReactNode;
  showBackToGeneral?: boolean;
}

export default function Navbar({
  isCelebration,
  rightSlot,
  showBackToGeneral = false,
}: NavbarProps) {
  return (
    <header className="relative z-20 w-full">
      <nav
        aria-label="Navigasi utama"
        className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-5 py-6 sm:px-8"
      >
        <Link
          href="/"
          aria-label="Kembali ke halaman utama PMK Cees"
          className="group flex shrink-0 items-center gap-2.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 focus-visible:ring-offset-2 focus-visible:ring-offset-midnight-950"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-gold-400/35 bg-midnight-900/70 text-gold-300 transition group-hover:border-gold-300/70">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span className="text-xs font-medium tracking-[0.24em] text-gold-200/90 uppercase transition group-hover:text-gold-200">
            {SITE_CONTENT.shortIdentity}
          </span>
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          {showBackToGeneral ? (
            <Link
              href="/"
              aria-label="Kembali ke ucapan umum PMK Cees"
              className="group inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-gold-400/25 bg-midnight-900/65 px-3 py-1.5 text-[11px] font-medium tracking-[0.14em] text-gold-200 uppercase transition hover:border-gold-300/60 hover:bg-midnight-800/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
            >
              <ArrowLeft
                className="h-3.5 w-3.5 text-gold-300 transition-transform group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              <span>Kembali</span>
            </Link>
          ) : (
            <span className="hidden rounded-full border border-gold-400/20 bg-midnight-900/50 px-3.5 py-1.5 text-[11px] tracking-[0.18em] text-mist uppercase sm:inline-flex">
              {isCelebration ? "Welcome 2027" : "Countdown · WIB"}
            </span>
          )}
          {rightSlot}
        </div>
      </nav>
    </header>
  );
}