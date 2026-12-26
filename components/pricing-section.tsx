import { ShieldCheck } from "lucide-react";
import { SectionHeader } from "@/components/section-header";
import { BookCallButton } from "@/components/book-call-button";

const promises = [
  "Fixed price. The quote is the price, no surprise invoices.",
  "You own everything: code, domain and accounts in your name.",
  "Don't love your Blueprint prototype? Full refund.",
];

export function PricingSection() {
  return (
    <section id="pricing" className="px-4 py-24 sm:px-6 md:py-36">
      <div className="mx-auto max-w-[1280px]">
        <SectionHeader
          title="See your idea before you commit."
          lede="Start with a Blueprint: a 1-week clickable prototype of the key screens. If you build with me, it is 100% credited to the build. If you don't love it, you get a full refund."
        />

        <div className="border-t border-foreground/20 pt-7">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-5 w-5 text-primary" strokeWidth={1.75} />
            <p className="font-medium">My promises</p>
          </div>
          <ul className="mt-4 grid gap-3 md:grid-cols-3">
            {promises.map((promise) => (
              <li key={promise} className="text-[15px] leading-relaxed text-muted-foreground">
                {promise}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-14 flex flex-col items-start gap-4">
          <BookCallButton label="Book a free 20-minute intro call" />
          <p className="text-sm text-muted-foreground">
            20 minutes on your idea, who it is for, and whether a Blueprint makes sense. No pitch, no pressure.
          </p>
        </div>
      </div>
    </section>
  );
}
