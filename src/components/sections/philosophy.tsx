import Reveal from "@/components/reveal";
import ResearchBackdrop from "@/components/research-backdrop";

export default function Philosophy() {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div className="absolute inset-0 opacity-20" aria-hidden="true">
        <ResearchBackdrop />
      </div>
      <div className="container-academic relative py-20 sm:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <p className="eyebrow">Research Philosophy</p>
            <blockquote className="mt-6 font-serif text-2xl font-medium leading-relaxed text-balance sm:text-3xl lg:text-[2.15rem]">
              “My academic pursuits are aimed at comprehending the intricate interactions
              between health, illness, identity, social institutions, culture, and human
              experience, and their broader implications for human well-being and society.”
            </blockquote>
            <p className="mt-8 text-sm text-white/60">
              Editorial statement, reflecting Dr. Adaranijo’s research orientation.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
