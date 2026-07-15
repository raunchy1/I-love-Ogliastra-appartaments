import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          backgroundImage:
            "radial-gradient(120% 100% at 15% 10%, #e7d9b8 0%, #d9b988 32%, #c9762e 78%, #a9611f 100%)",
          padding: "80px",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#fbf7ef",
            opacity: 0.85,
          }}
        >
          Bari Sardo · Ogliastra · Sardegna
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 68,
            color: "#fbf7ef",
            marginTop: 20,
            lineHeight: 1.1,
            maxWidth: 900,
          }}
        >
          I Love Ogliastra Apartments
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 26,
            color: "#fbf7ef",
            opacity: 0.9,
            marginTop: 24,
          }}
        >
          Due appartamenti indipendenti a 4 km dal mare
        </div>
      </div>
    ),
    { ...size }
  );
}
