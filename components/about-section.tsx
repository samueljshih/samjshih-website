"use client";

import Image from "next/image";
import { ArrowUpRight, Instagram, Linkedin, Music } from "lucide-react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const links = [
  { label: "LinkedIn", icon: Linkedin, url: "https://www.linkedin.com/in/samuelshih/" },
  { label: "Instagram", icon: Instagram, url: "https://www.instagram.com/samjshih/" },
  {
    label: "Spotify",
    icon: Music,
    url: "https://open.spotify.com/artist/2n7IGUXyUVO7ofiCiMo4lg?si=rF7oHFYQQdSdQvF6RplIRw",
  },
];

export function AboutSection() {
  const revealRef = useScrollReveal();

  return (
    <section id="about" className="px-4 py-24 sm:px-6 md:py-36">
      <div
        ref={revealRef}
        className="reveal-up mx-auto grid max-w-[1280px] items-center gap-12 md:grid-cols-[auto_1fr] lg:gap-24"
      >
        {/* The hero's headshot, so the page shows one consistent photo of Sam. */}
        <div className="relative aspect-square w-60 overflow-hidden rounded-2xl bg-muted md:w-72 lg:w-[22rem]">
          <Image
            src="/assets/sam-headshot-teal.jpg"
            alt="Sam J Shih"
            fill
            sizes="(min-width: 1024px) 352px, (min-width: 768px) 288px, 240px"
            className="object-cover"
          />
        </div>

        <div>
          <h2 className="section-title">
            Hi, I&apos;m Sam
          </h2>
          <div className="mt-6 space-y-5 text-xl leading-relaxed text-muted-foreground">
            <p className="text-foreground">
              I&apos;m a software engineer who helps founders and business owners turn ideas into real, working
              products.
            </p>
            <p>
              I handle the whole journey, from shaping the idea and designing the experience to building, launching and
              improving it. You get one partner who understands both the product and the code.
            </p>
            <p>
              I keep things practical: a focused first version, shipped fast, that people actually use. Outside of
              work, I&apos;m into music, martial arts and exploring real-world applications of AI.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-base font-medium transition-colors hover:border-foreground/30"
              >
                <link.icon className="h-4 w-4" strokeWidth={1.75} />
                {link.label}
                <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
