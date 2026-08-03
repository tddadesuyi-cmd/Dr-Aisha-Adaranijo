import Reveal from "@/components/reveal";
import { profileStats, statsNote } from "@/data/profile";

export default function Stats() {
  return (
    <section className="bg-white">
      <div className="container-academic py-14 sm:py-16">
        <Reveal>
          <dl className="grid gap-8 rounded-3xl border border-line bg-warm px-8 py-10 sm:grid-cols-3 sm:gap-6 sm:px-12">
            {profileStats.map((stat) => (
              <div key={stat.id} className="text-center">
                <dd className="font-serif text-5xl font-semibold tracking-tight text-navy sm:text-6xl">
                  {stat.value}
                </dd>
                <dt className="mt-2 text-sm font-medium uppercase tracking-[0.18em] text-muted">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-4 text-center text-xs leading-relaxed text-muted">
            {statsNote}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
