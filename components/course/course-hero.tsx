import type { ReactNode } from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import type { CoursePage } from "@/lib/courses/types";

type CourseHeroProps = {
  hero: CoursePage["hero"];
  /** The signup or checkout control: a free course takes an email, a paid one could link to checkout. */
  action: ReactNode;
};

export function CourseHero({ hero, action }: CourseHeroProps) {
  const { byline, headline } = hero;

  return (
    <section className="px-4 pt-24 pb-20 sm:px-6 md:pt-32 md:pb-28">
      <div className="course-hero mx-auto max-w-[1280px]">
        <div className="[grid-area:copy]">
          <div className="flex items-center gap-4">
            <Image
              src={byline.photo}
              alt=""
              width={128}
              height={128}
              priority
              className="h-14 w-14 flex-shrink-0 rounded-full object-cover lg:h-16 lg:w-16"
            />
            <p className="leading-snug">
              <span className="font-serif text-xl lg:text-2xl">{byline.name}</span>
              <span className="mt-0.5 block text-[15px] text-muted-foreground">{byline.meta}</span>
            </p>
          </div>
          <h1 className="course-title font-serif">
            {headline.lead} <span className="hero-fill">{headline.fill}</span>
          </h1>
          <p className="mt-6 max-w-xl text-xl leading-relaxed text-muted-foreground text-pretty">{hero.subheadline}</p>
        </div>

        <div className="course-frame [grid-area:video] lg:self-center">
          <div className="aspect-video overflow-hidden rounded-2xl bg-muted shadow-lift">
            <video
              src={hero.video.src}
              poster={hero.video.poster}
              autoPlay
              loop
              muted
              playsInline
              controls
              preload="metadata"
              aria-label={hero.video.caption}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="course-card rounded-2xl border border-border bg-card p-6 shadow-soft [grid-area:card] sm:p-8 lg:max-w-xl">
          <p className="text-sm font-medium text-muted-foreground">Included free</p>
          <ul className="mt-3 mb-6 space-y-2">
            {hero.included.map((item) => (
              <li key={item} className="flex items-center gap-2 text-base">
                <Check className="h-4 w-4 flex-shrink-0 text-primary" strokeWidth={2} />
                {item}
              </li>
            ))}
          </ul>
          {action}
          <p className="mt-4 text-sm text-muted-foreground">{hero.note}</p>
        </div>
      </div>
    </section>
  );
}
