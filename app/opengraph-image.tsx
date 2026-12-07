import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Kristoff Borrell, software engineer in New York City";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const portrait = await readFile(join(process.cwd(), "public/images/profile.jpg"));
  const src = `data:image/jpeg;base64,${portrait.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#efa862", color: "#1d0f0b" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 0 64px 72px", width: 640 }}>
          <div style={{ fontSize: 24, letterSpacing: 6, textTransform: "uppercase", opacity: 0.7 }}>kristoff.nyc</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 88, lineHeight: 1, letterSpacing: -2 }}>Kristoff Borrell</div>
            <div style={{ fontSize: 34, marginTop: 24, opacity: 0.85 }}>Software engineer · New York City</div>
          </div>
          <div style={{ fontSize: 24, opacity: 0.7 }}>React Native · Expo · Next.js · Firebase</div>
        </div>
        <img src={src} width={560} height={630} alt="" style={{ objectFit: "cover", objectPosition: "60% 50%" }} />
      </div>
    ),
    size,
  );
}
