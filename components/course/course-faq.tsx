import { ChevronDown } from "lucide-react";
import type { CoursePage } from "@/lib/courses/types";

export function CourseFaq({ faq }: { faq: CoursePage["faq"] }) {
  return (
    <section id="faq" className="px-4 py-24 sm:px-6 md:py-36">
      <div className="mx-auto grid max-w-[1280px] gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.6fr]">
        <h2 className="section-title section-title-sm">{faq.title}</h2>
        <div className="faq border-b border-foreground/15">
          {faq.items.map((item) => (
            <details key={item.question} className="faq-item group border-t border-foreground/15">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-xl font-medium [&::-webkit-details-marker]:hidden">
                {item.question}
                <ChevronDown
                  className="h-5 w-5 flex-shrink-0 text-muted-foreground transition-transform duration-300 ease-[var(--ease-out-expo)] group-open:rotate-180"
                  aria-hidden
                />
              </summary>
              <p className="max-w-2xl pb-7 text-lg leading-relaxed text-muted-foreground">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
