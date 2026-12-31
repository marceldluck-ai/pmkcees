"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Heart, Search, Sparkles, Users } from "lucide-react";

interface ChapterHighlightsProps {
  onOpenSearch?: () => void;
  directoryCount?: number;
}

const CHAPTERS = [
  {
    number: "01",
    label: "Syukur",
    title: "Jejak yang Kita Lewati",
    description:
      "Satu tahun penuh cerita, tugas yang terasa panjang, tawa kecil di sela kesibukan, dan kekuatan untuk tetap berjalan sampai hari ini.",
    icon: Heart,
  },
  {
    number: "02",
    label: "Persekutuan",
    title: "Hangatnya Kebersamaan",
    description:
      "Terima kasih sudah saling menjaga, mendengar tanpa menghakimi, dan jadi tempat pulang yang hangat bagi satu sama lain.",
    icon: Users,
  },
  {
    number: "03",
    label: "Pengharapan",
    title: "Melangkah ke 2027",
    description:
      "Apa pun musim yang menanti di depan, kiranya iman kita makin berakar, kasih makin nyata, dan damai selalu menyertai setiap langkah.",
    icon: Sparkles,
  },
] as const;

export default function ChapterHighlights({
  onOpenSearch,
  directoryCount = 0,
}: ChapterHighlightsProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;

  return (
    <section
      id="refleksi"
      aria-labelledby="refleksi-heading"
      className="relative z-20 mx-auto w-full max-w-5xl px-5 pt-6 pb-20 sm:px-8 sm:pb-24"
    >
      {/* Pemisah Ornamental Halus */}
      <div className="mx-auto mb-12 flex max-w-xs items-center gap-4">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold-400/45" />
        <Sparkles aria-hidden="true" className="h-3.5 w-3.5 text-gold-300/80"/>
        <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold-400/45" />
      </div>

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-2xl text-center"
      >
        <p className="text-[11px] font-medium tracking-[0.26em] text-gold-300 uppercase">
          Refleksi Akhir Tahun
        </p>
        <h2
          id="refleksi-heading"
          className="mt-3 font-serif text-3xl font-semibold tracking-tight text-gold-gradient sm:text-4xl"
        >
          Tiga Hal yang Ingin Kita Bawa ke Tahun Baru
        </h2>
      </motion.div>

      <div className="mt-10 grid gap-4 sm:mt-12 md:grid-cols-3 md:gap-5">
        {CHAPTERS.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.article
              key={item.number}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.65,
                delay: prefersReducedMotion ? 0 : idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="glass-midnight group relative overflow-hidden rounded-3xl p-6 text-left transition duration-300 hover:-translate-y-1 hover:border-gold-300/40 sm:p-7"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-gold-300/40 to-transparent transition group-hover:via-gold-300/75"
              />

              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-gold-400/25 bg-midnight-950/65 text-gold-300">
                  <Icon aria-hidden="true" className="h-4 w-4"/>
                </span>
                <span className="font-serif text-xl italic text-gold-300/45">
                  {item.number}
                </span>
              </div>

              <p className="mt-5 text-[10px] font-medium tracking-[0.24em] text-gold-300/80 uppercase">
                {item.label}
              </p>
              <h3 className="mt-1.5 font-serif text-2xl font-medium text-starlight">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-mist">
                {item.description}
              </p>
            </motion.article>
          );
        })}
      </div>

      {onOpenSearch && directoryCount > 0 && (
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="glass-midnight mt-8 flex flex-col items-center justify-between gap-4 rounded-3xl px-6 py-6 text-center sm:flex-row sm:px-8 sm:text-left"
        >
          <div>
            <p className="font-serif text-xl font-medium text-gold-200 sm:text-2xl">
            </p>
            <p className="mt-1 text-xs text-mist sm:text-sm">
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border border-gold-300/45 bg-gold-400/12 px-5 py-2.5 text-xs font-medium tracking-[0.14em] text-gold-200 uppercase transition hover:border-gold-200 hover:bg-gold-400/22 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
          >
            <Search aria-hidden="true" className="h-3.5 w-3.5 text-gold-300"/>
            <span>Cari Namamu</span>
          </button>
        </motion.div>
      )}
    </section>
  );
}