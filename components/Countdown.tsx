"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { formatTimeUnit, type TimeLeft } from "@/lib/countdown";

interface CountdownProps {
  timeLeft: TimeLeft | null;
}

interface TimeBlockProps {
  label: string;
  value: string;
  index: number;
  isSeconds: boolean;
  reducedMotion: boolean;
}

function TimeBlock({
  label,
  value,
  index,
  isSeconds,
  reducedMotion,
}: TimeBlockProps) {
  return (
    <div className="relative">
      {/* Breathing Halo di belakang kotak Detik (pure radial-gradient) */}
      {isSeconds && (
        <div
          aria-hidden="true"
          className="animate-pulse-aura pointer-events-none absolute -inset-4 rounded-[2rem]"
          style={{
            background:
              "radial-gradient(circle, rgba(212, 175, 55, 0.24) 0%, rgba(212, 175, 55, 0.08) 45%, rgba(212, 175, 55, 0) 74%)",
          }}
        />
      )}

      <div
        className={`glass-midnight relative flex flex-col items-center justify-center overflow-hidden rounded-2xl px-2 py-4 sm:rounded-3xl sm:px-5 sm:py-7 ${
          isSeconds ? "border-gold-300/40" : ""
        }`}
      >
        {/* Shimmer Light Sweep bergiliran (pure transform) */}
        {!reducedMotion && (
          <div
            aria-hidden="true"
            className="animate-gold-sweep pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-gold-200/14 to-transparent"
            style={{ animationDelay: `${index * 0.45}s` }}
          />
        )}

        {/* Top Highlight Hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-gold-300/55 to-transparent"
        />

        <div className="relative flex h-10 items-center justify-center overflow-hidden sm:h-16">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={value}
              initial={
                reducedMotion
                  ? false
                  : { opacity: 0, y: -12, scale: 0.92 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                reducedMotion
                  ? undefined
                  : { opacity: 0, y: 12, scale: 0.92 }
              }
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="font-sans text-3xl font-light tracking-tight text-gold-gradient tabular-nums will-change-transform sm:text-5xl md:text-6xl"
            >
              {value}
            </motion.span>
          </AnimatePresence>
        </div>

        <span className="mt-2 text-[10px] font-medium tracking-[0.14em] text-mist uppercase sm:mt-3 sm:text-xs sm:tracking-[0.22em]">
          {label}
        </span>
      </div>
    </div>
  );
}

export default function Countdown({ timeLeft }: CountdownProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;

  const units = [
    {
      label: "Hari",
      value: timeLeft ? formatTimeUnit(timeLeft.days) : "--",
      isSeconds: false,
    },
    {
      label: "Jam",
      value: timeLeft ? formatTimeUnit(timeLeft.hours) : "--",
      isSeconds: false,
    },
    {
      label: "Menit",
      value: timeLeft ? formatTimeUnit(timeLeft.minutes) : "--",
      isSeconds: false,
    },
    {
      label: "Detik",
      value: timeLeft ? formatTimeUnit(timeLeft.seconds) : "--",
      isSeconds: true,
    },
  ];

  return (
    <section
      aria-label="Hitung mundur menuju Tahun Baru 2027 WIB"
      className="w-full max-w-2xl"
    >
      <div
        role="timer"
        aria-live="off"
        className="grid grid-cols-4 gap-2.5 sm:gap-4 md:gap-5"
      >
        {units.map((unit, index) => (
          <TimeBlock
            key={unit.label}
            label={unit.label}
            value={unit.value}
            index={index}
            isSeconds={unit.isSeconds}
            reducedMotion={prefersReducedMotion}
          />
        ))}
      </div>

      <p className="mt-5 flex items-center justify-center gap-2 text-center text-xs tracking-[0.2em] text-mist/85 uppercase">
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold-300 shadow-[0_0_8px_rgba(237,212,155,0.9)]"
        />
        <span>Menuju 1 Januari 2027 · 00.00 WIB</span>
      </p>
    </section>
  );
}