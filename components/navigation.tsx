"use client";

import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { Logo } from "@/components/logo";
import { BookCallButton } from "@/components/book-call-button";
import { CAREER_WORLD_URL } from "@/lib/career-world";
import { COURSES } from "@/lib/courses";

type NavLink = { href: string; label: string; external?: boolean };


const links: NavLink[] = [
  // "/#" so the links also work from pages other than the homepage.
  { href: "/#projects", label: "Work" },
  { href: "/#testimonials", label: "Clients" },
  { href: "/#process", label: "Process" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#about", label: "About" },
];

const trailingLinks: NavLink[] = [{ href: CAREER_WORLD_URL, label: "Play", external: true }];

/** External links open in a new tab and carry a small arrow. */
const externalProps = { target: "_blank", rel: "noopener noreferrer" };

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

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
            {links.map((link) => (
              <DesktopLink key={link.href} link={link} />
            ))}
            <CoursesMenu />
            {trailingLinks.map((link) => (
              <DesktopLink key={link.href} link={link} />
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
            {links.map((link) => (
              <MobileLink key={link.href} link={link} onClick={close} />
            ))}
            <p className="pt-3 pb-1 text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">Courses</p>
            {COURSES.map(({ href, name, blurb }) => (
              <a
                key={href}
                href={href}
                {...externalProps}
                onClick={close}
                className="block py-2 pl-4 text-foreground"
              >
                <span className="flex items-center gap-1.5 text-lg">
                  {name}
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
                </span>
                <span className="block text-sm text-muted-foreground">{blurb}</span>
              </a>
            ))}
            <div className="pt-2">
              {trailingLinks.map((link) => (
                <MobileLink key={link.href} link={link} onClick={close} />
              ))}
            </div>
            <BookCallButton label="Book a call" href="/#calendly" className="mt-3 w-full" onClick={close} />
          </div>
        )}
      </div>
    </nav>
  );
}

function DesktopLink({ link: { href, label, external } }: { link: NavLink }) {
  return (
    <a
      href={href}
      {...(external && externalProps)}
      className="inline-flex items-center gap-1 py-3 text-[15px] text-muted-foreground transition-colors hover:text-foreground"
    >
      {label}
      {external && <ArrowUpRight className="h-3.5 w-3.5" />}
    </a>
  );
}

function MobileLink({ link: { href, label, external }, onClick }: { link: NavLink; onClick: () => void }) {
  return (
    <a
      href={href}
      {...(external && externalProps)}
      onClick={onClick}
      className="inline-flex items-center gap-1.5 py-2.5 text-xl text-foreground"
    >
      {label}
      {external && <ArrowUpRight className="h-4 w-4 text-muted-foreground" />}
    </a>
  );
}

/** Opens on hover or click; Escape or a click outside closes it. Courses open in a new tab, as standalone pages. */
function CoursesMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className={`inline-flex items-center gap-1 py-3 text-[15px] transition-colors hover:text-foreground ${
          open ? "text-foreground" : "text-muted-foreground"
        }`}
      >
        Courses
        <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      {/* Always rendered, so the links are in the page HTML; hidden until opened. */}
      <div className={`absolute left-1/2 top-full -translate-x-1/2 pt-2 ${open ? "" : "hidden"}`}>
        <div className="w-64 rounded-2xl border border-border bg-background p-2 shadow-soft">
          {COURSES.map(({ href, name, blurb }) => (
            <a
              key={href}
              href={href}
              {...externalProps}
              className="block rounded-xl px-3 py-2.5 transition-colors hover:bg-muted"
            >
              <span className="flex items-center gap-1 text-[15px] font-medium text-foreground">
                {name}
                <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" />
              </span>
              <span className="mt-0.5 block text-[13px] text-muted-foreground">{blurb}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
