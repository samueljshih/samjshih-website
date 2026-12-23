import type { ReactNode } from "react";
import type { CoursePage } from "@/lib/courses/types";

type CourseCtaProps = {
  cta: CoursePage["cta"];
  action: ReactNode;
};

/** A teal closing band that repeats the signup. */
export function CourseCta({ cta, action }: CourseCtaProps) {
  return (
    <section id="get-access" className="px-4 pb-24 sm:px-6 md:pb-36">
      <div className="on-teal mx-auto max-w-[1280px] rounded-2xl bg-background px-6 py-14 sm:px-10 md:px-16 md:py-20">
        <h2 className="section-title section-title-sm max-w-3xl">{cta.title}</h2>
        <p className="mt-5 max-w-xl text-xl leading-relaxed text-muted-foreground">{cta.lede}</p>
        <div className="mt-9 max-w-xl">{action}</div>
      </div>
    </section>
  );
}
