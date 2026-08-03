import type { Metadata } from "next";
import { ArrowRight, Compass } from "lucide-react";
import { ButtonLink } from "@/components/button";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="bg-warm">
      <div className="container-academic flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
        <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-teal-soft text-teal">
          <Compass className="h-8 w-8" aria-hidden="true" />
        </span>
        <p className="eyebrow mt-8">Error 404</p>
        <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-navy text-balance sm:text-5xl">
          Page Not Found
        </h1>
        <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
          The page you are looking for does not exist or may have been moved.
        </p>
        <div className="mt-8">
          <ButtonLink href="/">
            Return home
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
