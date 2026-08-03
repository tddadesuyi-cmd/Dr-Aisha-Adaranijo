import type { Metadata } from "next";
import Reveal from "@/components/reveal";
import PublicationLibrary from "@/components/publication-library";

export const metadata: Metadata = {
  title: "Publications",
  description:
    "A searchable and filterable selection of scholarly publications and academic contributions by Dr. Aisha Abimbola Adaranijo.",
  alternates: { canonical: "/publications" },
};

export default function PublicationsPage() {
  return (
    <section className="bg-white">
      <div className="container-academic py-16 sm:py-20">
        <Reveal>
          <p className="eyebrow">Publications</p>
          <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-navy text-balance sm:text-5xl">
            Publications
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
            A selection of scholarly publications and academic contributions by Dr. Aisha
            Abimbola Adaranijo.
          </p>
        </Reveal>

        <div className="mt-12">
          <Reveal delay={0.1}>
            <PublicationLibrary />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
