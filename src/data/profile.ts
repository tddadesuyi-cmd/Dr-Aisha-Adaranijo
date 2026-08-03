import type { NavItem, ResearchInterest, SocialLink, StatItem } from "@/types";

export const siteConfig = {
  name: "Aisha Abimbola Adaranijo",
  shortName: "Dr. Aisha Adaranijo",
  title: "Dr. Aisha Abimbola Adaranijo | Researcher and Sociologist",
  description:
    "Official academic portfolio of Dr. Aisha Abimbola Adaranijo, a researcher at the Federal University Lokoja whose interests include health and illness sociology, social problems, social psychology, and qualitative research.",
  tagline: "Researcher | Sociologist | Academic",
  heroLabel: "RESEARCHER • SOCIOLOGIST • ACADEMIC",
  institution: {
    name: "Federal University Lokoja",
    shortName: "Federal University Lokoja",
    location: "Lokoja, Nigeria",
  },
  // Update this when the domain is chosen for production.
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  // Leave links empty until verified URLs are provided — empty icons are not rendered.
  socials: [] as SocialLink[],
  googleScholarUrl: "",
  researchGateUrl: "",
  orcidUrl: "",
  linkedinUrl: "",
};

export const navigation: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Research", href: "/research" },
  { label: "Publications", href: "/publications" },
  { label: "Contact", href: "/contact" },
];

export const profileStats: StatItem[] = [
  { id: "publications", value: "9", label: "Publications" },
  { id: "reads", value: "899", label: "Reads" },
  { id: "citations", value: "32", label: "Citations" },
];

export const statsNote =
  "Research profile figures are based on the information provided and may be updated over time.";

export const researchInterests: ResearchInterest[] = [
  {
    id: "health-illness-sociology",
    title: "Health and Illness Sociology",
    description:
      "Explore the social, cultural, institutional, and lived dimensions of health, illness, healthcare, and well-being.",
    slug: "health-illness-sociology",
  },
  {
    id: "social-problems",
    title: "Social Problems",
    description:
      "Examine social conditions, inequalities, challenges, and institutional responses that affect individuals and communities.",
    slug: "social-problems",
  },
  {
    id: "social-psychology",
    title: "Social Psychology",
    description:
      "Investigate the relationships between individuals, social environments, identity, perception, behavior, and group experiences.",
    slug: "social-psychology",
  },
  {
    id: "qualitative-interpretation",
    title: "Qualitative Interpretation of Social Life",
    description:
      "Use qualitative approaches to understand lived experiences, meaning-making, narratives, identities, and social realities.",
    slug: "qualitative-interpretation",
  },
];

/**
 * Professional photograph.
 * 1. Drop an image at `public/images/profile-photo.jpg`.
 * 2. Set `configured` to `true`.
 * The placeholder is shown until then.
 */
export const profilePhoto = {
  src: "/images/profile-photo.jpg",
  alt: "Professional photograph of Aisha Abimbola Adaranijo",
  configured: false,
};

export const contactInfo = {
  // Leave empty until a verified address is provided.
  professionalEmail: "",
  institutionName: "Federal University Lokoja",
  institutionLocation: "Lokoja, Nigeria",
  privacyNote:
    "Please provide verified contact details before publishing the website.",
};
