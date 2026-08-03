import type { Metadata } from "next";
import { Landmark, Mail } from "lucide-react";
import Reveal from "@/components/reveal";
import ContactForm from "@/components/contact-form";
import { contactInfo } from "@/data/profile";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Dr. Aisha Abimbola Adaranijo for academic inquiries, research collaboration, scholarly engagement, or other professional communication.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-warm">
        <div className="container-academic py-16 sm:py-20">
          <Reveal>
            <p className="eyebrow">Contact</p>
            <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-navy text-balance sm:text-5xl">
              Get in Touch
            </h1>
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
              For academic inquiries, research collaboration, scholarly engagement, or other
              professional communication, please use the contact form below.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white">
        <div className="container-academic grid gap-10 py-16 lg:grid-cols-[1fr_340px] lg:py-24">
          <Reveal>
            <ContactForm />
          </Reveal>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-line bg-warm p-7">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-teal-soft text-teal">
                  <Mail className="h-6 w-6" aria-hidden="true" />
                </span>
                <h2 className="mt-4 font-serif text-xl font-semibold text-navy">
                  Professional Email
                </h2>
                {contactInfo.professionalEmail ? (
                  <a
                    href={`mailto:${contactInfo.professionalEmail}`}
                    className="focus-ring mt-2 inline-block break-all text-sm font-medium text-teal hover:underline"
                  >
                    {contactInfo.professionalEmail}
                  </a>
                ) : (
                  <p className="mt-2 text-sm text-muted">
                    <span className="font-medium text-navy">[Email address to be added]</span> —
                    awaiting verified contact details.
                  </p>
                )}
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="rounded-2xl border border-line bg-warm p-7">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-teal-soft text-teal">
                  <Landmark className="h-6 w-6" aria-hidden="true" />
                </span>
                <h2 className="mt-4 font-serif text-xl font-semibold text-navy">Institution</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {contactInfo.institutionName}
                  <br />
                  {contactInfo.institutionLocation}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="rounded-xl border border-dashed border-gold/50 bg-gold/5 px-4 py-3 text-xs leading-relaxed text-muted">
                {contactInfo.privacyNote}
              </p>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}
