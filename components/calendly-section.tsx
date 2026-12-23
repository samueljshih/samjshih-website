"use client";

import { useEffect } from "react";
import { Check } from "lucide-react";
import { SectionHeader } from "@/components/section-header";

const CALENDLY_SCRIPT = "https://assets.calendly.com/assets/external/widget.js";
const CALENDLY_URL =
  "https://calendly.com/samuels-shih/20min?hide_gdpr_banner=1&background_color=fffefb&text_color=14323c&primary_color=1a677b";

const outcomes = ["What to build first", "An honest time and cost estimate", "Whether a Blueprint makes sense"];

export function CalendlySection() {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = CALENDLY_SCRIPT;
    script.async = true;
    document.head.appendChild(script);
    return () => {
      script.remove();
    };
  }, []);

  return (
    <section id="calendly" className="px-4 py-24 sm:px-6 md:py-36">
      <div className="mx-auto max-w-[1280px]">
        <SectionHeader
          title="Bring your idea. Let's map it out."
          lede="In 20 minutes, you'll know what to build first, roughly what it costs and how long it takes to go live. No pitch, no pressure."
        />

        <ul className="-mt-4 mb-12 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-8">
          {outcomes.map((item) => (
            <li key={item} className="flex items-center gap-2 text-base">
              <Check className="h-4 w-4 text-primary" strokeWidth={2} />
              {item}
            </li>
          ))}
        </ul>

        <div className="overflow-hidden rounded-2xl border border-border bg-card">
          <div className="calendly-inline-widget" data-url={CALENDLY_URL} />
        </div>

        <p className="mt-6 text-base text-muted-foreground">
          Can&apos;t find a time?{" "}
          <a
            href="mailto:samjshih@gmail.com"
            className="font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground"
          >
            Email me
          </a>{" "}
          and I&apos;ll work around your schedule.
        </p>
      </div>
    </section>
  );
}
