import type { Metadata } from "next";
import Reveal from "@/components/reveal";
import { siteConfig } from "@/data/profile";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy policy for the independent academic portfolio website of Dr. Aisha Abimbola Adaranijo.",
  alternates: { canonical: "/privacy-policy" },
  robots: { index: false, follow: false },
};

export default function PrivacyPolicyPage() {
  const currentYear = new Date().getFullYear();

  return (
    <section className="bg-white">
      <div className="container-academic max-w-3xl py-16 sm:py-20">
        <Reveal>
          <p className="eyebrow">Privacy</p>
          <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-navy text-balance sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm text-muted">Last updated: {currentYear}</p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="prose-sm mt-10 space-y-8 text-sm leading-relaxed text-muted">
            <section>
              <h2 className="font-serif text-xl font-semibold text-navy">Overview</h2>
              <p className="mt-3">
                This is an independent academic portfolio website for {siteConfig.name}. This
                policy explains what information this website collects, how it is used, and the
                choices available to visitors.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-semibold text-navy">Contact form</h2>
              <p className="mt-3">
                When you use the contact form, you voluntarily provide your name, email address,
                institution or organisation, subject, and message. This information is used only
                to respond to your inquiry. It is not used for marketing, sold, or shared with
                third parties.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-semibold text-navy">Analytics and browsing</h2>
              <p className="mt-3">
                This website does not use invasive tracking. If hosting or analytics providers are
                added in the future, this policy will be updated accordingly.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-semibold text-navy">Your rights</h2>
              <p className="mt-3">
                You may request access to, correction of, or deletion of any personal information
                you have submitted, to the extent applicable by law, by contacting the site owner.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-semibold text-navy">Changes to this policy</h2>
              <p className="mt-3">
                This policy may be updated from time to time. Significant changes will be reflected
                by updating the “Last updated” date above.
              </p>
            </section>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
