import type { ReactNode } from "react";
import { Check } from "lucide-react";
import type { CoursePage } from "@/lib/courses/types";

type CourseHeroProps = {
  hero: CoursePage["hero"];
  /** The signup or checkout control: a free course takes an email, a paid one could link to checkout. */
  action: ReactNode;
};

export function CourseHero({ hero, action }: CourseHeroProps) {
  return (
    <section className="px-4 pt-28 pb-20 sm:px-6 md:pt-36 md:pb-28">
      <div className="course-hero mx-auto max-w-[1280px]">
        <div className="[grid-area:copy]">
          <p className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-1.5 text-sm font-medium">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden />
            {hero.badge}
          </p>
          <h1 className="section-title section-title-sm mt-6">{hero.headline}</h1>
          <p className="mt-6 max-w-xl text-xl leading-relaxed text-muted-foreground text-pretty">{hero.subheadline}</p>
        </div>

        <div className="[grid-area:video] lg:self-center">
          <div className="aspect-video overflow-hidden rounded-2xl bg-muted shadow-lift">
            <video
              src={hero.video.src}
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

        <div className="rounded-2xl border border-border bg-card p-6 shadow-soft [grid-area:card] sm:p-8 lg:max-w-xl">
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
