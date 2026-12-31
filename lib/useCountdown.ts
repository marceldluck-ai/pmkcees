"use client";

import { useEffect, useRef, useState } from "react";
import {
  calculateTimeLeft,
  NEW_YEAR_TARGET_MS,
  type TimeLeft,
} from "./countdown";

interface UseCountdownOptions {
  targetMs?: number;
  onComplete?: () => void;
}

interface UseCountdownResult {
  timeLeft: TimeLeft | null;
  isReady: boolean;
  isComplete: boolean;
}

export function useCountdown({
  targetMs = NEW_YEAR_TARGET_MS,
  onComplete,
}: UseCountdownOptions = {}): UseCountdownResult {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);
  const onCompleteRef = useRef(onComplete);
  const hasCompletedRef = useRef(false);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    hasCompletedRef.current = false;
    let timeoutId: ReturnType<typeof setTimeout>;

    const tick = () => {
      const next = calculateTimeLeft(Date.now(), targetMs);
      setTimeLeft(next);

      if (next.isComplete) {
        if (!hasCompletedRef.current) {
          hasCompletedRef.current = true;
          onCompleteRef.current?.();
        }
        return;
      }

      // Sinkronkan timer ke batas detik berikutnya agar tidak drift
      const msUntilNextSecond = next.totalMs % 1000 || 1000;
      timeoutId = setTimeout(tick, msUntilNextSecond + 15);
    };

    // Jalankan asinkron agar SSR & initial client render 100% identik
    timeoutId = setTimeout(tick, 0);

    return () => clearTimeout(timeoutId);
  }, [targetMs]);

  return {
    timeLeft,
    isReady: timeLeft !== null,
    isComplete: timeLeft?.isComplete ?? false,
  };
}