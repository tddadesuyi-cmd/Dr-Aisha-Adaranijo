# Aisha Abimbola Adaranijo — Academic Portfolio Website

An independent academic portfolio website for **Dr. Aisha Abimbola Adaranijo**, a researcher
affiliated with the Federal University Lokoja, Nigeria.

The site presents her research profile, publications, research interests, and professional
identity in a clean, scholarly, and accessible design.

> This is an **independent academic portfolio** and is not an official website of the Federal
> University Lokoja.

---

## Table of Contents

1. [Project overview](#project-overview)
2. [Technology stack](#technology-stack)
3. [Pages](#pages)
4. [Getting started](#getting-started)
5. [Development commands](#development-commands)
6. [Production build](#production-build)
7. [Environment variables](#environment-variables)
8. [Contact form setup](#contact-form-setup)
9. [Updating profile information](#updating-profile-information)
10. [Adding publications](#adding-publications)
11. [Adding publication links](#adding-publication-links)
12. [Replacing the profile photograph](#replacing-the-profile-photograph)
13. [Contact details](#contact-details)
14. [SEO](#seo)
15. [Accessibility](#accessibility)
16. [Deployment](#deployment)

---

## Project overview

- Next.js (App Router) server-rendered pages for fast load times and strong SEO.
- All content is stored in central TypeScript data files, so updating the site does not
  require editing page components.
- Publication links and personal details are kept as clearly marked placeholders until
  verified information is provided.

## Technology stack

- [Next.js](https://nextjs.org) (App Router) — React framework
- [TypeScript](https://www.typescriptlang.org) — typed codebase
- [Tailwind CSS](https://tailwindcss.com) v4 — styling
- [Framer Motion](https://www.framer.com/motion) — subtle, reduced-motion-aware animations
- [lucide-react](https://lucide.dev) — icons
- Google Fonts via `next/font` (Playfair Display + Inter)

## Pages

| Page              | Route             |
| ----------------- | ----------------- |
| Home              | `/`               |
| About             | `/about`          |
| Research          | `/research`       |
| Publications      | `/publications`   |
| Contact           | `/contact`        |
| Privacy Policy    | `/privacy-policy` |
| 404 / Not Found   | custom            |

## Getting started

Requirements: **Node.js 18.18+** (Node 20+ recommended).

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Development commands

| Command            | Description                        |
| ------------------ | ---------------------------------- |
| `npm run dev`      | Start the development server       |
| `npm run build`    | Create a production build          |
| `npm run start`    | Serve the production build         |
| `npm run lint`     | Lint the codebase with ESLint      |
| `npm run typecheck`| Type-check with `tsc --noEmit`     |

## Environment variables

Copy `.env.example` to `.env.local` and fill in values:

```bash
RESEND_API_KEY=            # Resend API key (for the contact form)
CONTACT_RECIPIENT_EMAIL=   # Where contact messages are delivered
CONTACT_FROM_EMAIL=        # Sender address (must be verified in Resend)
NEXT_PUBLIC_SITE_URL=      # e.g. https://www.example.com
```

Only `NEXT_PUBLIC_SITE_URL` is used in the frontend (for canonical URLs, sitemap, and
Open Graph metadata). Email credentials are only read by the server API route and are never
exposed to the browser.

## Contact form setup

The contact form posts to the API route at `src/app/api/contact/route.ts`.

1. Create a free account at [resend.com](https://resend.com).
2. Add and verify a domain (or use a verified sender address).
3. Set `RESEND_API_KEY`, `CONTACT_RECIPIENT_EMAIL`, and `CONTACT_FROM_EMAIL` in `.env.local`.
4. Restart the dev server.

If email credentials are **not** configured, the form still works in “development mode”:
it returns a success state with a clear notice that the message was not delivered. This lets
the site run without secrets in place.

## Updating profile information

All profile details live in `src/data/profile.ts`:

- Name, tagline, institution, site URL
- Navigation items
- Homepage statistics (publications / reads / citations)
- Research interests (home page cards)
- Contact information (professional email placeholder)
- Profile photograph flag

Edit values there and the whole site updates.

## Adding publications

Publications live in `src/data/publications.ts`.

Each publication is a typed object:

```ts
{
  id: "unique-slug",
  title: "Full title",
  type: "Journal Article",          // "Journal Article" | "Book Chapter" | "Conference Paper"
  publication: "Journal name",       // empty string if not applicable
  year: 2024,
  month: 9,                          // 1 = January … 12 = December
  authors: [{ name: "Author Name" }],
  summary: "Short summary.",
  url: "",                           // verified link, or empty string
  featured: false,                   // true shows the card on the home page
  fullTextAvailable: false,          // true shows an "Open Access" badge
}
```

Add a new object to the `publications` array. `featured: true` items (max 3) appear in the
home page “Featured Research” section automatically.

## Adding publication links

To add a verified link for a publication, set its `url` field to the full URL, for example:

```ts
url: "https://doi.org/10.1002/pon.xxxx",
```

Until a `url` is provided, the site displays **“Link Available Soon”** instead of inventing
a link. No fake URLs are ever rendered.

## Replacing the profile photograph

1. Add your image to `public/images/profile-photo.jpg` (or any name).
2. Open `src/data/profile.ts` and update:

```ts
export const profilePhoto = {
  src: "/images/profile-photo.jpg",
  alt: "Professional photograph of Aisha Abimbola Adaranijo",
  configured: true,   // ← set to true
};
```

A styled placeholder with a “Professional Photograph” label is shown until `configured` is
set to `true`. Images are served through `next/image` for automatic optimization.

## Contact details

The professional email address is intentionally left empty until verified. Add it in
`src/data/profile.ts`:

```ts
export const contactInfo = {
  professionalEmail: "official@example.com",
  ...
};
```

**Please provide verified contact details before publishing the website.** Social profile
links (Google Scholar, ResearchGate, ORCID, LinkedIn) can be added in `src/data/profile.ts`
under `siteConfig.socials` and the related URL fields. Empty/unconfigured links are never
shown as icons.

## SEO

- Per-page metadata (title, description, canonical) via the Next.js Metadata API.
- Open Graph and Twitter/X card metadata.
- `sitemap.xml` and `robots.txt` generated from `src/app/sitemap.ts` and `src/app/robots.ts`.
- Schema.org `Person` structured data (with institutional affiliation) on the home page in
  `src/app/page.tsx`.
- Semantic HTML and a single `h1` per page.

## Accessibility

- Semantic landmarks (`header`, `nav`, `main`, `footer`), skip link, and visible focus rings.
- Keyboard-accessible navigation and form controls with `aria-invalid` / `aria-describedby`
  error messaging.
- `prefers-reduced-motion` support for all Framer Motion animations.
- High-contrast text colours and responsive font sizing.

## Deployment

### Vercel (recommended)

1. Push the project to a Git repository.
2. Import the repository at [vercel.com](https://vercel.com).
3. Add the environment variables from [Environment variables](#environment-variables).
4. Deploy. The build command is `npm run build`.

### Other hosts (Node.js)

```bash
npm run build
npm run start   # serves the production build on port 3000
```

Point your domain’s DNS at the host and set `NEXT_PUBLIC_SITE_URL` to the production URL.
