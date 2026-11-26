export type Talk = {
  title: string;
  event: string;
  /** ISO date (YYYY-MM-DD) of the talk. Used for sorting and display. */
  date: string;
  /** City, Country - or "Remote". Optional when not announced. */
  location?: string;
  /** e.g. "19 min" */
  duration?: string;
  description: string;
  tags: string[];
  /** Link to the talk page on the conference site. */
  url?: string;
  /** Direct link to the recording, once it's public. */
  videoUrl?: string;
  /** Link to the slide deck, if published. */
  slidesUrl?: string;
};

export const talks: Talk[] = [
  {
    title: "Using AI to Write Software at a 130-Year-Old Organisation",
    event: "JSNation US 2026",
    date: "2026-11-19",
    duration: "19 min",
    description:
      "What happens when AI tools meet a 130-year-old organisation with legacy systems, complex processes and high expectations around reliability? Practical lessons from introducing AI-assisted software development in a traditional environment: where it genuinely accelerates delivery, where it fails, and how teams can use it responsibly.",
    tags: ["AI", "JavaScript", "Engineering culture"],
    url: "https://gitnation.com/contents/using-ai-to-write-software-at-a-130-year-old-organisation",
  },
];
