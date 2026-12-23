"use client";

import type { CSSProperties, ReactNode } from "react";
import { SectionHeader } from "@/components/section-header";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { useScrollStory } from "@/hooks/use-scroll-story";
import type { CoursePage, CourseWorkflow } from "@/lib/courses/types";

export type StoryScreen = {
  /** App name in the window's title bar. */
  app: string;
  content: ReactNode;
};

type CourseStoryProps = {
  workflows: CoursePage["workflows"];
  /** One screen per workflow, in the same order. */
  screens: StoryScreen[];
};

type ScreenState = "before" | "active" | "after";

const stateOf = (i: number, step: number): ScreenState => (i < step ? "after" : i === step ? "active" : "before");

/**
 * "What you build": one lead travels through every workflow while the section is pinned.
 * Each screen scrubs with scroll through --t (0 to 1); see the .story rules in globals.css.
 */
export function CourseStory({ workflows, screens }: CourseStoryProps) {
  const { ref, step, pinned } = useScrollStory(workflows.items.length);

  return (
    <section id="curriculum" className="px-4 pt-24 sm:px-6 md:pt-36">
      <div className="mx-auto max-w-[1280px]">
        <SectionHeader title={workflows.title} lede={workflows.lede} />
      </div>

      {pinned ? (
        <div ref={ref} className="story mx-auto max-w-[1280px]" style={{ "--steps": workflows.items.length } as CSSProperties}>
          <div className="story-stage">
            <ol className="story-steps">
              {workflows.items.map((item, i) => (
                <li key={item.title} data-state={stateOf(i, step)} aria-current={i === step ? "step" : undefined}>
                  <StepText item={item} />
                </li>
              ))}
            </ol>

            <div className="story-side">
              <Tools tools={workflows.items[step].tools} key={step} />
              <StoryWindow app={screens[step].app}>
                {screens.map((screen, i) => (
                  <div key={screen.app + i} className="story-screen" data-state={stateOf(i, step)} aria-hidden={i !== step}>
                    {screen.content}
                  </div>
                ))}
              </StoryWindow>
              <div className="story-bars" aria-hidden>
                {workflows.items.map((item, i) => (
                  <span key={item.title} style={{ "--i": i } as CSSProperties} />
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <ol className="mx-auto grid max-w-[1280px] gap-16">
          {workflows.items.map((item, i) => (
            <li key={item.title} className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
              <StepText item={item} />
              <StoryWindow app={screens[i].app}>
                <div className="story-screen" data-state="shown">
                  {screens[i].content}
                </div>
              </StoryWindow>
            </li>
          ))}
        </ol>
      )}

      <div className="mx-auto max-w-[1280px] pb-24 md:pb-36">
        <Bonus bonus={workflows.bonus} />
      </div>
    </section>
  );
}

function StepText({ item }: { item: CourseWorkflow }) {
  return (
    <div>
      <p className="text-base text-primary">{item.label}</p>
      <h3 className="mt-2 font-serif text-[1.75rem] leading-tight lg:text-[2.1rem]">{item.title}</h3>
      <p className="mt-3 max-w-md text-lg leading-relaxed text-muted-foreground">{item.description}</p>
    </div>
  );
}

function Tools({ tools }: { tools?: string[] }) {
  if (!tools?.length) return null;
  return (
    <p className="story-tools" aria-label={`Built with ${tools.join(", ")}`}>
      {tools.map((tool, i) => (
        <span key={tool} className="contents">
          {i > 0 && <span aria-hidden className="text-muted-foreground/60">→</span>}
          <span className="rounded-full bg-secondary px-3 py-1">{tool}</span>
        </span>
      ))}
    </p>
  );
}

function StoryWindow({ app, children }: { app: string; children: ReactNode }) {
  return (
    <div className="story-window">
      <div className="flex h-11 flex-shrink-0 items-center gap-3 border-b border-border px-4">
        <span className="flex gap-1.5" aria-hidden>
          <i className="h-2.5 w-2.5 rounded-full bg-border" />
          <i className="h-2.5 w-2.5 rounded-full bg-border" />
          <i className="h-2.5 w-2.5 rounded-full bg-border" />
        </span>
        <span className="text-sm text-muted-foreground">{app}</span>
      </div>
      <div className="story-body">{children}</div>
    </div>
  );
}

function Bonus({ bonus }: { bonus: CoursePage["workflows"]["bonus"] }) {
  const revealRef = useScrollReveal();
  return (
    <div
      ref={revealRef}
      className="reveal-up mt-16 grid gap-x-16 gap-y-4 rounded-2xl bg-secondary px-6 py-9 sm:px-10 md:mt-20 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:py-12"
    >
      <div>
        <p className="text-base text-primary">{bonus.label}</p>
        <h3 className="mt-2 font-serif text-[2rem] leading-tight md:text-[2.5rem]">{bonus.title}</h3>
      </div>
      <div>
        <p className="text-lg leading-relaxed text-muted-foreground">{bonus.description}</p>
        <p className="mt-4 text-base font-medium">{bonus.tag}</p>
      </div>
    </div>
  );
}
