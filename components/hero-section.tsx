"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { BookCallButton } from "@/components/book-call-button";
import { SunriseScene } from "@/components/sunrise-scene";
import { SAM_HEADSHOT } from "@/lib/headshot";

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (n: number) => (n < 0.5 ? 4 * n * n * n : 1 - Math.pow(-2 * n + 2, 3) / 2);
const between = (p: number, from: number, to: number) => clamp((p - from) / (to - from));

/** Pencil strokes, in the order they get drawn. */
const STROKES = [
  "M44 62 C150 54 260 50 372 44",
  "M52 54 C56 260 60 480 66 736",
  "M366 36 C368 250 372 480 380 716",
  "M58 728 C160 724 270 716 388 706",
  "M88 116 C130 112 170 110 206 108",
  "M88 146 C112 144 140 142 166 142",
  "M84 188 H330 M90 180 V332 M324 180 V328 M84 326 C160 322 250 320 332 318",
  "M118 226 C150 222 184 220 216 220 M118 260 C170 256 220 254 266 252",
  "M94 384 H142 V432 H94Z M160 392 C210 388 250 386 298 384 M160 414 C190 412 220 410 254 410",
  "M96 456 H144 V504 H96Z M162 464 C210 460 250 458 300 456 M162 486 C190 484 220 482 256 482",
  "M98 528 H146 V576 H98Z M164 536 C210 532 250 530 302 528 M164 558 C190 556 220 554 258 554",
  "M98 622 C180 618 260 616 344 612 V666 C260 670 180 674 100 676Z M178 648 C210 644 240 642 268 642",
];

