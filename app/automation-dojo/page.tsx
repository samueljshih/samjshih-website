import type { Metadata } from "next";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { CourseHero } from "@/components/course/course-hero";
import { CourseStory } from "@/components/course/course-story";
import { automationDojoScreens } from "@/components/course/automation-dojo-screens";
import { CourseInstructor } from "@/components/course/course-instructor";
import { CourseFaq } from "@/components/course/course-faq";
import { CourseCta } from "@/components/course/course-cta";
import { KitEmailForm } from "@/components/course/kit-email-form";
import { AUTOMATION_DOJO_KIT_FORM, AUTOMATION_DOJO_PATH, automationDojo } from "@/lib/courses/automation-dojo";

const title = "Automation Dojo | Free AI Workflow Course by Sam Shih";
const description =
  "A free, beginner-friendly course from Sam Shih. Build three real AI workflows for your business this weekend with Gmail, Google Sheets and ChatGPT. No coding required.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `https://samjshih.com${AUTOMATION_DOJO_PATH}` },
  openGraph: { title, description, url: AUTOMATION_DOJO_PATH, siteName: "Sam Shih", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export default function AutomationDojoPage() {
  const signup = <KitEmailForm endpoint={AUTOMATION_DOJO_KIT_FORM} />;

  return (
    <main className="min-h-screen">
      <Navigation />
      <CourseHero hero={automationDojo.hero} action={signup} />
      <CourseStory workflows={automationDojo.workflows} screens={automationDojoScreens} />
      <CourseInstructor instructor={automationDojo.instructor} />
      <CourseFaq faq={automationDojo.faq} />
      <CourseCta cta={automationDojo.cta} action={signup} />
      <Footer />
    </main>
  );
}
