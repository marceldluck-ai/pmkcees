"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { SITE_CONTENT } from "@/lib/content";

export default function OpeningCurtain() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const delay = prefersReducedMotion ? 150 : 2100;
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, delay);

    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          key="opening-curtain"
          type="button"
          aria-label="Lewati animasi pembuka"
          initial={{ opacity: 1 }}
          exit={
            prefersReducedMotion
              ? { opacity: 0, transition: { duration: 0.2 } }
              : {
                  opacity: 0,
                  scale: 1.04,
                  filter: "blur(6px)",
                  transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
                }
          }
          onClick={() => setVisible(false)}
          className="fixed inset-0 z-[60] flex cursor-pointer flex-col items-center justify-center bg-midnight-950 px-6 text-center focus-visible:outline-none"
        >
          {/* Ambient Gold Core Glow */}
          <motion.span
            aria-hidden="true"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.6 }}
            animate={{ opacity: 0.5, scale: 1.15 }}
            transition={{ duration: 1.4, ease: "easeOut" }}
            className="pointer-events-none absolute h-72 w-72 rounded-full blur-[110px]"
            style={{
              background:
                "radial-gradient(circle, rgba(212, 175, 55, 0.45) 0%, rgba(15, 26, 54, 0) 72%)",
            }}
          />

          {/* Emblem Bintang Emas */}
          <motion.span
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, scale: 0.5, rotate: -40 }
            }
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex h-14 w-14 items-center justify-center rounded-full border border-gold-300/45 bg-midnight-900/70 text-gold-300 shadow-[0_0_40px_rgba(212,175,55,0.3)]"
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
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-6 block h-px w-44 origin-center bg-gradient-to-r from-transparent via-gold-300/80 to-transparent"
          />

          {/* Identitas PMK Cees */}
          <motion.span
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 12, letterSpacing: "0.48em" }
            }
            animate={{ opacity: 1, y: 0, letterSpacing: "0.32em" }}
            transition={{
              delay: 0.4,
              duration: 0.95,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-5 block text-xs font-medium text-gold-200 uppercase sm:text-sm"
          >
            {SITE_CONTENT.shortIdentity}
          </motion.span>

          <motion.span
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.65,
              duration: 0.85,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-2 block font-serif text-3xl font-semibold text-gold-gradient sm:text-4xl"
          >
            Welcome to 2027
          </motion.span>

          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.55 }}
            transition={{ delay: 1.0, duration: 0.6 }}
            className="mt-8 block text-[10px] tracking-[0.22em] text-mist uppercase"
          >
            Ketuk layar untuk melewati
          </motion.span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}