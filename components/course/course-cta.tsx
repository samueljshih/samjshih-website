import type { CSSProperties, ReactNode } from "react";
import { WAVES } from "@/components/sunrise-scene";
import type { CoursePage } from "@/lib/courses/types";

type CourseCtaProps = {
  cta: CoursePage["cta"];
  action: ReactNode;
};

/** A teal closing band that repeats the signup, over the homepage's waves. */
export function CourseCta({ cta, action }: CourseCtaProps) {
  return (
    <section id="get-access" className="px-4 pb-24 sm:px-6 md:pb-36">
      <div className="on-teal relative mx-auto max-w-[1280px] overflow-hidden rounded-2xl bg-background px-6 pt-14 pb-40 sm:px-10 md:px-16 md:pt-20 md:pb-44">
        <div className="relative z-[1]">
          <h2 className="section-title section-title-sm max-w-3xl">{cta.title}</h2>
          <p className="mt-5 max-w-xl text-xl leading-relaxed text-muted-foreground">{cta.lede}</p>
          <div className="mt-9 max-w-xl">{action}</div>
        </div>
        <div className="course-sea" aria-hidden>
          {WAVES.map((wave, i) => (
            <div key={wave.color} style={{ color: wave.color, height: `${8 - i * 2}rem` } as CSSProperties}>
              <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
                <path d={wave.d} fill="currentColor" />
              </svg>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
