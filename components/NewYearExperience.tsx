"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import StarfieldBackground from "@/components/StarfieldBackground";
import AmbientClickSparks from "@/components/AmbientClickSparks";
import CelebrationCanvas from "@/components/CelebrationCanvas";
import Navbar from "@/components/Navbar";
import AudioToggle from "@/components/AudioToggle";
import Hero from "@/components/Hero";
import ChapterHighlights from "@/components/ChapterHighlights";
import GreetingCard from "@/components/GreetingCard";
import NameSearchModal from "@/components/NameSearchModal";
import Footer from "@/components/Footer";
import { NEW_YEAR_TARGET_MS } from "@/lib/countdown";
import { useCountdown } from "@/lib/useCountdown";
import FloatingLanterns from "@/components/FloatingLanterns";
import OpeningCurtain from "@/components/OpeningCurtain";
import type {
  GreetingDirectoryItem,
  PersonalGreeting,
} from "@/lib/greetings";

interface NewYearExperienceProps {
  recipient?: PersonalGreeting;
  directory?: readonly GreetingDirectoryItem[];
}

export default function NewYearExperience({
  recipient,
  directory,
}: NewYearExperienceProps) {
  const [targetMs, setTargetMs] = useState<number>(NEW_YEAR_TARGET_MS);
  const [isGreetingOpen, setIsGreetingOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const { timeLeft, isComplete } = useCountdown({ targetMs });
  const canSearch = !recipient && (directory?.length ?? 0) > 0;

  const handleSimulateFiveSeconds = () => {
    setIsGreetingOpen(false);
    setIsSearchOpen(false);
    setTargetMs(Date.now() + 5000);
  };

  const handlePreviewCelebration = () => {
    setIsGreetingOpen(false);
    setIsSearchOpen(false);
    setTargetMs(Date.now() - 1000);
  };

  const handleResetRealTarget = () => {
    setIsGreetingOpen(false);
    setIsSearchOpen(false);
    setTargetMs(NEW_YEAR_TARGET_MS);
  };

  return (
    <div className="relative flex min-h-screen flex-col">
      <OpeningCurtain />
      <StarfieldBackground />
      <FloatingLanterns />
      <AmbientClickSparks />
      <CelebrationCanvas active={isComplete} />

      {/* Bingkai Sudut Sinematik Tipis */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-4 z-10 hidden sm:block lg:inset-6"
      >
        <span className="absolute left-0 top-0 h-8 w-8 rounded-tl-xl border-l border-t border-gold-400/28" />
        <span className="absolute right-0 top-0 h-8 w-8 rounded-tr-xl border-r border-t border-gold-400/28" />
        <span className="absolute bottom-0 left-0 h-8 w-8 rounded-bl-xl border-b border-l border-gold-400/28" />
        <span className="absolute bottom-0 right-0 h-8 w-8 rounded-br-xl border-b border-r border-gold-400/28" />
      </div>

      {/* Layar Utama (Opening / Reveal) */}
      <div className="flex min-h-svh flex-col">
        <Navbar
          isCelebration={isComplete}
          rightSlot={<AudioToggle />}
          showBackToGeneral={Boolean(recipient)}
        />

        <main className="flex flex-1 flex-col">
          <Hero
            timeLeft={timeLeft}
            isComplete={isComplete}
            onOpenGreeting={() => setIsGreetingOpen(true)}
            recipient={recipient}
            onOpenSearch={canSearch ? () => setIsSearchOpen(true) : undefined}
          />

          <div className="relative z-20 flex flex-col items-center gap-4 pb-6">
            <a
              href="#refleksi"
              className="animate-float-gentle inline-flex flex-col items-center gap-1 text-[10px] font-medium tracking-[0.24em] text-mist/75 uppercase transition hover:text-gold-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
            >
              <span>Refleksi &amp; Harapan</span>
              <ChevronDown
                aria-hidden="true"
                className="h-3.5 w-3.5 text-gold-300/80"
              />
            </a>

            {process.env.NODE_ENV === "development" && (
              <div className="flex flex-wrap items-center justify-center gap-2.5 px-4">
                <button
                  type="button"
                  onClick={handleSimulateFiveSeconds}
                  className="cursor-pointer rounded-full border border-gold-400/30 bg-midnight-900/75 px-3.5 py-1.5 text-[11px] text-gold-200 transition hover:border-gold-400/70"
                >
                  Test: Simulasi 5 Detik
                </button>
                <button
                  type="button"
                  onClick={handlePreviewCelebration}
                  className="cursor-pointer rounded-full border border-gold-400/30 bg-midnight-900/75 px-3.5 py-1.5 text-[11px] text-gold-200 transition hover:border-gold-400/70"
                >
                  Test: Langsung 2027
                </button>
                {targetMs !== NEW_YEAR_TARGET_MS && (
                  <button
                    type="button"
                    onClick={handleResetRealTarget}
                    className="cursor-pointer rounded-full border border-white/15 bg-midnight-900/75 px-3.5 py-1.5 text-[11px] text-mist transition hover:text-starlight"
                  >
                    Reset WIB Asli
                  </button>
                )}
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Konten Refleksi & Harapan di Bawah Fold */}
      <ChapterHighlights
        onOpenSearch={canSearch ? () => setIsSearchOpen(true) : undefined}
        directoryCount={directory?.length ?? 0}
      />

      <Footer />

      <GreetingCard
        isOpen={isGreetingOpen}
        onClose={() => setIsGreetingOpen(false)}
        recipient={recipient}
      />

      {canSearch && (
        <NameSearchModal
          isOpen={isSearchOpen}
          onClose={() => setIsSearchOpen(false)}
          directory={directory ?? []}
        />
      )}
    </div>
  );
}