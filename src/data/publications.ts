import type { Publication } from "@/types";

/**
 * Central publication data.
 *
 * To add a verified link to a publication, fill in the `url` field.
 * Until then, the UI will show "Link Available Soon" instead of a fake link.
 *
 * `month` uses JavaScript convention: 1 = January … 12 = December.
 */
export const publications: Publication[] = [
  {
    id: "executive-legislative-relations-2025",
    title:
      "Executive-Legislative Relations in Nigeria’s Fourth Republic: Leadership Dynamics and Institutional Conflicts During the Buhari Administration (2015–2023)",
    type: "Journal Article",
    publication: "International Journal of Research and Innovation in Social Science",
    year: 2025,
    month: 4,
    authors: [
      { name: "Eberechukwu Emeribe" },
      { name: "Aisha Abimbola Adaranijo" },
      { name: "Gbenga Ibileye" },
    ],
    summary:
      "This study examines executive-legislative relations in Nigeria during the Buhari administration and investigates leadership dynamics and institutional conflicts using a mixed-methods approach.",
    url: "",
    featured: false,
    fullTextAvailable: false,
  },
  {
    id: "social-reality-of-meaning-making",
    title:
      "The Social Reality of Meaning Making: The Dichotomy in the Illness Narratives of Women With Breast Cancer and Biomedical Practitioners in Nigeria",
    type: "Journal Article",
    publication: "Psycho-Oncology",
    year: 2024,
    month: 9,
    authors: [
      { name: "Aisha Abimbola Adaranijo" },
      { name: "Jimoh Amzat" },
      { name: "Dejo Abdulrahman" },
      { name: "Kehinde Kanmodi" },
    ],
    summary:
      "This study investigates differences in meaning-making and illness narratives between women living with breast cancer and biomedical practitioners in Nigeria.",
    url: "",
    featured: true,
    fullTextAvailable: false,
  },
  {
    id: "living-with-a-new-normal",
    title:
      "Living With a New Normal: Self-Identities of Women With Breast Cancer in Nigeria",
    type: "Journal Article",
    publication: "Cancer Reports",
    year: 2024,
    month: 9,
    authors: [
      { name: "Aisha Abimbola Adaranijo" },
      { name: "Jimoh Amzat" },
      { name: "Dejo Abdulrahman" },
      { name: "Kehinde Kanmodi" },
    ],
    summary:
      "This study examines how women with breast cancer understand and negotiate their identities in relation to the changing realities of diagnosis and treatment.",
    url: "",
    featured: true,
    fullTextAvailable: false,
  },
  {
    id: "intergroup-relations-in-nigeria",
    title:
      "Intergroup Relations in Nigeria: Understanding the Dynamics, Challenges and Opportunities from Social Media Analysis",
    type: "Book Chapter",
    publication: "",
    year: 2024,
    month: 1,
    authors: [
      { name: "Gbenga Ibileye" },
      { name: "Aisha Abimbola Adaranijo" },
    ],
    summary:
      "This chapter explores the dynamics and nuances of language used in the expression of opinions concerning a topical Nigerian issue among elite users on X, formerly known as Twitter.",
    url: "",
    featured: false,
    fullTextAvailable: false,
  },
  {
    id: "doing-grounded-theory-research",
    title:
      "DOING GROUNDED THEORY RESEARCH: AN ILLUSTRATIVE STUDY ON WOMEN LIVING WITH BREAST CANCER IN NIGERIA",
    type: "Journal Article",
    publication: "Ibadan Journal of Sociology",
    year: 2023,
    month: 10,
    authors: [
      { name: "Aisha Abimbola Adaranijo" },
      { name: "Dejo Abdulrahman" },
      { name: "Jimoh Amzat" },
    ],
    summary:
      "This article presents a worked example of grounded theory research and demonstrates how theory or models can be inductively derived from qualitative data.",
    url: "",
    featured: true,
    fullTextAvailable: false,
  },
  {
    id: "african-sociology-of-health",
    title: "African Sociology of Health and Well-Being",
    type: "Book Chapter",
    publication: "",
    year: 2022,
    month: 8,
    authors: [
      { name: "Jimoh Amzat" },
      { name: "Oliver Razum" },
      { name: "Aisha Abimbola Adaranijo" },
    ],
    summary:
      "This chapter presents a critical and macro-level sociological examination of health and well-being in Africa, focusing on the social context of health and disease, social life, institutions, and human health behaviors.",
    url: "",
    featured: false,
    fullTextAvailable: false,
  },
  {
    id: "three-years-training-rec",
    title:
      "Impact of Three Years Training on Operations Capacities of Research Ethics Committees in Nigeria",
    type: "Journal Article",
    publication: "Developing World Bioethics",
    year: 2012,
    month: 9,
    authors: [
      { name: "Morenike Oluwatoyin Folayan" },
      { name: "Aisha Abimbola Adaranijo" },
      { name: "Florita Durueke" },
      { name: "Olayide Akanni" },
      { name: "Additional co-authors" },
    ],
    summary:
      "This paper examines a three-year capacity-building project designed to strengthen the operational capacities of Research Ethics Committees in Nigeria.",
    url: "",
    featured: false,
    fullTextAvailable: false,
  },
  {
    id: "building-communities-hiv-prevention",
    title: "Building Communities’ Understanding on New HIV Prevention Technologies",
    type: "Conference Paper",
    publication: "",
    year: 2011,
    month: 11,
    authors: [
      { name: "Aisha Abimbola Adaranijo" },
      { name: "Morenike Oluwatoyin Folayan" },
      { name: "Florita Durueke" },
      { name: "Augustina Amuamuziam" },
    ],
    summary:
      "This conference contribution focused on building community understanding of emerging HIV prevention technologies and the importance of research literacy.",
    url: "",
    featured: false,
    fullTextAvailable: false,
  },
  {
    id: "empowering-msm-hiv-prevention",
    title:
      "Empowering MSM to Engage in HIV Prevention, Treatment, Care, Support and Research Programmes",
    type: "Conference Paper",
    publication: "",
    year: 2011,
    month: 9,
    authors: [
      { name: "Morenike Oluwatoyin Folayan" },
      { name: "Audu Etsegbe Kadiri" },
      { name: "Augustina Amuamuziam" },
      { name: "Aisha Abimbola Adaranijo" },
    ],
    summary:
      "This work focused on strengthening HIV prevention, treatment, care, support, and research literacy among underserved communities.",
    url: "",
    featured: false,
    fullTextAvailable: false,
  },
];

export const publicationTypes = [
  "Journal Article",
  "Book Chapter",
  "Conference Paper",
] as const;

/** Ascending list of years represented in the publication data. */
export const publicationYears = Array.from(
  new Set(publications.map((p) => p.year))
).sort((a, b) => a - b);

export function formatPublicationDate(p: Publication): string {
  const date = new Date(Date.UTC(p.year, p.month - 1, 1));
  return new Intl.DateTimeFormat("en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}
