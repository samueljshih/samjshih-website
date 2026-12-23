import { ArrowRight } from "lucide-react";

type BookCallButtonProps = {
  label?: string;
  /** Use "/#calendly" where the button can appear off the homepage. */
  href?: string;
  size?: "md" | "lg";
  className?: string;
  onClick?: () => void;
};

const sizes = {
  md: "h-11 px-5 text-[15px]",
  lg: "h-14 px-8 text-lg",
};

export function BookCallButton({
  label = "Book a free product call",
  href = "#calendly",
  size = "lg",
  className = "",
  onClick,
}: BookCallButtonProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`group inline-flex items-center justify-center gap-2 rounded-full bg-cta font-medium text-cta-foreground shadow-soft transition-colors duration-200 hover:bg-cta-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta ${sizes[size]} ${className}`}
    >
      {label}
      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
    </a>
  );
}
