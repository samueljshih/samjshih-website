"use client";

import { ArrowUpRight } from "lucide-react";
import { BrowserChrome } from "@/components/browser-frame";
import { useAutoplayInView } from "@/hooks/use-autoplay-in-view";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { CAREER_WORLD_URL } from "@/lib/career-world";

/** A wide window on a high-density screen. The second form is for older Safari. */
const RETINA_DESKTOP =
  "(min-width: 1024px) and (min-resolution: 1.5dppx), (min-width: 1024px) and (-webkit-min-device-pixel-ratio: 1.5)";

/**
 * The same clip at three widths; the browser takes the first one whose media query matches.
 * The clip is shown up to 1052 points wide, so a Retina laptop needs close to 2000 pixels to look sharp.
 */
const CLIP_SOURCES = [
  { src: "/career-world/loop-1920.mp4", media: RETINA_DESKTOP },
  { src: "/career-world/loop-1280.mp4", media: "(min-width: 640px)" },
  { src: "/career-world/loop-960.mp4", media: undefined },
];

export function CareerWorldSection({ embedded = false }: { embedded?: boolean }) {
  const revealRef = useScrollReveal();
  const videoRef = useAutoplayInView();

  const content = (
    <div
      ref={revealRef}
      className={`reveal-up mx-auto max-w-[1280px] ${embedded ? "mt-20 md:mt-28" : ""}`}
    >
      <div className="grid gap-x-16 gap-y-6 lg:grid-cols-[1.35fr_1fr] lg:items-end">
        <div>
          {embedded ? (
            <h3 className="section-title section-title-sm">
              My career, as a world you can walk through
            </h3>
          ) : (
            <h2 className="section-title">
              My career, as a world you can walk through
            </h2>
          )}
        </div>
        <div className="max-w-xl lg:pb-2">
          <p className="text-xl leading-relaxed text-muted-foreground text-pretty">
            I built my resume as a small 3D world. Walk from UC Irvine to today, catch a car, a plane and a cable
            car along the way, and see what I learned at each stop.
          </p>
          <a
            href={CAREER_WORLD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-7 inline-flex h-14 items-center justify-center gap-2 rounded-full bg-foreground px-8 text-lg font-medium text-background shadow-soft transition-colors duration-200 hover:bg-foreground/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
          >
            Play it
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>

      {/* The button above is the accessible link; this one makes the preview clickable too. */}
      <a
        href={CAREER_WORLD_URL}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
        aria-hidden
        className="mt-12 block rounded-2xl shadow-soft transition-[transform,box-shadow] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:shadow-lift lg:mt-16"
      >
        <BrowserChrome url={CAREER_WORLD_URL} className="rounded-2xl">
          <video
            ref={videoRef}
            muted
            loop
            playsInline
            preload="none"
            poster="/career-world/poster.jpg"
            className="h-full w-full object-cover"
          >
            {CLIP_SOURCES.map(({ src, media }) => (
              <source key={src} src={src} type="video/mp4" media={media} />
            ))}
          </video>
        </BrowserChrome>
      </a>
    </div>
  );

  if (embedded) {
    return <div id="career-world">{content}</div>;
  }

  return (
    <section id="career-world" className="px-4 py-24 sm:px-6 md:py-36">
      {content}
    </section>
  );
}
