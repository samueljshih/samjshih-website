"use client";

import { useId, useState, type FormEvent } from "react";
import { ArrowRight, ArrowUpRight, Check, Loader2 } from "lucide-react";

type State =
  | { status: "idle" | "loading" | "success" | "error" }
  /** Kit holds risky-looking signups until the visitor passes its security check. */
  | { status: "verify"; url: string };

type KitEmailFormProps = {
  /** A Kit form's public subscriptions endpoint. */
  endpoint: string;
  className?: string;
};

/** Kit's JSON reply when asked for JSON instead of its redirect. */
type KitReply = { status?: string; url?: string };

const isKitUrl = (url: unknown): url is string => typeof url === "string" && url.startsWith("https://app.kit.com/");

/**
 * Signs a visitor up to a Kit form, which then emails them the course.
 * Card colors keep the input and notes legible on paper and on teal.
 */
export function KitEmailForm({ endpoint, className = "" }: KitEmailFormProps) {
  const inputId = useId();
  const [email, setEmail] = useState("");
  const [state, setState] = useState<State>({ status: "idle" });

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState({ status: "loading" });
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ email_address: email }).toString(),
      });
      if (!res.ok) throw new Error(`Kit responded ${res.status}`);
      const reply: KitReply = await res.json();
      if (reply.status === "success") setState({ status: "success" });
      else if (reply.status === "quarantined" && isKitUrl(reply.url)) setState({ status: "verify", url: reply.url });
      else throw new Error(`Unexpected Kit status ${reply.status}`);
    } catch {
      setState({ status: "error" });
    }
  }

  const note = `flex items-start gap-3 rounded-2xl bg-secondary px-5 py-4 text-base leading-relaxed text-secondary-foreground ${className}`;

  if (state.status === "success") {
    return (
      <p role="status" className={note}>
        <Check className="mt-1 h-4 w-4 flex-shrink-0" strokeWidth={2.25} />
        Check your inbox. I&apos;ll send the course link and discount code shortly.
      </p>
    );
  }

  if (state.status === "verify") {
    return (
      <div role="status" className={`${note} flex-col`}>
        <p>One more step. Complete a quick security check and I&apos;ll send the course link and discount code.</p>
        <a
          href={state.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-medium underline decoration-current/30 underline-offset-[6px] transition-colors hover:decoration-current"
        >
          Complete the security check
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    );
  }

  const loading = state.status === "loading";

  return (
    <form onSubmit={handleSubmit} className={className}>
      <label htmlFor={inputId} className="sr-only">
        Email address
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id={inputId}
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={loading}
          className="h-14 w-full min-w-0 rounded-full border border-border bg-card px-6 text-lg text-card-foreground placeholder:text-card-foreground/40 sm:flex-1 transition-colors focus:border-primary focus:outline-none focus:ring-3 focus:ring-primary/15 disabled:opacity-60"
        />
        <button
          type="submit"
          disabled={loading}
          className="group inline-flex h-14 flex-shrink-0 items-center justify-center gap-2 rounded-full bg-cta px-7 text-lg font-medium text-cta-foreground shadow-soft transition-colors duration-200 hover:bg-cta-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta disabled:cursor-wait disabled:opacity-80"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending
            </>
          ) : (
            <>
              Get Free Access
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </>
          )}
        </button>
      </div>
      <p role="alert" className="mt-3 text-sm text-destructive empty:hidden">
        {state.status === "error" ? "Something went wrong. Please try again." : ""}
      </p>
    </form>
  );
}
