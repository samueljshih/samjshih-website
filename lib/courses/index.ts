import { AUTOMATION_DOJO_PATH } from "@/lib/courses/automation-dojo";

/** The live class landing page, a standalone static page in public/ai-coding. */
export const AI_CODING_PATH = "/ai-coding";

export type CourseLink = { href: string; name: string; blurb: string };

/** Every course, in the order the nav's Courses menu lists them. */
export const COURSES: CourseLink[] = [
  { href: AI_CODING_PATH, name: "Intro to AI Coding", blurb: "Live 4-week class" },
  { href: AUTOMATION_DOJO_PATH, name: "Automation Dojo", blurb: "Free course" },
];
