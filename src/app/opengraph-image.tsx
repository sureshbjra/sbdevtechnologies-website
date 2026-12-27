import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = "SB Dev Technologies: custom web and mobile app development company";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const mark = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#38C6E8"/><stop offset="0.5" stop-color="#7C5CFA"/><stop offset="1" stop-color="#EC5AA8"/></linearGradient></defs><rect width="64" height="64" rx="16" fill="url(#g)"/><g transform="translate(28 32) scale(0.86) translate(-32 -32)" fill="none" stroke="#fff" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"><path d="M28 18H19.5a7 7 0 0 0 0 14h5a7 7 0 0 1 0 14H13"/><path d="M36 18v28M36 18h7.5a7 7 0 0 1 0 14H36M36 32h8.5a7 7 0 0 1 0 14H36"/></g><circle cx="52.5" cy="44" r="3" fill="#fff"/></svg>`;
const markSrc = `data:image/svg+xml;base64,${Buffer.from(mark).toString("base64")}`;

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background:
            "radial-gradient(circle at 85% 0%, rgba(124,92,250,0.55) 0%, rgba(11,11,18,0) 45%), radial-gradient(circle at 0% 100%, rgba(56,198,232,0.35) 0%, rgba(11,11,18,0) 45%), #0B0B12",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={markSrc} width={84} height={84} alt="" />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 40, fontWeight: 700, letterSpacing: -1 }}>SB Dev</div>
            <div style={{ fontSize: 18, letterSpacing: 6, color: "#A1A1B5" }}>TECHNOLOGIES</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2, maxWidth: 1000 }}>
            Custom web & mobile apps, built to grow your business
          </div>
          <div style={{ marginTop: 28, fontSize: 28, color: "#B4B4C8" }}>
            Web apps · Android & iOS · Taxi booking · GPS tracking · SaaS
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#A1A1B5" }}>{site.url.replace("https://", "")}</div>
      </div>
    ),
    size,
  );
}