function AppScreen() {
  return (
    <div className="app-ui" aria-hidden>
      <span className="app-island" />
      <div className="app-card">
        <span className="app-check">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6.5 12.5l3.6 3.6 7.4-8" />
          </svg>
        </span>
        <strong>You&rsquo;re live.</strong>
        <span className="app-sub">Your app is ready</span>
        <span className="app-button">Open app</span>
      </div>
    </div>
  );
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current!;
    const stage = stageRef.current!;
    const screen = screenRef.current!;
    const set = (name: string, value: string) => section.style.setProperty(name, value);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let box = { x: 0, y: 0, w: 0, h: 0, W: 0, H: 0 };
    let frame = 0;

    // Layout position, so the entrance animation doesn't affect the numbers.
    const measure = () => {
      let x = 0;
      let y = 0;
      let el: HTMLElement | null = screen;
      while (el && el !== stage) {
        x += el.offsetLeft + (el === screen ? 0 : el.clientLeft);
        y += el.offsetTop + (el === screen ? 0 : el.clientTop);
        el = el.offsetParent as HTMLElement | null;
      }
      box = { x, y, w: screen.offsetWidth, h: screen.offsetHeight, W: stage.clientWidth, H: stage.clientHeight };
      set("--sx", `${box.x}px`);
      set("--sy", `${box.y}px`);
      set("--sw", `${box.w}px`);
      set("--sh", `${box.h}px`);
      set("--stage-w", `${box.W}px`);
      set("--stage-h", `${box.H}px`);
      update();
    };

    const update = () => {
      frame = 0;
      const travel = section.offsetHeight - stage.offsetHeight;
      const p = reduced.matches || travel <= 0 ? 0 : clamp((window.scrollY - section.offsetTop) / travel);
      const open = ease(between(p, 0.04, 0.6));
      const keep = 1 - open;
      const { x, y, w, h, W, H } = box;
      set(
        "--clip",
        `inset(${y * keep}px ${(W - x - w) * keep}px ${(H - y - h) * keep}px ${x * keep}px round ${w * 0.125 * keep}px)`,
      );
      set("--ui", String(1 - between(p, 0.04, 0.2)));
      set("--copy", String(1 - between(p, 0.1, 0.34)));
      set("--live", String(ease(between(p, 0.46, 0.7))));
      set("--sun", String(1 + open * (W > 1023 ? 1.5 : 1.2)));
      set("--fall", `${W > 1023 ? open * H * 0.2 : 0}px`);
      set("--drift", String(p));
      const isOpen = p > 0.001;
      section.dataset.open = String(isOpen);
      // Once the hero has opened, the entrance stays finished: scrolling back up must not replay it.
      if (isOpen) section.dataset.settled = "true";
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    observer.observe(screen);
    window.addEventListener("scroll", onScroll, { passive: true });
    reduced.addEventListener("change", measure);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      reduced.removeEventListener("change", measure);
    };
  }, []);

  return (
    <section id="hero" ref={sectionRef} className="hero" data-open="false">
      <div ref={stageRef} className="hero-stage">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="flex items-center gap-4 lg:gap-6">
              <Image
                src={SAM_HEADSHOT}
                alt="Sam Shih"
                width={320}
                height={320}
                priority
                className="hero-portrait"
              />
              <p className="text-base leading-snug lg:text-xl">
                <span className="font-serif text-2xl lg:text-[2rem]">Sam Shih</span>
                <span className="mt-1 block text-muted-foreground">Product engineer for founders</span>
              </p>
            </div>

            <h1 className="hero-title font-serif">
              You have the idea. <br className="hidden md:block" />
              <span className="hero-fill">
                I&apos;ll turn it <br className="hidden lg:block" />
                into a product.
              </span>
            </h1>

            <p className="hero-lede">
              I design and build MVPs, web apps and AI-powered tools end to end, so you can launch, get real users and
              grow without hiring a team.
            </p>

            <div className="mt-6 flex items-center gap-6 lg:mt-[min(2.5rem,3.5svh)] lg:gap-8">
              <BookCallButton label="Get your free build estimate" className="max-sm:h-13 max-sm:px-6 max-sm:text-base" />
              <a
                href="#projects"
                className="hidden text-lg font-medium underline decoration-foreground/25 underline-offset-[6px] transition-colors hover:decoration-foreground sm:inline"
              >
                See my work
              </a>
            </div>
          </div>

          <div className="hero-art" role="img" aria-label="A paper sketch becomes a wireframe, then a finished app that says You're live">
            <div className="art-paper">
              <svg viewBox="0 0 424 784" fill="none" stroke="#2c4e58" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
                {STROKES.map((d, i) => (
                  <path key={d} d={d} pathLength={1} style={{ animationDelay: `${0.25 + i * 0.1}s` }} />
                ))}
              </svg>
            </div>
            <div className="art-wire">
              <svg viewBox="0 0 716 1226" fill="none" stroke="#d3e6ea" strokeWidth="5" strokeLinecap="round">
                <path d="M62 150H244M62 202H188" />
                <rect x="50" y="270" width="616" height="286" rx="26" />
                <path d="M54 276L662 550M54 550L662 276" opacity=".45" />
                {[618, 750, 882].map((y) => (
                  <g key={y}>
                    <rect x="50" y={y} width="72" height="72" rx="14" />
                    <path d={`M166 ${y + 20}H610M166 ${y + 60}H470`} />
                  </g>
                ))}
                <rect x="50" y="1046" width="616" height="104" rx="30" />
                <path d="M232 1098H484" />
              </svg>
            </div>
            <div className="art-phone">
              <div ref={screenRef} className="art-screen">
                <div className="art-window">
                  <SunriseScene />
                </div>
                <AppScreen />
              </div>
            </div>
          </div>
        </div>

        {/* The phone's screen, opening up to fill the page as you scroll. */}
        <div className="hero-open" aria-hidden>
          <SunriseScene />
          <div className="hero-open-ui">
            <AppScreen />
          </div>
          <div className="hero-live">
            <p className="font-serif">You&rsquo;re live.</p>
            <p>Fixed price. You own everything.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
