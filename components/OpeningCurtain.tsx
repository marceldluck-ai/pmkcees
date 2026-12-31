"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Sparkles, Volume2 } from "lucide-react";
import { SITE_CONTENT } from "@/lib/content";

const ENTER_EVENT = "pmk:enter";
const AUDIO_UNAVAILABLE_EVENT = "pmk:audio-unavailable";

// Mencegah tirai muncul ulang saat pindah halaman lewat <Link> (reset saat F5/refresh)
let hasEnteredCurtain = false;

export default function OpeningCurtain() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const closingRef = useRef(false);

  const [visible, setVisible] = useState(() => !hasEnteredCurtain);
  const [hasAudioHint, setHasAudioHint] = useState(true);

  const handleEnter = useCallback((withSound: boolean) => {
    if (closingRef.current) return;
    closingRef.current = true;
    hasEnteredCurtain = true;

    // Dipanggil sinkron di dalam event klik/tap agar lolos kebijakan autoplay iOS & Android
    window.dispatchEvent(
      new CustomEvent(ENTER_EVENT, { detail: { withSound } })
    );
    setVisible(false);
  }, []);

  useEffect(() => {
    const handleAudioUnavailable = () => setHasAudioHint(false);
    window.addEventListener(AUDIO_UNAVAILABLE_EVENT, handleAudioUnavailable);
    return () => {
      window.removeEventListener(
        AUDIO_UNAVAILABLE_EVENT,
        handleAudioUnavailable
      );
    };
  }, []);

  useEffect(() => {
    if (!visible) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        handleEnter(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [visible, handleEnter]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="opening-curtain"
          role="dialog"
          aria-modal="true"
          aria-label="Pembuka Perayaan Tahun Baru 2027 PMK Cees"
          initial={{ opacity: 1 }}
          exit={
            prefersReducedMotion
              ? { opacity: 0, transition: { duration: 0.2 } }
              : {
                  opacity: 0,
                  scale: 1.03,
                  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
                }
          }
          onClick={() => handleEnter(true)}
          className="fixed inset-0 z-[60] flex cursor-pointer flex-col items-center justify-center bg-midnight-950 px-6 text-center will-change-transform"
        >
          {/* Ambient Gold Core Glow (pure radial-gradient agar ringan di GPU) */}
          <motion.span
            aria-hidden="true"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.7 }}
            animate={{ opacity: 0.75, scale: 1.15 }}
            transition={{ duration: 1.3, ease: "easeOut" }}
            className="pointer-events-none absolute h-[420px] w-[420px] rounded-full will-change-transform"
            style={{
              background:
                "radial-gradient(circle, rgba(212, 175, 55, 0.32) 0%, rgba(212, 175, 55, 0.1) 38%, rgba(15, 26, 54, 0) 70%)",
            }}
          />

          {/* Emblem Bintang Emas */}
          <motion.span
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, scale: 0.55, rotate: -36 }
            }
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex h-14 w-14 items-center justify-center rounded-full border border-gold-300/45 bg-midnight-900/75 text-gold-300 shadow-[0_0_32px_rgba(212,175,55,0.28)] will-change-transform"
          >
            <Sparkles className="h-6 w-6" aria-hidden="true" />
          </motion.span>

          {/* Garis Emas Melebar */}
          <motion.span
            aria-hidden="true"
            initial={prefersReducedMotion ? false : { scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{
              delay: 0.25,
              duration: 0.85,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-6 block h-px w-44 origin-center bg-gradient-to-r from-transparent via-gold-300/80 to-transparent will-change-transform"
          />

          {/* Identitas PMK Cees */}
          <motion.p
            initial={
              prefersReducedMotion ? false : { opacity: 0, y: 12, scale: 1.06 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              delay: 0.38,
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-5 text-xs font-medium tracking-[0.32em] text-gold-200 uppercase will-change-transform sm:text-sm"
          >
            {SITE_CONTENT.shortIdentity}
          </motion.p>

          <motion.h2
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.62,
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-2 font-serif text-3xl font-semibold text-gold-gradient will-change-transform sm:text-4xl"
          >
            Welcome to 2027
          </motion.h2>

          {/* Tombol Masuk (selaras dengan unlock audio) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.9,
              duration: 0.75,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative mt-9 flex flex-col items-center gap-3.5"
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleEnter(true);
              }}
              className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-gold-300/60 bg-gradient-to-b from-gold-400/22 to-gold-500/12 px-7 py-3 text-xs font-medium tracking-[0.18em] text-gold-200 uppercase shadow-[0_0_28px_rgba(212,175,55,0.22)] transition hover:border-gold-200 hover:bg-gold-400/28 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 focus-visible:ring-offset-2 focus-visible:ring-offset-midnight-950"
            >
              {hasAudioHint && (
                <Volume2
                  className="h-3.5 w-3.5 text-gold-300"
                  aria-hidden="true"
                />
              )}
              <span>Ketuk untuk Masuk</span>
            </button>

            {hasAudioHint && (
              <button
                type="button"
                data-audio-skip="true"
                onClick={(e) => {
                  e.stopPropagation();
                  handleEnter(false);
                }}
                className="cursor-pointer rounded-full px-3 py-1 text-[11px] tracking-[0.14em] text-mist/70 transition hover:text-gold-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
              >
                Masuk
              </button>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}