export interface AboutHeroContent {
  badge: string;
  titlePrefix: string;
  titleHighlight: string;
  description: string;
}

export interface HowWeWorkContent {
  titlePrefix: string;
  titleHighlight: string;
  diagramImage: string;
  description: string;
}

export interface FounderNoteContent {
  titlePrefix: string;
  titleHighlight: string;
  body: string;
  quote: string;
  author: string;
  roleTitle: string;
  roleOrg: string;
  linkedinUrl: string;
  portraitPlaceholder: string;
}

export interface RecognitionFeatured {
  pill: string;
  title: string;
  subtitle: string;
  note: string;
  image: string;
}

export interface RecognitionSecondary {
  pill: string;
  title: string;
  image: string;
}

export interface RecognitionsContent {
  featured: RecognitionFeatured;
  secondary: RecognitionSecondary[];
}

export interface EmergereWayHeading {
  titlePrefix: string;
  titleHighlight: string;
  description: string;
}

export interface EmergereWaySlide {
  num: string;
  title: string;
  bannerImage?: string;
  overlayPhoto?: string;
  overlayPhotos?: string[];
}

export const ABOUT_HERO: AboutHeroContent = {
  badge: "About Us",
  titlePrefix: "A decade of\nconnecting",
  titleHighlight: "the dots",
  description:
    "For ten years, we’ve paired intelligent technology with people who belong, helping enterprises move forward with confidence.",
};

export const HOW_WE_WORK: HowWeWorkContent = {
  titlePrefix: "How we",
  titleHighlight: "work",
  diagramImage: "/media/about-how-we-work.svg",
  description:
    "We believe good technology work starts with a good conversation. Before we talk about tools, we understand your people, your processes, and what you’re really trying to navigate. Then we create a seamless interplay of people, processes, and technology across data, AI, cloud and applications, so the technology serves the business and not the other way round. It’s a quieter way of working, but it’s how we’ve built relationships that last.",
};

export const FOUNDER_NOTE: FounderNoteContent = {
  titlePrefix: "Founder / CEO",
  titleHighlight: "Note",
  body: "Every organization we work with wants the same thing: technology that delivers real results for its people and its customers. For the past ten years, we have built our practices around consistent delivery, honest partnership, and care for the people behind every engagement. As AI becomes part of how enterprises operate, we are acing through it alongside our clients, practical and purposeful at every step.",
  quote: "Your growth fuels ours, and that belief guides everything we do.",
  author: "- GOWRISHANKER VISWANATHAN",
  roleTitle: "FOUNDER / CEO",
  roleOrg: "EMERGERE TECHNOLOGIES LLC,\nFUSEFY",
  linkedinUrl: "https://www.linkedin.com/in/gowri-shanker-viswanathan-4a946116/",
  portraitPlaceholder: "/media/about-founder-portrait.png",
};

export const RECOGNITIONS: RecognitionsContent = {
  featured: {
    pill: "Nominee • 2026",
    title: "EY Entrepreneur of the Year 2026",
    subtitle: "Southwest Program",
    note: "Selected for the nominee interview phase.",
    image: "/media/about-award-ey.jpg",
  },
  secondary: [
    {
      pill: "Entrepreneur • 2023",
      title: "Emerging Entrepreneur\nof the Year – American Tech Entrepreneur Association",
      image: "/media/about-award-atea.png",
    },
    {
      pill: "Alumni • 2026",
      title: "Outstanding Alumni\nof Park College of Engineering & Technology",
      image: "/media/about-award-pcet.png",
    },
  ],
};

export const EMERGERE_WAY_HEADING: EmergereWayHeading = {
  titlePrefix: "Work, the",
  titleHighlight: "Emergere Way",
  description:
    "At Emergere, every milestone has a story, and every story has people at its heart. From the little moments that bring us together to the big wins we celebrate as one, we believe the best part of work is the journey we share.",
};

export const EMERGERE_WAY_SLIDES: EmergereWaySlide[] = [
  {
    num: "01",
    title: "People\nbefore process",
    overlayPhoto: "/media/about-way-01-photo.png",
  },
  {
    num: "02",
    title: "Room\nto grow",
    overlayPhoto: "/media/about-way-02-photo.png",
  },
  {
    num: "03",
    title: "Many places,\none team",
    overlayPhoto: "/media/about-way-03-photo.png",
  },
  {
    num: "04",
    title: "Celebrating\ntogether",
    overlayPhoto: "/media/about-way-04-photo.png",
  },
  {
    num: "05",
    title: "Certified Great\nPlace to Work",
    overlayPhotos: [
      "/media/gptw-badge-1.png",
      "/media/gptw-badge-2.png",
      "/media/gptw-badge-3.png",
    ],
  },
];
