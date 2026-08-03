import Reveal from "@/components/reveal";
import SectionHeading from "@/components/section-heading";
import { ButtonLink } from "@/components/button";
import PublicationCard from "@/components/publication-card";
import { publications } from "@/data/publications";

export default function FeaturedResearch() {
  const featured = publications.filter((p) => p.featured).slice(0, 3);

  return (
    <section className="bg-warm">
      <div className="container-academic py-16 sm:py-24">
        <Reveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Selected Work"
              title="Featured Research"
              description="A selection of peer-reviewed journal articles and scholarly contributions."
            />
            <ButtonLink href="/publications" variant="ghost" className="shrink-0">
              View all publications
            </ButtonLink>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((publication, index) => (
            <Reveal key={publication.id} delay={index * 0.08} className="h-full">
              <PublicationCard publication={publication} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
