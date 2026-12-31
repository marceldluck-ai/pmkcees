"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, MailOpen, Search, Sparkles } from "lucide-react";
import Countdown from "@/components/Countdown";
import { SITE_CONTENT } from "@/lib/content";
import type { TimeLeft } from "@/lib/countdown";
import type { PersonalGreeting } from "@/lib/greetings";

interface HeroProps {
  timeLeft: TimeLeft | null;
  isComplete: boolean;
  onOpenGreeting: () => void;
  recipient?: PersonalGreeting;
  onOpenSearch?: () => void;
}

export default function Hero({
  timeLeft,
  isComplete,
  onOpenGreeting,
  recipient,
  onOpenSearch,
}: HeroProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;

  const transition = {
    duration: prefersReducedMotion ? 0.01 : 0.85,
    ease: [0.22, 1, 0.36, 1] as const,
  };

  return (
    <section className="relative z-20 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-5 py-10 text-center sm:px-8 sm:py-16">
      <AnimatePresence mode="wait">
        {!isComplete ? (
          <motion.div
            key="opening-screen"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -16 }}
            transition={transition}
            className="flex w-full flex-col items-center"
          >
            <p className="text-[11px] font-medium tracking-[0.28em] text-gold-300 uppercase sm:text-xs">
              {recipient
                ? `${SITE_CONTENT.opening.eyebrow} · Khusus untuk ${recipient.name}`
                : SITE_CONTENT.opening.eyebrow}
            </p>

            <h1 className="mt-5 font-serif text-4xl font-semibold tracking-tight text-gold-gradient sm:text-6xl md:text-7xl">
              {SITE_CONTENT.opening.title}
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-mist sm:text-base">
              {recipient
                ? `Ada sebuah pesan Tahun Baru yang disiapkan khusus untukmu, ${recipient.name}. Tunggu hingga tepat tengah malam WIB.`
                : SITE_CONTENT.opening.subtitle}
            </p>

            <div className="mt-10 flex w-full justify-center sm:mt-12">
              <Countdown timeLeft={timeLeft} />
            </div>

            <div className="mt-10 flex items-center gap-3 text-gold-200/80">
              <span className="h-px w-10 bg-gradient-to-r from-transparent to-gold-400/50" />
              <p className="font-serif text-base italic sm:text-lg">
                &ldquo;{SITE_CONTENT.slogan}&rdquo;
              </p>
              <span className="h-px w-10 bg-gradient-to-l from-transparent to-gold-400/50" />
            </div>

            {recipient ? (
              <Link
                href="/"
                className="group mt-8 inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-midnight-900/60 px-5 py-2.5 text-xs font-medium tracking-[0.14em] text-gold-200 transition hover:border-gold-300/65 hover:bg-midnight-800/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
              >
                <ArrowLeft
                  className="h-3.5 w-3.5 text-gold-300 transition-transform group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
                <span>Kembali ke Ucapan Umum</span>
              </Link>
            ) : (
              onOpenSearch && (
                <button
                  type="button"
                  onClick={onOpenSearch}
                  className="mt-8 inline-flex cursor-pointer items-center gap-2 rounded-full border border-gold-400/30 bg-midnight-900/60 px-5 py-2.5 text-xs font-medium tracking-[0.14em] text-gold-200 transition hover:border-gold-300/65 hover:bg-midnight-800/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
                >
                  <Search
                    className="h-3.5 w-3.5 text-gold-300"
                    aria-hidden="true"
                  />
                  <span>Cari Ucapan Personalmu</span>
                </button>
              )
            )}
          </motion.div>
        ) : (
          <motion.div
            key="new-year-reveal"
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, scale: 0.96, y: 20 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0.01 : 1.05,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex w-full flex-col items-center"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-400/15 blur-[95px] sm:h-96 sm:w-96"
            />

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.7 }}
              className="inline-flex items-center gap-2 rounded-full border border-gold-400/35 bg-midnight-900/65 px-4 py-1.5 text-[11px] font-medium tracking-[0.24em] text-gold-200 uppercase"
            >
              <Sparkles
                className="h-3.5 w-3.5 text-gold-300"
                aria-hidden="true"
              />
              <span>
                {recipient
                  ? `Untuk ${recipient.name} · 1 Januari 2027`
                  : SITE_CONTENT.reveal.eyebrow}
              </span>
            </motion.div>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.9 }}
              className="mt-6 font-serif text-5xl font-semibold tracking-tight text-gold-gradient sm:text-7xl md:text-8xl"
            >
              {SITE_CONTENT.reveal.title}
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.8 }}
              className="mt-4 font-serif text-xl italic text-gold-200 sm:text-2xl"
            >
              &ldquo;{SITE_CONTENT.slogan}&rdquo;
            </motion.p>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75, duration: 0.8 }}
              className="mt-6 max-w-2xl text-sm leading-relaxed text-mist sm:text-base"
            >
              {recipient?.openingNote ??
                (recipient
                  ? `Selamat melangkah ke tahun 2027, ${recipient.name}. Terima kasih sudah menjadi bagian berharga dari perjalanan PMK Cees.`
                  : SITE_CONTENT.reveal.lead)}
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 0.8 }}
              className="mt-10 flex flex-col items-center gap-4"
            >
              <button
                type="button"
                onClick={onOpenGreeting}
                className="group relative inline-flex cursor-pointer items-center gap-3 overflow-hidden rounded-full border border-gold-300/60 bg-gradient-to-b from-gold-400/20 to-gold-500/10 px-7 py-3.5 text-sm font-medium tracking-wide text-gold-200 shadow-[0_0_35px_rgba(212,175,55,0.22)] transition-all duration-300 hover:border-gold-200 hover:bg-gold-400/25 hover:text-white hover:shadow-[0_0_45px_rgba(212,175,55,0.38)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 focus-visible:ring-offset-2 focus-visible:ring-offset-midnight-950 sm:px-8 sm:py-4 sm:text-base"
              >
                <MailOpen
                  className="h-4 w-4 text-gold-300 transition-transform duration-300 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
                <span>{SITE_CONTENT.reveal.ctaLabel}</span>
              </button>

              {recipient ? (
                <Link
                  href="/"
                  className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-midnight-900/50 px-5 py-2 text-xs font-medium tracking-[0.12em] text-mist transition hover:border-gold-400/35 hover:text-gold-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
                >
                  <ArrowLeft
                    className="h-3.5 w-3.5 text-gold-300/80 transition-transform group-hover:-translate-x-0.5"
                    aria-hidden="true"
                  />
                  <span>Lihat Ucapan Umum PMK Cees</span>
                </Link>
              ) : (
                onOpenSearch && (
                  <button
                    type="button"
                    onClick={onOpenSearch}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/10 bg-midnight-900/50 px-5 py-2 text-xs font-medium tracking-[0.12em] text-mist transition hover:border-gold-400/35 hover:text-gold-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
                  >
                    <Search
                      className="h-3.5 w-3.5 text-gold-300/80"
                      aria-hidden="true"
                    />
                    <span>Cari Nama untuk Ucapan Personal</span>
                  </button>
                )
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}