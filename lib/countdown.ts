export const NEW_YEAR_TARGET_ISO = "2027-01-01T00:00:00+07:00";
export const NEW_YEAR_TARGET_MS = Date.parse(NEW_YEAR_TARGET_ISO);

export interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalMs: number;
  isComplete: boolean;
}

export function calculateTimeLeft(
  nowMs: number,
  targetMs: number = NEW_YEAR_TARGET_MS
): TimeLeft {
  const diff = targetMs - nowMs;

  if (diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      totalMs: 0,
      isComplete: true,
    };
  }

  // Gunakan Math.ceil agar hitungan 3 -> 2 -> 1 langsung bertransisi saat tepat 00:00:00 WIB
  const totalSeconds = Math.ceil(diff / 1000);

  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    totalMs: diff,
    isComplete: false,
  };
}

export function formatTimeUnit(value: number): string {
  return String(value).padStart(2, "0");
}