/** The round play button on video posters. Scales up when a `group/video` parent is hovered. */
export function PlayBadge() {
  return (
    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 shadow-lift transition-transform duration-300 group-hover/video:scale-105">
      <svg className="ml-0.5 h-5 w-5 text-[var(--ink-teal)]" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path d="M8 5v14l11-7z" />
      </svg>
    </span>
  );
}
