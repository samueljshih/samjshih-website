import Image from "next/image";
import { SAM_HEADSHOT } from "@/lib/headshot";

/** The square photo card beside "Hi, I'm Sam" and a course's "Meet your guide". */
export function Portrait({ src = SAM_HEADSHOT, alt }: { src?: string; alt: string }) {
  return (
    <div className="relative aspect-square w-60 overflow-hidden rounded-2xl bg-muted md:w-72 lg:w-[22rem]">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 352px, (min-width: 768px) 288px, 240px"
        className="object-cover"
      />
    </div>
  );
}
