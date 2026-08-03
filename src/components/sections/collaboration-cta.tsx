import { Mail } from "lucide-react";
import Reveal from "@/components/reveal";
import { ButtonLink } from "@/components/button";

export default function CollaborationCta() {
  return (
    <section className="bg-white">
      <div className="container-academic py-16 sm:py-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-line bg-warm px-8 py-14 text-center sm:px-14">
            <div
              className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-teal-soft"
              aria-hidden="true"
            />
            <div
              className="absolute -bottom-20 -left-16 h-64 w-64 rounded-full border border-teal/10"
              aria-hidden="true"
            />
            <div className="relative mx-auto max-w-2xl">
              <p className="eyebrow">Collaboration</p>
              <h2 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-navy text-balance sm:text-4xl">
                Open to Research and Academic Collaboration
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
                The website provides a platform for researchers, students, institutions, and
                academic partners interested in engaging with her areas of research and
                scholarly work.
              </p>
              <div className="mt-8 flex justify-center">
                <ButtonLink href="/contact">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Get in Touch
                </ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
