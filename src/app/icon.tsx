import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#c9762e",
          borderRadius: "50%",
        }}
      >
        <span
          style={{
            fontFamily: "serif",
            fontSize: 36,
            color: "#fbf7ef",
          }}
        >
          O
        </span>
      </div>
    ),
    { ...size }
  );
}
