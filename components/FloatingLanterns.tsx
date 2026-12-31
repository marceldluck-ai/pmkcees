interface LanternConfig {
  id: string;
  left: string;
  size: number;
  duration: number;
  delay: number;
  swayDuration: number;
  opacity: number;
}

interface BokehConfig {
  id: string;
  left: string;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
}

const LANTERNS: readonly LanternConfig[] = [
  { id: "l1", left: "7%", size: 18, duration: 24, delay: -4, swayDuration: 5.2, opacity: 0.55 },
  { id: "l2", left: "16%", size: 13, duration: 29, delay: -15, swayDuration: 6.1, opacity: 0.4 },
  { id: "l3", left: "26%", size: 22, duration: 26, delay: -9, swayDuration: 5.6, opacity: 0.48 },
  { id: "l4", left: "38%", size: 12, duration: 31, delay: -21, swayDuration: 6.4, opacity: 0.35 },
  { id: "l5", left: "51%", size: 16, duration: 27, delay: -6, swayDuration: 5.8, opacity: 0.38 },
  { id: "l6", left: "63%", size: 20, duration: 23, delay: -18, swayDuration: 5.0, opacity: 0.52 },
  { id: "l7", left: "74%", size: 14, duration: 28, delay: -11, swayDuration: 6.3, opacity: 0.44 },
  { id: "l8", left: "84%", size: 24, duration: 25, delay: -2, swayDuration: 5.4, opacity: 0.58 },
  { id: "l9", left: "92%", size: 15, duration: 30, delay: -13, swayDuration: 6.0, opacity: 0.42 },
  { id: "l10", left: "44%", size: 11, duration: 33, delay: -25, swayDuration: 6.8, opacity: 0.32 },
];

const BOKEH_ORBS: readonly BokehConfig[] = [
  { id: "b1", left: "12%", size: 90, duration: 34, delay: -8, opacity: 0.14 },
  { id: "b2", left: "32%", size: 120, duration: 38, delay: -22, opacity: 0.11 },
  { id: "b3", left: "58%", size: 75, duration: 31, delay: -14, opacity: 0.15 },
  { id: "b4", left: "79%", size: 110, duration: 36, delay: -27, opacity: 0.12 },
  { id: "b5", left: "89%", size: 68, duration: 29, delay: -5, opacity: 0.13 },
];

export default function FloatingLanterns() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden motion-reduce:hidden"
    >
      {/* Golden Bokeh Lights */}
      {BOKEH_ORBS.map((orb) => (
        <div
          key={orb.id}
          className="absolute top-0 rounded-full blur-2xl"
          style={{
            left: orb.left,
            width: `${orb.size}px`,
            height: `${orb.size}px`,
            opacity: orb.opacity,
            background:
              "radial-gradient(circle, rgba(248, 236, 209, 0.7) 0%, rgba(212, 175, 55, 0.28) 45%, rgba(212, 175, 55, 0) 75%)",
            animation: `lanternRise ${orb.duration}s linear ${orb.delay}s infinite`,
          }}
        />
      ))}

      {/* Warm Floating Sky Lanterns */}
      {LANTERNS.map((item) => (
        <div
          key={item.id}
          className="absolute top-0"
          style={{
            left: item.left,
            animation: `lanternRise ${item.duration}s linear ${item.delay}s infinite`,
          }}
        >
          <div
            style={{
              opacity: item.opacity,
              animation: `lanternSway ${item.swayDuration}s ease-in-out infinite alternate`,
            }}
          >
            <div
              className="relative rounded-t-full rounded-b-[4px]"
              style={{
                width: `${item.size}px`,
                height: `${Math.round(item.size * 1.28)}px`,
                background:
                  "radial-gradient(circle at 50% 68%, rgba(255, 244, 214, 0.95) 0%, rgba(237, 198, 108, 0.72) 48%, rgba(178, 130, 34, 0.25) 100%)",
                boxShadow:
                  "0 0 18px rgba(237, 198, 108, 0.55), 0 0 38px rgba(212, 175, 55, 0.28)",
              }}
            >
              {/* Warm Inner Flame Core */}
              <span
                className="absolute bottom-[3px] left-1/2 -translate-x-1/2 rounded-full bg-[#fff9e8]"
                style={{
                  width: `${Math.max(3, Math.round(item.size * 0.24))}px`,
                  height: `${Math.max(3, Math.round(item.size * 0.24))}px`,
                  boxShadow: "0 0 8px rgba(255, 232, 163, 0.95)",
                }}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}