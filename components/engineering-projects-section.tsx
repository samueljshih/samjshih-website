"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/lib/projects";

/** Each featured build sits on a color taken from its own brand. */
const FEATURED: Record<string, { background: string; color: string }> = {
  "Torchline AI": { background: "#17120f", color: "#fbf3ec" },
  "Top 25 Strategy Lab": { background: "#e9e0d3", color: "#1c2b45" },
  "Pet Meets Owner": { background: "#a51d25", color: "#fff6ea" },
  "Radiance Luxury Living": { background: "#3b372f", color: "#f5efe3" },
};

const featured = Object.keys(FEATURED).map((title) => projects.find((p) => p.title === title)!);
const rest = projects.filter((p) => !FEATURED[p.title]);
const host = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

function FeaturedPanel({ project, index }: { project: Project; index: number }) {
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className="work-panel group"
      style={{ ...FEATURED[project.title], ["--i" as string]: index }}
    >
      <div className="work-panel-text">
        <h3 className="font-serif">{project.title}</h3>
        <div className="lg:max-w-md">
          <p className="max-w-md text-lg leading-relaxed opacity-80">{project.description}</p>
          <p className="mt-4 inline-flex items-center gap-1.5 text-base font-medium">
            <span className="underline decoration-current/30 underline-offset-[6px] transition-colors group-hover:decoration-current">
              {host(project.url)}
            </span>
            <ArrowUpRight className="h-4 w-4" />
          </p>
        </div>
      </div>
      <div className="work-panel-shot">
        <Image
          src={project.screenshot}
          alt={`${project.title} website`}
          fill
          loading="eager"
          sizes="(min-width: 1024px) 1180px, 100vw"
          className="object-cover object-top"
        />
      </div>
    </a>
  );
}

/** Gap between the pointer and the hover preview. */
const PREVIEW_GAP = 24;
/** The fixed nav's height plus breathing room, so the preview never slides under it. */
const PREVIEW_TOP = 80;

/**
 * The smaller builds as screenshot cards. On desktop, hovering a card pops a
 * larger preview beside the pointer, kept inside the grid's bounds.
 */
function WorkGrid() {
  const previewRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);

  return (
    <div
      className="relative mt-20 lg:mt-28"
      onPointerMove={(e) => {
        const preview = previewRef.current;
        if (!preview) return;
        const area = e.currentTarget.getBoundingClientRect();
        const pointerX = e.clientX - area.left;
        const { offsetWidth: width, offsetHeight: height } = preview;
        // Right of the pointer when it fits, otherwise to its left.
        const right = pointerX + PREVIEW_GAP;
        const x = right + width <= area.width ? right : pointerX - PREVIEW_GAP - width;
        // Centered on the pointer, but kept between the nav and the bottom of the screen.
        const top = Math.min(Math.max(e.clientY - height / 2, PREVIEW_TOP), window.innerHeight - PREVIEW_GAP - height);
        const y = top - area.top;
        preview.style.translate = `${Math.max(0, x)}px ${y}px`;
      }}
      onPointerLeave={() => setActive(null)}
    >
      <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-16">
        {rest.map((project, i) => (
          <li key={project.title}>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              onPointerEnter={() => setActive(i)}
              className="group block"
            >
              <div className="relative aspect-[2/1] overflow-hidden rounded-xl border border-foreground/10 bg-muted shadow-soft transition-[translate,box-shadow] duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-1 group-hover:shadow-lift">
                <Image
                  src={project.screenshot}
                  alt={`${project.title} website`}
                  fill
                  sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover object-top"
                />
              </div>
              <h3 className="mt-5 font-serif text-2xl lg:text-3xl">{project.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-muted-foreground">{project.description}</p>
              <p className="mt-3 inline-flex items-center gap-1.5 text-[15px] font-medium">
                <span className="underline decoration-current/30 underline-offset-[6px] transition-colors group-hover:decoration-current">
                  {host(project.url)}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </p>
            </a>
          </li>
        ))}
      </ul>

      <div ref={previewRef} aria-hidden className="work-preview" data-show={active !== null}>
        {rest.map((project, i) => (
          <Image
            key={project.title}
            src={project.screenshot}
            alt=""
            fill
            sizes="640px"
            className={`object-cover object-top transition-opacity duration-300 ${active === i ? "opacity-100" : "opacity-0"}`}
          />
        ))}
      </div>
    </div>
  );
}

export function EngineeringProjectsSection() {
  return (
    <section id="projects" className="px-4 pt-24 pb-28 sm:px-6 md:pt-36 md:pb-40">
      <div className="mx-auto max-w-[1280px]">
        <h2 className="section-title max-w-4xl">Ideas I&apos;ve helped bring to life</h2>
        <p className="mt-6 mb-14 max-w-xl text-xl leading-relaxed text-muted-foreground md:mb-20">
          From AI platforms to polished marketing sites, built for real founders and businesses.
        </p>
        <div className="work-stack">
          {featured.map((project, i) => (
            <FeaturedPanel key={project.title} project={project} index={i} />
          ))}
        </div>
        <WorkGrid />
      </div>
    </section>
  );
}
