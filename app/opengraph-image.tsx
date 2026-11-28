import { ImageResponse } from "next/og";
export const alt = "VisitBurundi — Explore Burundi from lake to highlands.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function OpenGraph() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        background: "#f4f0e6",
        color: "#123d25",
        padding: 70,
      }}
    >
      <div style={{ display: "flex", fontSize: 30 }}>
        VisitBurundi · Preview edition
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 86,
          fontFamily: "serif",
          maxWidth: 1000,
        }}
      >
        Explore Burundi from lake to highlands.
      </div>
      <div style={{ display: "flex", fontSize: 24, color: "#256779" }}>
        Lake shores. Living traditions. Highland horizons.
      </div>
    </div>,
    size,
  );
}
