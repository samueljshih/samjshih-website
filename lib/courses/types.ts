/**
 * Everything a course landing page shows, so one layout can serve the free
 * Automation Dojo today and a paid course later. Only the data file and the
 * call-to-action slot change between courses.
 */
export type CourseVideo = {
  src: string;
  /** A still from the video, shown before it plays. */
  poster: string;
  /** Read by screen readers in place of the video. */
  caption: string;
};

export type CourseWorkflow = {
  label: string;
  title: string;
  description: string;
  /** Apps the step connects, shown above its screen. */
  tools?: string[];
};

export type CourseTestimonial = {
  name: string;
  video: CourseVideo;
};

export type CourseFaq = {
  question: string;
  answer: string;
};

export type CoursePage = {
  hero: {
    byline: { photo: string; name: string; meta: string };
    /** The headline's last words fill with ink, like the homepage promise. */
    headline: { lead: string; fill: string };
    subheadline: string;
    video: CourseVideo;
    /** What the visitor gets, listed above the signup form. */
    included: string[];
    /** Small print under the signup form. */
    note: string;
  };
  workflows: {
    title: string;
    lede: string;
    items: CourseWorkflow[];
    bonus: CourseWorkflow & { tag: string };
  };
  instructor: {
    name: string;
    role: string;
    photo: string;
    bio: string[];
    testimonialsTitle: string;
    testimonials: CourseTestimonial[];
  };
  faq: {
    title: string;
    items: CourseFaq[];
  };
  cta: {
    title: string;
    lede: string;
  };
};
