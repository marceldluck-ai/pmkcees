import { ImageResponse } from "next/og";

export const alt = "New Year 2027 — PMK Cees";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background:
            "radial-gradient(ellipse 80% 70% at 50% 15%, #182952 0%, #070d1f 58%, #030712 100%)",
          color: "#f4f6fb",
          padding: "64px",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: "28px",
            border: "1px solid rgba(212, 175, 55, 0.32)",
            borderRadius: "28px",
            display: "flex",
          }}
        />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          <span
            style={{
              fontSize: 22,
              letterSpacing: "0.32em",
              textTransform: "uppercase",
              color: "#edd49b",
              marginBottom: 24,
            }}
          >
            PMK CEES
          </span>

          <span
            style={{
              fontSize: 76,
              fontWeight: 600,
              letterSpacing: "-0.02em",
              color: "#f8ecd1",
              lineHeight: 1.1,
            }}
          >
            HAPPY NEW YEAR 2027
          </span>

          <div
            style={{
              width: 120,
              height: 2,
              background: "rgba(212, 175, 55, 0.65)",
              marginTop: 34,
              marginBottom: 30,
              display: "flex",
            }}
          />

          <span
            style={{
              fontSize: 32,
              fontStyle: "italic",
              color: "#d4af37",
            }}
          >
            &ldquo;One in Faith, United in Love.&rdquo;
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}