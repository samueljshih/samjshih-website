/**
 * Everything a course landing page shows, so one layout can serve the free
 * Automation Dojo today and a paid course later. Only the data file and the
 * call-to-action slot change between courses.
 */
export type CourseVideo = {
  src: string;
  /** Read by screen readers in place of the video. */
  caption: string;
};

export type CourseWorkflow = {
  label: string;
  title: string;
  description: string;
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
    badge: string;
    headline: string;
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
