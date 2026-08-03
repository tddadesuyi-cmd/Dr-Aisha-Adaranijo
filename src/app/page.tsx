import Hero from "@/components/sections/hero";
import Stats from "@/components/sections/stats";
import ResearchFocus from "@/components/sections/research-focus";
import FeaturedResearch from "@/components/sections/featured-research";
import Philosophy from "@/components/sections/philosophy";
import CollaborationCta from "@/components/sections/collaboration-cta";
import JsonLd from "@/components/json-ld";
import { researchInterests, siteConfig } from "@/data/profile";

const jsonLd: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@type": "Person",
  honorificPrefix: "Dr.",
  name: "Aisha Abimbola Adaranijo",
  description: siteConfig.description,
  url: siteConfig.siteUrl,
  jobTitle: "Researcher",
  knowsAbout: researchInterests.map((interest) => interest.title),
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: siteConfig.institution.name,
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.institution.location,
      addressCountry: "NG",
    },
  },
  sameAs: siteConfig.socials.map((social) => social.href),
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <Hero />
      <Stats />
      <ResearchFocus />
      <FeaturedResearch />
      <Philosophy />
      <CollaborationCta />
    </>
  );
}
