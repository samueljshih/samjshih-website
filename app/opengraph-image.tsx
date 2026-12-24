import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SAM_HEADSHOT } from "@/lib/headshot";

export const alt = "Sam Shih - You have the idea. I'll turn it into a product.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Link preview for LinkedIn, iMessage, Slack, etc. Mirrors the hero.
export default async function OpengraphImage() {
  const root = process.cwd();
  const [serif, serifItalic, sans, headshot] = await Promise.all([
    readFile(join(root, "app/fonts/Newsreader-Medium.ttf")),
    readFile(join(root, "app/fonts/Newsreader-MediumItalic.ttf")),
    readFile(join(root, "node_modules/geist/dist/fonts/geist-sans/Geist-Regular.ttf")),
    readFile(join(root, "public", SAM_HEADSHOT)),
  ]);
  const headshotSrc = `data:image/jpeg;base64,${headshot.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 88px",
          background: "#1a677b",
          color: "#f4efe3",
          fontFamily: "Geist",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 680 }}>
          <div style={{ fontSize: 30, color: "#dbe8ea" }}>Sam Shih · Product engineer for founders</div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 28, fontFamily: "Newsreader", fontWeight: 500, fontSize: 60, letterSpacing: -1.2, lineHeight: 1.12 }}>
            <span>You have the idea.</span>
            <span style={{ display: "flex" }}>
              <span>I&apos;ll turn it into a</span>
              <span style={{ marginLeft: 18, fontStyle: "italic", color: "#f3e2c0" }}>product</span>
              <span>.</span>
            </span>
          </div>
          <div style={{ marginTop: 40, fontSize: 28, color: "#dbe8ea" }}>samjshih.com</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={headshotSrc}
          width={320}
          height={320}
          style={{ borderRadius: 9999, border: "10px solid #f4efe3", boxShadow: "0 24px 64px rgba(6,34,43,0.35)" }}
          alt=""
        />
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Newsreader", data: serif, style: "normal", weight: 500 },
        { name: "Newsreader", data: serifItalic, style: "italic", weight: 500 },
        { name: "Geist", data: sans, style: "normal", weight: 400 },
      ],
    },
  );
}
