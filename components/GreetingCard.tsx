"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, BookOpen, X } from "lucide-react";
import { SITE_CONTENT } from "@/lib/content";
import type { PersonalGreeting } from "@/lib/greetings";

interface GreetingCardProps {
  isOpen: boolean;
  onClose: () => void;
  recipient?: PersonalGreeting;
}

export default function GreetingCard({
  isOpen,
  onClose,
  recipient,
}: GreetingCardProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const { greetingCard, slogan } = SITE_CONTENT;

  const eyebrow = recipient
    ? `Surat Tahun Baru · untuk ${recipient.name}`
    : greetingCard.eyebrow;
  const salutation = recipient
    ? `Halo, ${recipient.name},`
    : greetingCard.salutation;
  const paragraphs: readonly string[] = recipient
    ? recipient.paragraphs
    : greetingCard.paragraphs;
  const closing = recipient?.closing ?? greetingCard.closing;
  const verse = recipient?.verse ?? greetingCard.verse;

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="greeting-card-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.01 : 0.3 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-midnight-950/80 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.article
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, scale: 0.94, y: 24 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? undefined
                : { opacity: 0, scale: 0.96, y: 16 }
            }
            transition={{
              duration: prefersReducedMotion ? 0.01 : 0.45,
              ease: [0.22, 1, 0.36, 1],
            }}
            onClick={(e) => e.stopPropagation()}
            className="glass-midnight relative max-h-[88dvh] w-full max-w-2xl overflow-y-auto rounded-3xl px-6 py-8 text-left sm:px-10 sm:py-10"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-gold-300/70 to-transparent"
            />

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Tutup kartu ucapan"
              className="absolute right-5 top-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-midnight-900/70 text-mist transition hover:border-gold-400/40 hover:text-gold-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <p className="pr-10 text-[11px] font-medium tracking-[0.24em] text-gold-300 uppercase">
              {eyebrow}
            </p>

            <h2
              id="greeting-card-title"
              className="mt-3 font-serif text-3xl font-semibold leading-tight text-gold-gradient sm:text-4xl"
            >
              {greetingCard.heading}
            </h2>

            <div className="my-6 h-px w-full bg-gradient-to-r from-gold-400/35 via-gold-400/15 to-transparent" />

            <div className="space-y-4 text-sm leading-relaxed text-starlight/90 sm:text-[15px] sm:leading-7">
              <p className="font-medium text-gold-200">{salutation}</p>

              {paragraphs.map((paragraph, index) => (
                <p key={index} className="text-starlight/85">
                  {paragraph}
                </p>
              ))}

              <p className="text-starlight/90">{closing}</p>
            </div>

            <blockquote className="mt-7 rounded-2xl border border-gold-400/25 bg-midnight-950/55 px-5 py-5 sm:px-6">
              <div className="flex items-center gap-2 text-xs font-medium tracking-[0.2em] text-gold-300 uppercase">
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{verse.reference}</span>
              </div>
              <p className="mt-3 font-serif text-lg italic leading-relaxed text-gold-200 sm:text-xl">
                &ldquo;{verse.text}&rdquo;
              </p>
            </blockquote>

            <div className="mt-7 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs text-mist">{greetingCard.signature}</p>
                <p className="mt-1 font-serif text-lg font-medium text-gold-200">
                  {greetingCard.signatureTeam}
                </p>
              </div>
              <p className="font-serif text-sm italic text-gold-300/80">
                &ldquo;{slogan}&rdquo;
              </p>
            </div>

            {recipient && (
              <div className="mt-6 flex justify-start border-t border-white/5 pt-5">
                <Link
                  href="/"
                  onClick={onClose}
                  className="group inline-flex items-center gap-2 rounded-full text-xs font-medium tracking-[0.12em] text-mist transition hover:text-gold-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
                >
                  <ArrowLeft
                    className="h-3.5 w-3.5 text-gold-300/80 transition-transform group-hover:-translate-x-0.5"
                    aria-hidden="true"
                  />
                  <span>PMK Cees</span>
                </Link>
              </div>
            )}
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}