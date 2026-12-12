import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

export const alt = "Somnath Chattaraj — Software engineer in Kolkata, India";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#faf8f4",
          color: "#241b2b",
          padding: "76px 86px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", color: "#5b318b", fontSize: 38, fontWeight: 700 }}>
          SC.
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 126, letterSpacing: -7, lineHeight: 0.89 }}>
          <span>Somnath</span>
          <span style={{ color: "#5b318b" }}>Chattaraj</span>
        </div>
        <div style={{ display: "flex", fontSize: 29 }}>
          {profile.role} · {profile.location}
        </div>
      </div>
    ),
    size,
  );
}
