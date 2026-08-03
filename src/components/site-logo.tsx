import Link from "next/link";
import { siteConfig } from "@/data/profile";

interface SiteLogoProps {
  variant?: "dark" | "light";
}

export default function SiteLogo({ variant = "dark" }: SiteLogoProps) {
  const isLight = variant === "light";

  return (
    <Link href="/" className="focus-ring group inline-flex flex-col rounded-md" aria-label={`${siteConfig.name} — home`}>
      <span
        className={`font-serif text-lg leading-snug tracking-tight transition-colors sm:text-xl ${
          isLight ? "text-white" : "text-navy"
        }`}
      >
        Aisha Abimbola Adaranijo
      </span>
      <span className={`text-[0.65rem] font-medium uppercase tracking-[0.18em] ${isLight ? "text-teal-soft" : "text-teal"}`}>
        Researcher | Sociologist | Academic
      </span>
    </Link>
  );
}
