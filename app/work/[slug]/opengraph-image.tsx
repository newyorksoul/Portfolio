import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { projects } from "@/lib/data";

export const alt = "Partycide case study by Kristoff Borrell";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.filter((p) => p.caseStudy).map((p) => ({ slug: p.slug }));
}

export default async function OpengraphImage() {
  const chalk = await readFile(join(process.cwd(), "public/images/partycide/chalk.svg"));
  const src = `data:image/svg+xml;base64,${chalk.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#0a0a0b", color: "#efe9dd", position: "relative" }}>
        <div
          style={{
            position: "absolute",
            left: -40,
            right: -40,
            top: 70,
            height: 56,
            background: "#f4c329",
            color: "#0a0a0b",
            transform: "rotate(-3deg)",
            display: "flex",
            alignItems: "center",
            fontSize: 30,
            letterSpacing: 6,
            textTransform: "uppercase",
            whiteSpace: "nowrap",
          }}
        >
          Crime scene · Do not cross · Crime scene · Do not cross · Crime scene · Do not cross
        </div>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: 72, width: 760 }}>
          <div style={{ fontSize: 22, letterSpacing: 5, textTransform: "uppercase", opacity: 0.55 }}>Case study · kristoff.nyc</div>
          <div style={{ fontSize: 124, lineHeight: 0.9, marginTop: 18, letterSpacing: -3 }}>PARTYCIDE</div>
          <div style={{ fontSize: 36, marginTop: 24, opacity: 0.85 }}>Everyone’s invited. Not everyone’s leaving.</div>
        </div>
        <img src={src} width={320} height={320} alt="" style={{ position: "absolute", right: 48, bottom: 64 }} />
      </div>
    ),
    size,
  );
}
