"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

const AUDIO_SRC = "/music/ambient.mp3";

export default function AudioToggle() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isAvailable, setIsAvailable] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  // Cek apakah file musik tersedia di public/music/ambient.mp3
  useEffect(() => {
    let isMounted = true;

    fetch(AUDIO_SRC, { method: "HEAD" })
      .then((res) => {
        if (isMounted && res.ok) {
          setIsAvailable(true);
        }
      })
      .catch(() => {
        // Biarkan tersembunyi jika file belum ditambahkan
      });

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      audio?.pause();
    };
  }, []);

  if (!isAvailable) return null;

  const handleToggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    try {
      audio.volume = 0.35;
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  return (
    <>
      <audio ref={audioRef} src={AUDIO_SRC} loop preload="none" />
      <button
        type="button"
        onClick={handleToggle}
        aria-label={isPlaying ? "Matikan musik latar" : "Putar musik latar"}
        aria-pressed={isPlaying}
        className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-gold-400/25 bg-midnight-900/65 px-3 py-1.5 text-[11px] font-medium tracking-[0.16em] text-gold-200 uppercase transition hover:border-gold-400/60 hover:bg-midnight-800/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
      >
        {isPlaying ? (
          <Volume2 className="h-3.5 w-3.5 text-gold-300" aria-hidden="true" />
        ) : (
          <VolumeX className="h-3.5 w-3.5 text-mist" aria-hidden="true" />
        )}
        <span className="hidden sm:inline">
          {isPlaying ? "Sound On" : "Sound Off"}
        </span>
      </button>
    </>
  );
}