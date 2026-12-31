"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

const AUDIO_SRC = "/music/ambient.mp3";
const ENTER_EVENT = "pmk:enter";
const AUDIO_UNAVAILABLE_EVENT = "pmk:audio-unavailable";

// Fade-in ~800ms (16 langkah × 50ms) agar pas dengan durasi keluar OpeningCurtain
const TARGET_VOLUME = 0.4;
const FADE_STEP = 0.025;
const FADE_INTERVAL_MS = 50;

export default function AudioToggle() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeIntervalRef = useRef<number | null>(null);
  const userMutedRef = useRef(false);
  const isStartingRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isAvailable, setIsAvailable] = useState(true);

  const clearFade = useCallback(() => {
    if (fadeIntervalRef.current !== null) {
      window.clearInterval(fadeIntervalRef.current);
      fadeIntervalRef.current = null;
    }
  }, []);

  const startFadeIn = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    clearFade();
    audio.volume = 0;

    // Di iOS Safari, audio.volume bersifat read-only (selalu 1)
    if (audio.volume >= TARGET_VOLUME) return;

    fadeIntervalRef.current = window.setInterval(() => {
      const current = audioRef.current;
      if (!current || current.paused) {
        clearFade();
        return;
      }

      const nextVolume = Math.min(TARGET_VOLUME, current.volume + FADE_STEP);
      current.volume = nextVolume;

      if (nextVolume >= TARGET_VOLUME) {
        clearFade();
      }
    }, FADE_INTERVAL_MS);
  }, [clearFade]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    let disposed = false;

    const cleanupUnlockListeners = () => {
      window.removeEventListener("click", handleFirstInteraction, true);
      window.removeEventListener("touchend", handleFirstInteraction, true);
      window.removeEventListener("keydown", handleFirstInteraction, true);
    };

    const handlePlay = () => setIsPlaying(true);

    const handlePause = () => {
      clearFade();
      setIsPlaying(false);
    };

    const handleError = () => {
      clearFade();
      cleanupUnlockListeners();
      setIsPlaying(false);
      setIsAvailable(false);
      window.dispatchEvent(new Event(AUDIO_UNAVAILABLE_EVENT));
    };

    const attemptPlay = () => {
      if (
        disposed ||
        userMutedRef.current ||
        !audio.paused ||
        isStartingRef.current
      ) {
        return;
      }

      isStartingRef.current = true;
      audio.volume = 0;

      const playPromise = audio.play();
      if (playPromise === undefined) {
        isStartingRef.current = false;
        cleanupUnlockListeners();
        startFadeIn();
        return;
      }

      playPromise
        .then(() => {
          isStartingRef.current = false;
          if (disposed || userMutedRef.current) {
            audio.pause();
            return;
          }
          cleanupUnlockListeners();
          startFadeIn();
        })
        .catch(() => {
          isStartingRef.current = false;
          // Autoplay ditahan browser; tunggu sentuhan pada tirai pembuka
        });
    };

    function handleFirstInteraction(event: Event) {
      if (disposed || userMutedRef.current) {
        cleanupUnlockListeners();
        return;
      }

      const target = event.target as HTMLElement | null;
      if (target?.closest("[data-audio-toggle], [data-audio-skip]")) {
        cleanupUnlockListeners();
        return;
      }

      attemptPlay();
    }

    const handleOpeningEnter = (event: Event) => {
      const withSound =
        (event as CustomEvent<{ withSound?: boolean }>).detail?.withSound ??
        true;

      if (!withSound) {
        userMutedRef.current = true;
        clearFade();
        cleanupUnlockListeners();
        audio.pause();
        return;
      }

      userMutedRef.current = false;
      attemptPlay();
    };

    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("error", handleError);

    window.addEventListener("click", handleFirstInteraction, true);
    window.addEventListener("touchend", handleFirstInteraction, true);
    window.addEventListener("keydown", handleFirstInteraction, true);
    window.addEventListener(ENTER_EVENT, handleOpeningEnter);

    if (audio.error) {
      handleError();
    } else {
      attemptPlay();
    }

    return () => {
      disposed = true;
      clearFade();
      cleanupUnlockListeners();
      window.removeEventListener(ENTER_EVENT, handleOpeningEnter);
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("error", handleError);
      audio.pause();
    };
  }, [clearFade, startFadeIn]);

  const handleToggle = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      userMutedRef.current = true;
      clearFade();
      audio.pause();
      return;
    }

    userMutedRef.current = false;
    isStartingRef.current = true;
    audio.volume = 0;

    const playPromise = audio.play();
    if (playPromise === undefined) {
      isStartingRef.current = false;
      startFadeIn();
      return;
    }

    playPromise
      .then(() => {
        isStartingRef.current = false;
        if (userMutedRef.current) {
          audio.pause();
          return;
        }
        startFadeIn();
      })
      .catch(() => {
        isStartingRef.current = false;
      });
  };

  return (
    <>
      <audio ref={audioRef} src={AUDIO_SRC} loop preload="auto" playsInline />

      {isAvailable && (
        <button
          type="button"
          data-audio-toggle="true"
          onClick={handleToggle}
          aria-label={isPlaying ? "Matikan musik latar" : "Nyalakan musik latar"}
          aria-pressed={isPlaying}
          className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1.5 text-[11px] font-medium tracking-[0.14em] uppercase transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 ${
            isPlaying
              ? "border-gold-300/50 bg-gold-400/12 text-gold-200 hover:border-gold-200/75"
              : "border-gold-400/25 bg-midnight-900/65 text-mist hover:border-gold-300/50 hover:text-gold-200"
          }`}
        >
          {isPlaying ? (
            <Volume2 className="h-3.5 w-3.5 text-gold-300" aria-hidden="true" />
          ) : (
            <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          <span className="hidden sm:inline">
            {isPlaying ? "Sound On" : "Sound Off"}
          </span>
        </button>
      )}
    </>
  );
}