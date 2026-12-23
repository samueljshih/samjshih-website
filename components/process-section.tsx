"use client";

import { SectionHeader } from "@/components/section-header";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const steps = [
  {
    title: "Free product call",
    description: "20 minutes on your idea, who it's for, and an honest range for time and cost.",
  },
  {
    title: "Blueprint (week 1)",
    description: "A written scope, a clickable prototype of the key screens and a fixed price.",
  },
  {
    title: "Build (6 to 8 weeks)",
    description: "I design and build it end to end. You get a weekly demo and a live preview link.",
  },
  {
    title: "Launch & grow",
    description: "We ship to real users. 30 days of fixes included, then care or new features monthly.",
  },
];

export function ProcessSection() {
  const revealRef = useScrollReveal<HTMLOListElement>();

  return (
    <section id="process" className="px-4 py-24 sm:px-6 md:py-36">
      <div className="mx-auto max-w-[1280px]">
        <SectionHeader
          title="A clear path from idea to launch"
          lede="No technical background needed. You bring the vision, I handle the rest and keep you in the loop."
        />
        <ol ref={revealRef} className="path-line grid gap-x-10 gap-y-12 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className="path-step" style={{ transitionDelay: `${0.25 + i * 0.3}s` }}>
              <span className="path-dot" aria-hidden />
              <h3 className="font-serif text-[1.75rem] leading-tight">{step.title}</h3>
              <p className="mt-3 max-w-sm text-lg leading-relaxed text-muted-foreground">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
