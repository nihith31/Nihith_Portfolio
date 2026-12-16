import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { getCaseStudy, getCaseStudySlugs } from "@/lib/content";
import { site } from "@/lib/site";

export const alt = "Case study";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return getCaseStudySlugs().map((slug) => ({ slug }));
}

/** next/og cannot reach next/font, so the display face is loaded from disk. */
const serif = fs.readFileSync(
  path.join(process.cwd(), "assets", "fonts", "InstrumentSerif-Regular.ttf"),
);

export default async function CaseStudyOgImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);

  const eyebrow = cs ? `${cs.project} · ${cs.discipline}` : site.role;
  const title = cs?.title ?? site.name;

  // Long titles need a smaller face or they overflow the 1200x630 frame.
  const fontSize = title.length > 46 ? 76 : title.length > 30 ? 92 : 108;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0e0e14",
          padding: "72px 80px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 20,
              height: 20,
              borderRadius: 999,
              background: "#a5b4fc",
            }}
          />
          <div
            style={{
              fontSize: 24,
              letterSpacing: 6,
              textTransform: "uppercase",
              color: "#a5b4fc",
            }}
          >
            {eyebrow}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontFamily: "Instrument Serif",
              fontSize,
              lineHeight: 1.04,
              letterSpacing: -2,
              color: "#e8e8f0",
            }}
          >
            {title}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 24,
            color: "#6b6b7c",
          }}
        >
          <div style={{ display: "flex" }}>{site.name}</div>
          <div style={{ display: "flex" }}>nihithkonakalla.vercel.app</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Instrument Serif", data: serif, style: "normal", weight: 400 },
      ],
    },
  );
}
