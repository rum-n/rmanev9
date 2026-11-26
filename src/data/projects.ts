export type Project = {
  title: string;
  year: string;
  tech: string;
  description: string;
  /** "personal" / "client", plus a form tag like "app" where it applies. */
  tags: string[];
  /** Shown in the Projects section on the homepage. */
  featured?: boolean;
  /** An internal route, for projects that live on this site. Wins over `url`. */
  path?: string;
  url?: string;
  appStoreUrl?: string;
  playStoreUrl?: string;
};

export const projects: Project[] = [
  // Personal Projects
  {
    title: "Tefterche",
    year: "2026",
    tech: "React Native, Expo, TypeScript, Vitest",
    description:
      "A Bulgarian name-day app built around sending the greeting, not just looking it up - Orthodox calendar, name-day reminders and shareable cards, with a home screen widget.",
    tags: ["personal", "app"],
    featured: true,
    url: "https://tefterche.netlify.app",
    appStoreUrl: "https://apps.apple.com/app/id6829708662",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=bg.tefterche.app",
  },
  {
    title: "Nordkins",
    year: "2026",
    tech: "React, Vite, TypeScript, Three.js",
    description:
      "A bilingual studio site for a practice building digital platforms for German associations, unions and chambers.",
    tags: ["personal"],
    featured: true,
    url: "https://nordkins.com",
  },
  {
    title: "DepHound",
    year: "2025",
    tech: "React, Vite, Rust, PostgreSQL, Tailwind CSS, Railway",
    description:
      "A platform that helps developers secure and manage their software dependencies.",
    tags: ["personal"],
  },
  {
    title: "Remote Job Matching",
    year: "2025",
    tech: "React, Next.js, Prisma, MongoDB, Mistral AI, Railway",
    description:
      "A platform that matches job seekers with remote job opportunities using AI to analyze resumes and job descriptions.",
    tags: ["personal"],
    featured: true,
    url: "https://remotejobmatching.com",
  },
  {
    title: "Dokument Chat",
    year: "2025",
    tech: "React, Next.js, Prisma, MongoDB, Qdrant, Mistral AI",
    description:
      "A platform that allows users to chat with their documents using AI.",
    tags: ["personal"],
  },
  {
    title: "Daily Observable",
    year: "2025",
    tech: "Rust, React, Next.js, Prisma, MongoDB",
    description:
      "A newsletter service delivering daily job opportunities based on your preferences.",
    tags: ["personal"],
    url: "https://dailyobservable.com/",
  },
  {
    title: "Devjob Flashcards",
    year: "2025",
    tech: "React, Next.js, Postgres, Groq, Stripe",
    description:
      "A flashcard app to help developers prepare for technical interviews, with spoken answers graded by an LLM. The question deck now lives on this site.",
    tags: ["personal"],
    path: "/projects/devjob-flashcards",
  },
  {
    title: "Boulder Monday",
    year: "2024",
    tech: "React, Next.js, Prisma, Supabase",
    description: "A social media platform for indoor bouldering.",
    tags: ["personal"],
  },
  {
    title: "Web3 Gigs",
    year: "2021",
    tech: "Vue.js, Strapi",
    description: "A job board for web3/blockchain jobs.",
    tags: ["personal"],
    url: "https://remoteweb3jobs.netlify.app/",
  },
  {
    title: "Podcast Chatterbox",
    year: "2019",
    tech: "React, AWS",
    description:
      "A platform for podcasters to connect with their audience through interactive features.",
    tags: ["personal"],
    url: "https://podcastchatterbox.netlify.app/",
  },
  {
    title: "Finders/Keepers",
    year: "2018",
    tech: "React, Ghost",
    description:
      "A platform for freelancers and agencies to browse opportunities and potentially find new clients.",
    tags: ["personal"],
    url: "https://finderskeepers.netlify.app/",
  },
  {
    title: "React Vault",
    year: "2018",
    tech: "React, Bootstrap, Node.js, GraphQL, MongoDB",
    description: "A personal directory of valuable React resources.",
    tags: ["personal"],
  },
  {
    title: "Gripindoor",
    year: "2018",
    tech: "React, Material UI",
    description: "A map showing climbing gyms in Europe.",
    tags: ["personal"],
  },
  {
    title: "Race Results",
    year: "2017",
    tech: "Highcharts, R",
    description:
      "A data visualization project for analyzing running race results and statistics.",
    tags: ["personal"],
  },
  // Client Projects
  {
    title: "#unfairgütet",
    year: "2025",
    tech: "Next.js, Sanity, Tailwind CSS, Framer Motion",
    description:
      "A pay-grade checker for ver.di, the German public services union. A multi-step questionnaire works out an employee's correct classification under the TVöD-S collective agreement, compares it with what they are actually on, and estimates any back pay owed.",
    tags: ["client"],
    url: "https://eingruppierungscheck-verdi.de",
  },
  {
    title: "Doni Art",
    year: "2026",
    tech: "Next.js, Prisma, MongoDB, Stripe, Cloudinary, next-intl",
    description:
      "A bilingual online shop for printmaker Doni Boyadzhieva, selling prints and linocuts. Stripe checkout, Cloudinary-hosted imagery and an admin area for managing the catalogue.",
    tags: ["client"],
    url: "https://www.doniart.com",
  },
  {
    title: "Artist Online Shop",
    year: "2025",
    tech: "Next.js, Prisma, Stripe",
    description:
      "An e-commerce platform for artists to sell their work online with integrated payment processing.",
    tags: ["client"],
    url: "https://violettaboyadzhieva.com/",
  },
  {
    title: "Brightvision",
    year: "2022",
    tech: "React, Next.js, Payload CMS",
    description:
      "A corporate website with content management system for a business consulting company.",
    tags: ["client"],
    url: "https://brightvision.com/",
  },
  {
    title: "Dave's Family NFT",
    year: "2021",
    tech: "React, Solidity",
    description: "A landing page for minting an NFT collection.",
    tags: ["client"],
  },
  {
    title: "ArtQ",
    year: "2020",
    tech: "React",
    description:
      "A web application for art enthusiasts to discover and explore artworks.",
    tags: ["client"],
    url: "https://artq-pi.vercel.app/",
  },
];
