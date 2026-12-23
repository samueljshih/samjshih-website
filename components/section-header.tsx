import type { ReactNode } from "react";

type SectionHeaderProps = {
  title: ReactNode;
  lede?: ReactNode;
};

export function SectionHeader({ title, lede }: SectionHeaderProps) {
  return (
    <div className="mb-14 grid gap-x-16 gap-y-6 md:mb-20 lg:grid-cols-[1.35fr_1fr] lg:items-end">
      <h2 className="section-title">{title}</h2>
      {lede && <p className="max-w-xl text-xl leading-relaxed text-muted-foreground text-pretty lg:pb-2">{lede}</p>}
    </div>
  );
}
