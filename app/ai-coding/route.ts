import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { getImageProps } from "next/image";

// Keep the course's document, styles and scripts isolated from the main site.
export const dynamic = "force-static";

export async function GET() {
  const template = await readFile(join(process.cwd(), "app/ai-coding/course.html"), "utf8");
  const { props } = getImageProps({
    src: "/images/sam-yahoo.jpg",
    alt: "Sam at a Yahoo event during his time on the search editorial team",
    width: 756,
    height: 680,
    sizes: "(max-width: 448px) 75vw, 336px",
  });
  const image = `<img width="${props.width}" height="${props.height}" alt="${props.alt}"
    loading="${props.loading}" decoding="${props.decoding}" sizes="${props.sizes}" srcset="${props.srcSet}" src="${props.src}">`;
  const html = template.replace("<!-- yahoo-photo -->", image.replaceAll("&", "&amp;"));

  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } });
}
