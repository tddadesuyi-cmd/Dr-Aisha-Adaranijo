import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Publication } from "@/types";
import { formatPublicationDate } from "@/data/publications";

interface PublicationCardProps {
  publication: Publication;
  showAuthors?: boolean;
}

export default function PublicationCard({
  publication: p,
  showAuthors = false,
}: PublicationCardProps) {
  const linkAvailable = Boolean(p.url);

  return (
    <article className="card-surface flex h-full flex-col p-6 sm:p-7">
      <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
        <span className="rounded-full bg-teal-soft px-3 py-1 text-teal">{p.type}</span>
        <span className="text-muted">{p.year}</span>
      </div>

      <h3 className="mt-4 font-serif text-lg font-semibold leading-snug text-navy">
        {p.title}
      </h3>

      {p.publication ? (
        <p className="mt-2 text-sm font-medium text-teal">{p.publication}</p>
      ) : null}

      {showAuthors && p.authors.length > 0 ? (
        <p className="mt-2 text-xs leading-relaxed text-muted">
          {p.authors.map((a) => a.name).join(", ")}
        </p>
      ) : null}

      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{p.summary}</p>

      <div className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-5">
        <span className="text-xs text-muted">{formatPublicationDate(p)}</span>
        {linkAvailable ? (
          <Link
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring inline-flex items-center gap-1 rounded-full bg-navy px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-navy-deep"
          >
            View Publication
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        ) : (
          <span
            aria-disabled="true"
            className="inline-flex items-center rounded-full border border-line px-4 py-2 text-xs font-medium text-muted"
            title="A verified link has not been provided yet"
          >
            Link Available Soon
          </span>
        )}
      </div>
    </article>
  );
}
