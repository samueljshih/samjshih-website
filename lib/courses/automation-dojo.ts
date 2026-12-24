import { SAM_HEADSHOT } from "@/lib/headshot";
import type { CoursePage } from "@/lib/courses/types";

export const AUTOMATION_DOJO_PATH = "/automation-dojo";

/** Kit form that emails new signups the course link and access code. */
export const AUTOMATION_DOJO_KIT_FORM = "https://app.kit.com/forms/9208738/subscriptions";

const MEDIA = "https://pub-8df9c4a659eb4415ad44935d3f6fa9c5.r2.dev";

export const automationDojo: CoursePage = {
  hero: {
    byline: {
      photo: SAM_HEADSHOT,
      name: "Free course by Sam Shih",
      meta: "3 workflows · 1 weekend · No coding",
    },
    headline: { lead: "Build your first AI workflow", fill: "this weekend" },
    subheadline:
      "Get free access to Automation Launchpad and the Coding Blueprint, originally $100+. No coding required. No tech degree needed.",
    video: {
      src: `${MEDIA}/automation_launchpad_final_video_compress.mp4`,
      poster: "/courses/automation-dojo/hero-poster.jpg",
      caption: "Sam introduces Automation Launchpad and the workflows you build in it.",
    },
    included: ["Automation Launchpad", "Coding Blueprint", "Lifetime updates"],
    note: "I'll email you the course link and a code for free access.",
  },
  workflows: {
    title: "What you build",
    lede: "Three working systems for your business, built with tools you already use. Here is one lead going through all three.",
    items: [
      {
        label: "System 1",
        title: "The Smart Lead Tracker",
        description:
          "Google Form responses flow straight into Google Sheets, and ChatGPT adds a short summary of each lead so you see who they are and what they need.",
        tools: ["Google Forms", "Sheets", "ChatGPT"],
      },
      {
        label: "System 2",
        title: "The Instant Responder",
        description:
          "When a new lead hits your sheet, ChatGPT drafts a personal reply and Gmail sends it automatically, with a link to book a call.",
        tools: ["Sheets", "ChatGPT", "Gmail"],
      },
      {
        label: "System 3",
        title: "The Daily Ops Digest",
        description:
          "A scheduled email each day that sums up your new leads and suggests one next action, so you never dig through the sheet.",
        tools: ["Sheets", "ChatGPT", "Gmail"],
      },
    ],
    bonus: {
      label: "Bonus",
      title: "The Coding Blueprint",
      description:
        "Learn the developer mindset without becoming a developer. Make simple fixes, follow basic logic and talk clearly with developers.",
      tag: "Originally a $100 course. Now included free.",
    },
  },
  instructor: {
    name: "Sam Shih",
    role: "Software engineer and automation builder",
    photo: SAM_HEADSHOT,
    bio: [
      "I've spent over a decade writing code and working in tech, and I build practical automations for clients every week.",
      "Most people don't need complex systems. They need a clear place to start. This course is that start: real examples, no overwhelm, and workflows you can finish in a weekend.",
    ],
    testimonialsTitle: "What clients say about my automations",
    testimonials: [
      {
        name: "Lia Garvin",
        video: {
          src: `${MEDIA}/lia_garvin.mp4`,
          poster: "/courses/automation-dojo/lia-poster.jpg",
          caption: "Lia Garvin, team management consultant, on the call prep agent Sam built for her.",
        },
      },
      {
        name: "Coach Denney Choi",
        video: {
          src: `${MEDIA}/denney_testimonial_linkedin.mp4`,
          poster: "/courses/automation-dojo/denney-poster.jpg",
          caption: "Coach Denney Choi of Baem Jiu Jitsu on the lead follow-up system Sam built for his gym.",
        },
      },
    ],
  },
  faq: {
    title: "Questions",
    items: [
      {
        question: "Do I need coding experience?",
        answer: "Zero coding required. If you can send an email and fill out a form, you can build these systems.",
      },
      {
        question: "How long does it take to build my first workflow?",
        answer: "Most people finish the first one in 2 to 3 hours. All three fit into a single weekend.",
      },
      {
        question: "What tools does it work with?",
        answer:
          "Free or low-cost tools you likely already use: Gmail, Google Sheets, Google Forms and ChatGPT. No expensive subscriptions.",
      },
      {
        question: "What if AI tools change?",
        answer: "You get lifetime access to updates. As the tools change, the lessons change with them.",
      },
      {
        question: "What if I get stuck?",
        answer: "Every workflow has a step-by-step video walkthrough, so you see exactly what to click and why.",
      },
    ],
  },
  cta: {
    title: "Start building this weekend",
    lede: "Enter your email and I'll send the course link and a code for free access.",
  },
};
