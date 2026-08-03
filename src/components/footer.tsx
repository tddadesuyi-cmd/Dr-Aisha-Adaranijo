import Link from "next/link";
import { navigation, siteConfig } from "@/data/profile";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-deep text-white">
      <div className="container-academic grid gap-12 py-16 md:grid-cols-3">
        <div>
          <p className="font-serif text-xl tracking-tight">Aisha Abimbola Adaranijo</p>
          <p className="mt-2 text-xs font-medium uppercase tracking-[0.18em] text-teal-soft">
            Researcher | Sociologist | Academic
          </p>
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/70">
            An academic portfolio presenting her research profile, publications, and scholarly interests.
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">Navigate</p>
          <ul className="mt-4 space-y-3">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-white/80 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">Institution</p>
          <p className="mt-4 text-sm leading-relaxed text-white/80">
            {siteConfig.institution.name}
            <br />
            {siteConfig.institution.location}
          </p>
          <Link
            href="/privacy-policy"
            className="focus-ring mt-6 inline-block rounded-sm text-sm text-teal-soft underline-offset-4 transition-colors hover:text-white"
          >
            Privacy Policy
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-academic flex flex-col gap-2 py-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} Aisha Abimbola Adaranijo. All rights reserved.</p>
          <p>This is an independent academic portfolio website.</p>
        </div>
      </div>
    </footer>
  );
}
