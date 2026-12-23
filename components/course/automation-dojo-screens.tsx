import type { CSSProperties, ReactNode } from "react";
import { Check, Sparkles } from "lucide-react";
import type { StoryScreen } from "@/components/course/course-story";

/**
 * Fades in (or, with `wipe`, writes itself left to right) while the screen's
 * progress --t moves from `from` to `to`. All scrubbing happens in CSS.
 */
function At({
  from,
  to,
  wipe = false,
  className = "",
  children,
}: {
  from: number;
  to: number;
  wipe?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`${wipe ? "at-wipe" : "at"} ${className}`} style={{ "--a": from, "--b": to } as CSSProperties}>
      {children}
    </div>
  );
}

function Tag({ children, tone = "muted" }: { children: ReactNode; tone?: "hot" | "muted" }) {
  return (
    <span
      className={`flex-shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${
        tone === "hot" ? "bg-[#e07a4f]/15 text-[#b4532b]" : "bg-secondary text-muted-foreground"
      }`}
    >
      {children}
    </span>
  );
}

function Lead({ name, business, children }: { name: string; business: string; children: ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-secondary font-serif text-base">
        {name[0]}
      </span>
      <p className="min-w-0 flex-1 leading-tight">
        <span className="block truncate font-medium">{name}</span>
        <span className="block truncate text-sm text-muted-foreground">{business}</span>
      </p>
      {children}
    </div>
  );
}

const LeadTracker = (
  <div className="flex h-full flex-col gap-3">
    <At from={0} to={0.15} className="self-start">
      <p className="rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
        New form response · Maria Lopez
      </p>
    </At>
    <At from={0.12} to={0.32}>
      <div className="rounded-xl border border-primary/25 bg-secondary/60 p-4">
        <Lead name="Maria Lopez" business="Lopez Bakery">
          <At from={0.85} to={1}>
            <Tag tone="hot">Hot</Tag>
          </At>
        </Lead>
        <At from={0.32} to={0.42} className="mt-3">
          <p className="flex items-center gap-1.5 text-xs font-medium text-primary">
            <Sparkles className="h-3.5 w-3.5" aria-hidden /> ChatGPT summary
          </p>
        </At>
        <At from={0.42} to={0.62} wipe className="mt-1.5 text-[15px] leading-snug">
          Wants online ordering live before the holidays.
        </At>
        <At from={0.62} to={0.82} wipe className="text-[15px] leading-snug">
          Ready to talk this week.
        </At>
      </div>
    </At>
    <div className="rounded-xl border border-border p-4 opacity-70">
      <Lead name="Jordan Kim" business="Kim Physio">
        <Tag>Warm</Tag>
      </Lead>
      <p className="mt-2 text-[15px] leading-snug text-muted-foreground">Wants more new patients from Google.</p>
    </div>
    <div className="rounded-xl border border-border p-4 opacity-45 max-sm:hidden">
      <Lead name="Dee Carter" business="Carter Roofing">
        <Tag>Follow up</Tag>
      </Lead>
    </div>
  </div>
);

const InstantResponder = (
  <div className="flex h-full flex-col text-[14px] leading-relaxed sm:text-[15px]">
    <At from={0} to={0.1} className="story-short-hide border-b border-border pb-2 text-muted-foreground">
      To <span className="text-foreground">maria@lopezbakery.com</span>
    </At>
    <At from={0.05} to={0.15} className="border-b border-border py-2 font-medium">
      Online orders for Lopez Bakery
    </At>
    <div className="space-y-2.5 pt-3 sm:space-y-3 sm:pt-4">
      <At from={0.15} to={0.25} wipe>
        Hi Maria,
      </At>
      <At from={0.25} to={0.5} wipe>
        Thanks for reaching out. Online ordering before the holidays is very doable.
      </At>
      <At from={0.5} to={0.62} wipe>
        Pick a time that works for you:
      </At>
      <At from={0.62} to={0.7}>
        <span className="inline-block rounded-full border border-primary/40 px-4 py-1.5 text-sm font-medium text-primary">
          Book a 15 minute call
        </span>
      </At>
      <At from={0.7} to={0.78} wipe>
        Sam
      </At>
    </div>
    <At from={0.85} to={0.95} className="mt-auto pt-4">
      <p className="flex items-center gap-2 rounded-xl bg-secondary px-4 py-3 text-sm">
        <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <Check className="h-3 w-3" strokeWidth={3} />
        </span>
        Sent automatically, 41 seconds after her form came in
      </p>
    </At>
  </div>
);

const DIGEST = [
  { name: "Maria Lopez", business: "Lopez Bakery", tag: "Hot", hot: true },
  { name: "Jordan Kim", business: "Kim Physio", tag: "Warm", hot: false },
  { name: "Dee Carter", business: "Carter Roofing", tag: "Follow up", hot: false },
];

const DailyDigest = (
  <div className="flex h-full flex-col">
    <At from={0} to={0.1}>
      <p className="font-serif text-2xl leading-tight">Good morning, Sam</p>
      <p className="mt-1 text-sm text-muted-foreground">3 new leads yesterday</p>
    </At>
    <div className="mt-4 space-y-2.5">
      {DIGEST.map((lead, i) => (
        <At key={lead.name} from={0.1 + i * 0.1} to={0.2 + i * 0.1}>
          <Lead name={lead.name} business={lead.business}>
            <Tag tone={lead.hot ? "hot" : "muted"}>{lead.tag}</Tag>
          </Lead>
        </At>
      ))}
    </div>
    <At from={0.5} to={0.6} className="mt-5">
      <div className="rounded-xl bg-secondary p-4">
        <p className="flex items-center gap-1.5 text-xs font-medium text-primary">
          <Sparkles className="h-3.5 w-3.5" aria-hidden /> Suggested next action
        </p>
        <At from={0.6} to={0.85} wipe className="mt-1.5 text-[15px] leading-snug">
          Call Maria first. She wants to launch before the holidays and already has your reply.
        </At>
      </div>
    </At>
  </div>
);

/** The Automation Dojo's three systems, following one lead from form to morning digest. */
export const automationDojoScreens: StoryScreen[] = [
  { app: "Google Sheets · Leads", content: LeadTracker },
  { app: "Gmail · New message", content: InstantResponder },
  { app: "Gmail · Daily digest, 8:00 AM", content: DailyDigest },
];
