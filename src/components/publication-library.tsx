"use client";

import { useDeferredValue, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Search, X } from "lucide-react";
import {
  formatPublicationDate,
  publicationTypes,
  publicationYears,
  publications,
} from "@/data/publications";
import type { PublicationType } from "@/types";

export default function PublicationLibrary() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState<PublicationType | "">("");
  const [year, setYear] = useState<number | "">("");
  const deferredQuery = useDeferredValue(query);
  const reduceMotion = useReducedMotion();

  const filtered = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return publications
      .filter((p) => {
        if (type && p.type !== type) return false;
        if (year && p.year !== year) return false;
        if (q) {
          const haystack = [p.title, p.publication, p.summary, ...p.authors.map((a) => a.name)]
            .join(" ")
            .toLowerCase();
          if (!haystack.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => b.year - a.year || b.month - a.month);
  }, [deferredQuery, type, year]);

  const hasFilters = query !== "" || type !== "" || year !== "";

  const clearFilters = () => {
    setQuery("");
    setType("");
    setYear("");
  };

  return (
    <div>
      <div className="grid gap-4 rounded-2xl border border-line bg-warm p-5 sm:grid-cols-[1fr_auto_auto] sm:items-end">
        <div>
          <label
            htmlFor="publication-search"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.18em] text-muted"
          >
            Search publications
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              id="publication-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by title, author, journal, or keyword…"
              className="focus-ring w-full rounded-full border border-line bg-white py-3 pl-10 pr-4 text-sm text-ink placeholder:text-muted/70"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="publication-type"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.18em] text-muted"
          >
            Type
          </label>
          <select
            id="publication-type"
            value={type}
            onChange={(event) => setType(event.target.value as PublicationType | "")}
            className="focus-ring w-full rounded-full border border-line bg-white px-4 py-3 text-sm text-ink sm:w-44"
          >
            <option value="">All types</option>
            {publicationTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="publication-year"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.18em] text-muted"
          >
            Year
          </label>
          <select
            id="publication-year"
            value={year}
            onChange={(event) => setYear(event.target.value ? Number(event.target.value) : "")}
            className="focus-ring w-full rounded-full border border-line bg-white px-4 py-3 text-sm text-ink sm:w-40"
          >
            <option value="">All years</option>
            {publicationYears.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted" aria-live="polite">
          Showing <span className="font-semibold text-navy">{filtered.length}</span> of{" "}
          {publications.length} publications
        </p>
        {hasFilters ? (
          <button
            type="button"
            onClick={clearFilters}
            className="focus-ring inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-sm font-medium text-muted transition-colors hover:border-teal hover:text-teal"
          >
            <X className="h-4 w-4" aria-hidden="true" />
            Clear filters
          </button>
        ) : null}
      </div>

      <AnimatePresence mode="popLayout">
        {filtered.length > 0 ? (
          <ul className="mt-8 space-y-5">
            {filtered.map((p, index) => {
              const linkAvailable = Boolean(p.url);
              return (
                <motion.li
                  key={p.id}
                  layout={!reduceMotion}
                  initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3, delay: Math.min(index * 0.03, 0.2) }}
                  className="card-surface p-6 sm:p-8"
                >
                  <article>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
                      <span className="rounded-full bg-teal-soft px-3 py-1 text-teal">{p.type}</span>
                      <span className="rounded-full bg-warm px-3 py-1 text-muted">{p.year}</span>
                      {p.fullTextAvailable ? (
                        <span className="rounded-full border border-gold/40 px-3 py-1 text-gold">
                          Open Access
                        </span>
                      ) : null}
                    </div>

                    <h3 className="mt-4 font-serif text-xl font-semibold leading-snug text-navy text-balance">
                      {p.title}
                    </h3>

                    {p.publication ? (
                      <p className="mt-2 text-sm font-medium text-teal">{p.publication}</p>
                    ) : null}

                    <p className="mt-3 text-sm leading-relaxed text-muted">{p.summary}</p>

                    <p className="mt-4 text-xs leading-relaxed text-muted">
                      <span className="font-semibold text-navy">Authors:</span>{" "}
                      {p.authors.map((a) => a.name).join(", ")}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
                      <span className="text-xs text-muted">{formatPublicationDate(p)}</span>
                      {linkAvailable ? (
                        <Link
                          href={p.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="focus-ring inline-flex items-center gap-1 rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-deep"
                        >
                          View Publication
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      ) : (
                        <span
                          aria-disabled="true"
                          title="A verified link has not been provided yet"
                          className="inline-flex items-center rounded-full border border-line px-5 py-2.5 text-sm font-medium text-muted"
                        >
                          Link Available Soon
                        </span>
                      )}
                    </div>
                  </article>
                </motion.li>
              );
            })}
          </ul>
        ) : (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 rounded-2xl border border-dashed border-line bg-warm px-8 py-16 text-center"
          >
            <p className="font-serif text-xl font-semibold text-navy">No publications found</p>
            <p className="mt-2 text-sm text-muted">
              Try adjusting your search terms or clearing the filters.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="focus-ring mt-6 inline-flex items-center gap-1.5 rounded-full border border-navy/25 px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-white"
            >
              Clear all filters
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
