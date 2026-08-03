/**
 * Detailed descriptions used on the Research page.
 * Keyed by the `slug` of each entry in `researchInterests`.
 */
export const researchAreas: Record<
  string,
  { heading: string; intro: string; topics: string[] }
> = {
  "health-illness-sociology": {
    heading: "Health and Illness Sociology",
    intro:
      "Her sociological interest in health examines how social structures, cultural meanings, and institutional practices shape the experience of health, disease, and healthcare.",
    topics: [
      "Health and disease",
      "Illness experiences",
      "Healthcare systems",
      "Cultural interpretations of illness",
      "Health behavior",
      "Patient narratives",
      "Social determinants of health",
      "Human well-being",
    ],
  },
  "social-problems": {
    heading: "Social Problems",
    intro:
      "Her research addresses the social conditions and structural challenges that affect individuals and communities, and how institutions respond to them.",
    topics: [
      "Social inequalities",
      "Social challenges",
      "Institutional responses",
      "Community experiences",
      "Social change",
    ],
  },
  "social-psychology": {
    heading: "Social Psychology",
    intro:
      "Her interest in social psychology explores how individuals interpret, experience, and act within their social worlds.",
    topics: [
      "Social identity",
      "Meaning-making",
      "Social interaction",
      "Perception",
      "Behavior",
      "Individual and group experiences",
    ],
  },
  "qualitative-interpretation": {
    heading: "Qualitative Interpretation of Social Life",
    intro:
      "Her methodological commitment centers on qualitative inquiry as a way of understanding how people make sense of their lives, relationships, and identities.",
    topics: [
      "Lived experiences",
      "Narratives",
      "Meaning-making",
      "Identity",
      "Qualitative inquiry",
      "Grounded theory",
      "Interpretive research",
    ],
  },
};

export const researchThemes = [
  {
    title: "Lived Experiences",
    description: "Understanding health and social life from the perspective of those who live it.",
  },
  {
    title: "Narratives and Meaning-Making",
    description: "Tracing how people construct meaning through stories and shared social context.",
  },
  {
    title: "Identity and Self",
    description: "Exploring how identities are shaped, negotiated, and expressed through social life.",
  },
  {
    title: "Institutions and Society",
    description: "Examining how institutions and social structures shape individual and community outcomes.",
  },
  {
    title: "Qualitative Inquiry",
    description: "Applying interpretive and grounded theory methods to social and health questions.",
  },
  {
    title: "Social Determinants",
    description: "Investigating the social, cultural, and structural conditions that influence health and well-being.",
  },
] as const;
