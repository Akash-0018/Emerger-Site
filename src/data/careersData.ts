export interface CareersHeroContent {
  badge: string;
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  ctaLabel: string;
  heroImage: string;
  heroImageAlt: string;
}

export interface CultureCardItem {
  title: string;
  description: string;
  image: string;
  alt: string;
}

export interface JobOpening {
  id: string;
  title: string;
  location: string;
  type: "Full-time" | "Contract" | "Contract-to-hire";
  experience: string;
  postedOn: string;
  category: "AI & Data" | "Cloud & Security" | "Engineering & QA";
  summary: string;
  responsibilities: string[];
  skills: string[];
}

export const INTERNSHIP_ROLE = {
  title: "Internship",
  jobId: "940",
} as const;

export const CAREERS_HERO: CareersHeroContent = {
  badge: "Careers",
  titlePrefix: "Come build something that’s",
  titleHighlight: "yours.",
  description:
    "At Emergere, your work is seen, your ideas are heard, and your growth is personal. Join us to solve real data,\nAI, and engineering problems for clients across industries.",
  ctaLabel: "See open roles",
  heroImage: "/media/careers-hero-team.jpg",
  heroImageAlt: "Emergere Technologies team",
};

export const CULTURE_CARDS: CultureCardItem[] = [
  {
    title: "Real work, early",
    description:
      "Turn what you know into real-world impact, with experienced teammates by your side.",
    image: "/media/careers-real-work.png",
    alt: "Team collaboration and knowledge sharing session",
  },
  {
    title: "A voice that carries",
    description:
      "Leaders are an easy conversation away, so good\nideas move fast.",
    image: "/media/careers-voice-carries.png",
    alt: "Leadership conversation with Emergere team",
  },
  {
    title: "Grow your way",
    description:
      "Go deep in one craft or stretch across data, cloud,\nAI, and delivery.",
    image: "/media/careers-grow-way.png",
    alt: "Engineering workspace at Emergere",
  },
  {
    title: "Room to breathe",
    description: "We respect your life outside work.",
    image: "/media/careers-room-breathe.png",
    alt: "Emergere team sports and community event",
  },
];

export const ROLE_CATEGORIES = [
  "All roles",
  "AI & Data",
  "Cloud & Security",
  "Engineering & QA",
] as const;
