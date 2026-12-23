"use client";

import { SectionHeader } from "@/components/section-header";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import type { CoursePage } from "@/lib/courses/types";

export function CourseWorkflows({ workflows }: { workflows: CoursePage["workflows"] }) {
  const revealRef = useScrollReveal<HTMLOListElement>();
  const { bonus } = workflows;

  return (
    <section id="curriculum" className="px-4 py-24 sm:px-6 md:py-36">
      <div className="mx-auto max-w-[1280px]">
        <SectionHeader title={workflows.title} lede={workflows.lede} />

        <ol ref={revealRef} className="reveal-stagger grid gap-x-10 gap-y-10 lg:grid-cols-3">
          {workflows.items.map((item) => (
            <li key={item.title} className="border-t border-foreground/15 pt-6">
              <p className="text-base text-primary">{item.label}</p>
              <h3 className="mt-2 font-serif text-[1.75rem] leading-tight">{item.title}</h3>
              <p className="mt-3 max-w-md text-lg leading-relaxed text-muted-foreground">{item.description}</p>
            </li>
          ))}
        </ol>

        <div className="mt-14 grid gap-x-16 gap-y-4 rounded-2xl bg-secondary px-6 py-9 sm:px-10 md:mt-20 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:py-12">
          <div>
            <p className="text-base text-primary">{bonus.label}</p>
            <h3 className="mt-2 font-serif text-[2rem] leading-tight md:text-[2.5rem]">{bonus.title}</h3>
          </div>
          <div>
            <p className="text-lg leading-relaxed text-muted-foreground">{bonus.description}</p>
            <p className="mt-4 text-base font-medium">{bonus.tag}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
