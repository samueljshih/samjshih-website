"use client";

import Image from "next/image";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import type { CoursePage } from "@/lib/courses/types";

export function CourseInstructor({ instructor }: { instructor: CoursePage["instructor"] }) {
  const revealRef = useScrollReveal();

  return (
    <section id="instructor" className="px-4 py-24 sm:px-6 md:py-36">
      <div
        ref={revealRef}
        className="reveal-up mx-auto grid max-w-[1280px] gap-12 md:grid-cols-[1fr_1.2fr] lg:gap-24"
      >
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted">
          <Image
            src={instructor.photo}
            alt={instructor.name}
            fill
            sizes="(min-width: 768px) 560px, 100vw"
            className="object-cover object-top"
          />
        </div>

        <div className="md:self-center">
          <h2 className="section-title section-title-sm">Meet your guide</h2>
          <p className="mt-6 text-lg">
            <span className="font-medium">{instructor.name}</span>
            <span className="text-muted-foreground">, {instructor.role}</span>
          </p>
          {instructor.bio.map((paragraph) => (
            <p key={paragraph} className="mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">
              {paragraph}
            </p>
          ))}

          <h3 className="mt-12 text-lg font-medium">{instructor.testimonialsTitle}</h3>
          <ul className="mt-5 grid max-w-xl grid-cols-2 gap-4">
            {instructor.testimonials.map(({ name, video }) => (
              <li key={name}>
                <div className="aspect-[9/16] overflow-hidden rounded-xl bg-muted shadow-soft">
                  <video
                    src={video.src}
                    controls
                    preload="metadata"
                    playsInline
                    aria-describedby={`${slug(name)}-caption`}
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-3 text-[15px] text-muted-foreground">{name}</p>
                <p id={`${slug(name)}-caption`} className="sr-only">
                  {video.caption}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-");
