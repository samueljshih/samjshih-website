"use client";

import { useState } from "react";
import Image from "next/image";
import { PlayBadge } from "@/components/play-badge";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import type { CoursePage, CourseTestimonial } from "@/lib/courses/types";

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
            {instructor.testimonials.map((testimonial) => (
              <li key={testimonial.name}>
                <VideoCard testimonial={testimonial} />
                <p className="mt-3 text-[15px] text-muted-foreground">{testimonial.name}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** A poster with a play button; the video only loads once someone asks for it. */
function VideoCard({ testimonial: { name, video } }: { testimonial: CourseTestimonial }) {
  const [playing, setPlaying] = useState(false);
  const captionId = `${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-caption`;

  return (
    <div className="relative aspect-[9/16] overflow-hidden rounded-xl bg-black shadow-soft">
      {playing ? (
        <video
          src={video.src}
          poster={video.poster}
          autoPlay
          controls
          playsInline
          preload="metadata"
          aria-describedby={captionId}
          className="h-full w-full object-contain"
        />
      ) : (
        <button
          onClick={() => setPlaying(true)}
          aria-label={`Play ${name}'s video`}
          aria-describedby={captionId}
          className="group/video absolute inset-0 block"
        >
          <Image
            src={video.poster}
            alt=""
            fill
            sizes="(min-width: 768px) 280px, 45vw"
            className="object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover/video:scale-[1.03]"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          <span className="absolute inset-0 flex items-center justify-center">
            <PlayBadge />
          </span>
        </button>
      )}
      <p id={captionId} className="sr-only">
        {video.caption}
      </p>
    </div>
  );
}
