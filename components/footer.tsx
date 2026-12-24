import { ArrowUpRight } from "lucide-react";
import { BookCallButton } from "@/components/book-call-button";
import { Logo } from "@/components/logo";
import { SunriseScene } from "@/components/sunrise-scene";
import { AUTOMATION_DOJO_PATH } from "@/lib/courses/automation-dojo";
import { AI_CODING_PATH } from "@/lib/courses";

const navLinks: { href: string; label: string; newTab?: boolean }[] = [
  { href: "/#projects", label: "Work" },
  { href: "/#testimonials", label: "Clients" },
  { href: "/#process", label: "Process" },
  { href: "/#about", label: "About" },
  // Courses are standalone pages, so they open in a new tab.
  { href: AI_CODING_PATH, label: "Intro to AI Coding", newTab: true },
  { href: AUTOMATION_DOJO_PATH, label: "Free Automation Course", newTab: true },
];

export function Footer() {
  return (
    <footer className="footer">
      <SunriseScene />
      <div className="relative mx-auto flex min-h-[inherit] max-w-[1280px] flex-col justify-between px-4 pt-24 pb-28 sm:px-6 md:pt-32 lg:pb-10">
        <div>
          <h2 className="section-title max-w-3xl">Have an idea? Let&apos;s build it.</h2>
          <p className="mt-5 mb-9 max-w-md text-xl leading-relaxed">
            Tell me what you&apos;re imagining. I&apos;ll help you find the simplest way to bring it to life.
          </p>
          <BookCallButton href="/#calendly" />
        </div>

        <div className="on-teal flex flex-col gap-6 text-base md:flex-row md:items-end md:justify-between">
          <div>
            <Logo />
            <a href="mailto:samjshih@gmail.com" className="mt-4 inline-block py-1 underline-offset-4 hover:underline">
              samjshih@gmail.com
            </a>
          </div>
          <div className="md:text-right">
            <ul className="flex flex-wrap gap-x-6 md:justify-end">
              {navLinks.map(({ href, label, newTab }) => (
                <li key={href}>
                  <a
                    href={href}
                    {...(newTab && { target: "_blank", rel: "noopener noreferrer" })}
                    className="inline-flex items-center gap-1 py-1 underline-offset-4 hover:underline"
                  >
                    {label}
                    {newTab && <ArrowUpRight className="h-3.5 w-3.5" />}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-muted-foreground">San Francisco, CA. © {new Date().getFullYear()} Sam Shih</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
