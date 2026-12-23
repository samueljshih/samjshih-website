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

function WorkIndex() {
  const previewRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);

  return (
    <div
      className="relative mt-20 lg:mt-32"
      onPointerMove={(e) => {
        const area = e.currentTarget.getBoundingClientRect();
        previewRef.current?.style.setProperty("translate", `${e.clientX - area.left}px ${e.clientY - area.top}px`);
      }}
      onPointerLeave={() => setActive(null)}
    >
      <ul className="border-b border-foreground/15">
        {rest.map((project, i) => (
          <li key={project.title} className="border-t border-foreground/15">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              onPointerEnter={() => setActive(i)}
              className={`grid gap-x-8 gap-y-4 py-7 transition-opacity duration-300 lg:grid-cols-[1.2fr_1fr] lg:items-baseline lg:py-9 ${
                active !== null && active !== i ? "lg:opacity-35" : ""
              }`}
            >
              <div className="relative aspect-[2/1] overflow-hidden rounded-lg lg:hidden">
                <Image src={project.screenshot} alt="" fill sizes="100vw" className="object-cover object-top" />
              </div>
              <h3 className="font-serif text-3xl lg:text-5xl">{project.title}</h3>
              <p className="text-lg leading-relaxed text-muted-foreground">{project.description}</p>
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
            sizes="420px"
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
        <WorkIndex />
      </div>
    </section>
  );
}
