import type { Metadata } from "next";
import { GraduationCap, Landmark, PenLine } from "lucide-react";
import Reveal from "@/components/reveal";
import { siteConfig } from "@/data/profile";

export const metadata: Metadata = {
  title: "About",
  description:
    "Academic biography of Dr. Aisha Abimbola Adaranijo — a researcher at the Federal University Lokoja whose interests include health and illness sociology, social problems, social psychology, and qualitative research.",
  alternates: { canonical: "/about" },
};

const researchAreas = [
  "Health and Illness Sociology",
  "Social Problems",
  "Social Psychology",
  "Qualitative Interpretation of Social Life",
  "Qualitative Analysis",
];

const expertiseAreas = [
  {
    title: "Health and Illness Sociology",
    description:
      "Examining the social, cultural, and institutional dimensions of health, illness, healthcare, and well-being.",
  },
  {
    title: "Social Problems",
    description:
      "Studying social conditions, inequalities, and institutional and community responses to social challenges.",
  },
  {
    title: "Social Psychology",
    description:
      "Exploring identity, perception, meaning-making, and the relationships between individuals and their social environments.",
  },
  {
    title: "Qualitative Research and Analysis",
    description:
      "Applying qualitative and interpretive methods, including grounded theory, to the study of lived experience.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-warm">
        <div className="container-academic py-16 sm:py-20">
          <Reveal>
            <p className="eyebrow">About</p>
            <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-navy text-balance sm:text-5xl">
              About Dr. Aisha Abimbola Adaranijo
            </h1>
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
              Dr. Aisha Abimbola Adaranijo is a dedicated researcher with diverse interests
              spanning health and illness sociology, social problems, social psychology, and
              the qualitative interpretation of social life.
            </p>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
              Her academic work is focused on understanding the complex interactions between
              social experiences, cultural contexts, institutions, health, identity, and human
              well-being.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white">
        <div className="container-academic grid gap-12 py-16 lg:grid-cols-[1fr_320px] lg:py-24">
          <div className="space-y-14">
            <Reveal>
              <div className="grid gap-8 sm:grid-cols-2">
                <div className="rounded-2xl border border-line bg-warm p-7">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-teal-soft text-teal">
                    <GraduationCap className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h2 className="mt-4 font-serif text-xl font-semibold text-navy">Academic Identity</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    A researcher with a Doctor of Philosophy degree whose work spans sociology of
                    health and illness, social problems, social psychology, and qualitative
                    interpretation of social life.
                  </p>
                </div>
                <div className="rounded-2xl border border-line bg-warm p-7">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-teal-soft text-teal">
                    <PenLine className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h2 className="mt-4 font-serif text-xl font-semibold text-navy">Research Perspective</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    Her work is grounded in the belief that social life must be understood through
                    the lived experiences, narratives, and meaning-making of the people who inhabit it.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal>
              <div className="max-w-3xl">
                <h2 className="font-serif text-2xl font-semibold text-navy sm:text-3xl">
                  Areas of Expertise
                </h2>
                <p className="mt-3 text-base leading-relaxed text-muted">
                  Her scholarly attention is organized around four interconnected areas of research
                  and inquiry.
                </p>
                <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                  {expertiseAreas.map((area) => (
                    <li
                      key={area.title}
                      className="rounded-2xl border border-line p-5 transition-colors hover:border-teal/40"
                    >
                      <h3 className="font-serif text-base font-semibold text-navy">{area.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{area.description}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal>
              <div className="max-w-3xl">
                <h2 className="font-serif text-2xl font-semibold text-navy sm:text-3xl">
                  Institutional Affiliation
                </h2>
                <div className="mt-6 flex items-start gap-5 rounded-2xl border border-line bg-warm p-7">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-soft text-teal">
                    <Landmark className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-navy">
                      {siteConfig.institution.name}
                    </h3>
                    <p className="mt-1 text-sm text-muted">{siteConfig.institution.location}</p>
                    <p className="mt-3 text-xs leading-relaxed text-muted">
                      Independent academic portfolio — not an official university website.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal>
              <div className="max-w-3xl rounded-2xl border border-dashed border-teal/40 bg-teal-soft/40 p-7">
                <h2 className="font-serif text-2xl font-semibold text-navy sm:text-3xl">
                  Professional Biography
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  A fuller professional biography will be added here once verified information —
                  such as academic background, positions held, and professional activities — is
                  confirmed and made available.
                </p>
                <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-xs font-medium text-muted">
                  Editable placeholder — awaiting verified biography details
                </p>
              </div>
            </Reveal>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-line bg-navy text-white p-7">
                <h2 className="font-serif text-xl font-semibold">Academic Profile</h2>
                <dl className="mt-6 space-y-5 text-sm">
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50">
                      Name
                    </dt>
                    <dd className="mt-1 text-white/90">Aisha Abimbola Adaranijo</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50">
                      Highest qualification
                    </dt>
                    <dd className="mt-1 text-white/90">Doctor of Philosophy</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50">
                      Institution
                    </dt>
                    <dd className="mt-1 text-white/90">{siteConfig.institution.name}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50">
                      Location
                    </dt>
                    <dd className="mt-1 text-white/90">{siteConfig.institution.location}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50">
                      Research areas
                    </dt>
                    <dd className="mt-2">
                      <ul className="flex flex-wrap gap-2">
                        {researchAreas.map((area) => (
                          <li
                            key={area}
                            className="rounded-full bg-white/10 px-3 py-1 text-xs text-teal-soft"
                          >
                            {area}
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                </dl>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}
