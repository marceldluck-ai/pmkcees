"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Search, UserRound, X } from "lucide-react";
import type { GreetingDirectoryItem } from "@/lib/greetings";

interface NameSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  directory: readonly GreetingDirectoryItem[];
}

export default function NameSearchModal({
  isOpen,
  onClose,
  directory,
}: NameSearchModalProps) {
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion() ?? false;
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [query, setQuery] = useState("");

  const handleClose = useCallback(() => {
    setQuery("");
    onClose();
  }, [onClose]);

  const handleCloseRef = useRef(handleClose);
  useEffect(() => {
    handleCloseRef.current = handleClose;
  }, [handleClose]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        handleCloseRef.current();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 80);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const normalizedQuery = query.trim().toLowerCase().replace(/\s+/g, " ");

  const matches = useMemo(() => {
    if (!normalizedQuery) return [];
    return directory.filter((person) =>
      person.name.toLowerCase().includes(normalizedQuery)
    );
  }, [directory, normalizedQuery]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (matches.length === 1) {
      const targetSlug = matches[0].slug;
      handleClose();
      router.push(`/untuk/${targetSlug}`);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="name-search-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.01 : 0.25 }}
          onClick={handleClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-midnight-950/80 px-4 pt-16 pb-6 backdrop-blur-md sm:items-center sm:p-6"
        >
          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, scale: 0.95, y: 18 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? undefined
                : { opacity: 0, scale: 0.96, y: 12 }
            }
            transition={{
              duration: prefersReducedMotion ? 0.01 : 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
            onClick={(e) => e.stopPropagation()}
            className="glass-midnight relative w-full max-w-lg rounded-3xl p-6 text-left sm:p-8"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-gold-300/65 to-transparent"
            />

            <button
              type="button"
              onClick={handleClose}
              aria-label="Tutup pencarian nama"
              className="absolute right-5 top-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-midnight-900/70 text-mist transition hover:border-gold-400/40 hover:text-gold-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <p className="pr-10 text-[11px] font-medium tracking-[0.24em] text-gold-300 uppercase">
              Pesan Personal · PMK Cees
            </p>

            <h2
              id="name-search-title"
              className="mt-2 font-serif text-2xl font-semibold text-gold-gradient sm:text-3xl"
            >
              Temukan Ucapanmu
            </h2>

            <p className="mt-1.5 text-xs leading-relaxed text-mist sm:text-sm">
              Ketik nama depan atau panggilanmu untuk masuk ke halaman surat
              Tahun Baru 2027 pribadimu.
            </p>

            <form onSubmit={handleSubmit} className="mt-5">
              <label htmlFor="personal-name-input" className="sr-only">
                Cari nama anggota PMK Cees
              </label>
              <div className="relative flex items-center">
                <Search
                  className="pointer-events-none absolute left-4 h-4 w-4 text-gold-300/80"
                  aria-hidden="true"
                />
                <input
                  ref={inputRef}
                  id="personal-name-input"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Contoh: Andreas..."
                  autoComplete="off"
                  spellCheck={false}
                  className="w-full rounded-2xl border border-gold-400/25 bg-midnight-950/75 py-3 pl-11 pr-10 text-base text-starlight placeholder:text-mist/55 transition focus:border-gold-300/65 focus:outline-none focus:ring-2 focus:ring-gold-400/25 sm:text-sm"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      inputRef.current?.focus();
                    }}
                    aria-label="Hapus kata kunci"
                    className="absolute right-3 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-mist transition hover:text-starlight"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </form>

            {/* Hasil Pencarian */}
            <div className="mt-5 max-h-60 overflow-y-auto pr-1">
              {!normalizedQuery ? (
                <div className="rounded-2xl border border-dashed border-white/10 bg-midnight-950/40 px-4 py-6 text-center">
                  <p className="text-xs text-mist">
                    {directory.length} ucapan personal siap dibuka.
                  </p>
                  <p className="mt-1 text-[11px] text-mist/65">
                    Mulai ketik minimal 1 huruf namamu di atas.
                  </p>
                </div>
              ) : matches.length > 0 ? (
                <ul className="space-y-2" aria-label="Hasil pencarian nama">
                  {matches.map((person) => (
                    <li key={person.slug}>
                      <Link
                        href={`/untuk/${person.slug}`}
                        onClick={handleClose}
                        className="group flex items-center justify-between rounded-2xl border border-gold-400/18 bg-midnight-900/55 px-4 py-3 transition hover:border-gold-300/55 hover:bg-midnight-800/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
                      >
                        <span className="flex items-center gap-3">
                          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-gold-400/25 bg-midnight-950/70 text-gold-300">
                            <UserRound
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </span>
                          <span className="text-sm font-medium text-starlight group-hover:text-gold-200">
                            {person.name}
                          </span>
                        </span>

                        <span className="inline-flex items-center gap-1.5 text-xs text-mist transition group-hover:text-gold-300">
                          <span>Buka</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="rounded-2xl border border-white/10 bg-midnight-950/40 px-4 py-6 text-center">
                  <p className="text-sm text-starlight/85">
                    Nama &ldquo;{query.trim()}&rdquo; belum ditemukan.
                  </p>
                  <p className="mt-1 text-xs text-mist/70">
                    Coba gunakan ejaan atau nama panggilan yang lain, ya.
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}