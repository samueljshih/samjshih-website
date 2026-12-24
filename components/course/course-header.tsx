import Image from "next/image";

/**
 * The only header a course page carries: the SJS mark over "SJS Studios", linking home.
 * Course pages stay standalone, so no site nav or "Book a call".
 * public/ai-coding/index.html has the same mark in plain HTML.
 */
export function CourseHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      {/* Same padding and width as the course sections, so the mark lines up with the page's left edge. */}
      <div className="mx-auto max-w-[1280px]">
        <a href="/" aria-label="SJS Studios, home" className="inline-flex flex-col items-center gap-1.5">
          <Image
            src="/assets/samjshih_logo.jpeg"
            alt=""
            width={36}
            height={36}
            className="h-9 w-9 rounded-lg border border-border object-contain"
          />
          <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground">SJS Studios</span>
        </a>
      </div>
    </header>
  );
}
