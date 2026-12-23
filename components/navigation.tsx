"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/logo";
import { BookCallButton } from "@/components/book-call-button";
import { CAREER_WORLD_URL } from "@/lib/career-world";
import { AUTOMATION_DOJO_PATH } from "@/lib/courses/automation-dojo";

type NavLink = { href: string; label: string; external?: boolean };

const links: NavLink[] = [
  // "/#" so the links also work from pages other than the homepage.
  { href: "/#projects", label: "Work" },
  { href: "/#testimonials", label: "Clients" },
  { href: "/#process", label: "Process" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#about", label: "About" },
  { href: AUTOMATION_DOJO_PATH, label: "Courses" },
  { href: CAREER_WORLD_URL, label: "Play", external: true },
];

/** External links open in a new tab and carry a small arrow. */
const externalProps = { target: "_blank", rel: "noopener noreferrer" };

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  /** Page links (not "/#section" ones) mark themselves current on their own page. */
  const current = (href: string) => (href === pathname ? ("page" as const) : undefined);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setIsOpen(false);

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        isOpen
          ? "border-border bg-background"
          : scrolled
            ? "border-transparent bg-background/85 backdrop-blur-md"
            : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between">
          <a href="/#hero" aria-label="Sam J Shih, back to top" onClick={close}>
            <Logo />
          </a>

          <div className="hidden items-center gap-8 lg:flex">
            {links.map(({ href, label, external }) => (
              <a
                key={href}
                href={href}
                {...(external && externalProps)}
                aria-current={current(href)}
                className="inline-flex items-center gap-1 py-3 text-[15px] text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:text-foreground"
              >
                {label}
                {external && <ArrowUpRight className="h-3.5 w-3.5" />}
              </a>
            ))}
            <BookCallButton label="Book a call" size="md" href="/#calendly" />
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="-mr-2 p-2 text-foreground lg:hidden"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isOpen && (
          <div className="flex flex-col gap-1 border-t border-border pt-3 pb-5 lg:hidden">
            {links.map(({ href, label, external }) => (
              <a
                key={href}
                href={href}
                {...(external && externalProps)}
                aria-current={current(href)}
                onClick={close}
                className="inline-flex items-center gap-1.5 py-2.5 text-xl text-foreground"
              >
                {label}
                {external && <ArrowUpRight className="h-4 w-4 text-muted-foreground" />}
              </a>
            ))}
            <BookCallButton label="Book a call" href="/#calendly" className="mt-3 w-full" onClick={close} />
          </div>
        )}
      </div>
    </nav>
  );
}
