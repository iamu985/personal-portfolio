# Portfolio

A static-first personal portfolio built with **Astro**, **React islands**, **Tailwind CSS v4**, and **Supabase**, deployed to **Cloudflare Pages**. Content (resume, experience, skills, certifications, settings, resume PDFs) is managed through an authenticated admin panel backed by Supabase, and rendered at build time for performance and SEO.

## Tech stack

- **Astro 5** (static output, Cloudflare adapter) — pages, layouts, content collections
- **React 19** — interactive islands (business card, admin panel, search)
- **Tailwind CSS v4** — styling
- **Supabase** — Postgres, GitHub OAuth, Storage (resume PDFs, images, certificates)
- **Framer Motion** — business card interactions
- **Fuse.js** — client-side search
- **Vitest** — unit tests · **Playwright (Firefox)** — e2e tests

## Project structure

The codebase follows a layered architecture:

```
src/
├── domain/          # Entities and value objects (framework-agnostic)
├── application/     # Pure business logic (transforms, SEO, analytics, ranking)
├── infrastructure/  # Supabase clients, repositories, generated DB types
├── presentation/    # Astro layouts and components
├── ui/              # React islands and client scripts
├── pages/           # Astro routes
├── content/         # Markdown/MDX collections (blog, projects, notes)
└── config/          # Centralized site content
tests/
├── unit/            # Vitest unit tests for application logic
└── e2e/             # Playwright (Firefox) browser tests
```

## Prerequisites

- Node.js 18+ and npm
- A Supabase project (or access to the existing one)

## Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment variables**

   Copy `.env.example` to `.env` and fill in the values:

   ```bash
   cp .env.example .env
   ```

   | Variable | Scope | Purpose |
   | --- | --- | --- |
   | `PUBLIC_SUPABASE_URL` | public | Supabase project URL |
   | `PUBLIC_SUPABASE_PUBLISHABLE_KEY` | public | Supabase publishable (anon) key |
   | `SUPABASE_SECRET_KEY` | server-only | Used by server actions / contact route — never expose |
   | `PUBLIC_CF_ANALYTICS_TOKEN` | public (optional) | Cloudflare Web Analytics beacon token |

3. **Run the dev server**

   ```bash
   npm run dev
   ```

   The site is served at `http://localhost:4321`.

## Database & storage (Supabase)

Schema and storage are provisioned via three migrations (applied through the Supabase MCP / dashboard SQL editor):

- `resume_platform_schema` — core tables: `profiles`, `experience`, `education`, `skills`, `certifications`, `social_links`, `resume_files`, `site_settings`, `admin_users`
- `storage_buckets` — public buckets: `profile-images`, `media`, `resume-files`, `certificates`
- `security_hardening` — RLS policies; storage writes are gated by `private.is_site_owner()`

Key schema notes:

- `experience.achievements` is a `text[]` and uses `sort_order` for ordering.
- `education` uses integer `start_year` / `end_year` (no month/day).
- `site_settings` stores `key` + JSON `value` (e.g. `availability`, `hero_stats_overrides`).
- `resume_files` tracks uploaded PDFs with an `is_current` flag.

To regenerate TypeScript types after schema changes, generate them from Supabase and replace `src/infrastructure/supabase/database.types.ts`.

## Admin panel

- Route: `/admin` (disallowed in `robots.txt`).
- Auth: **GitHub OAuth** via Supabase. Only users present in the `admin_users` table (enforced by `private.is_site_owner()`) can write data or upload files.
- Editors: Profile, Experience, Education, Skills, Certifications, Social Links, Resume Files (PDF upload), and Site Settings (JSON).

To grant admin access, add the GitHub user's Supabase auth id to the `admin_users` table.

## Testing

```bash
npm run check      # Astro + TypeScript type checking
npm run test       # Vitest unit tests
npm run test:e2e   # Playwright e2e tests (Firefox)
```

The Playwright config targets **Firefox** and auto-starts the dev server. Install the browser once with:

```bash
npx playwright install firefox
```

## Build

```bash
npm run build      # outputs to dist/
npm run preview    # preview the production build
```

## SEO & analytics

- **JSON-LD**: `Person` (home), `BlogPosting` (blog posts), `SoftwareSourceCode` (projects), and `BreadcrumbList`.
- **Open Graph / Twitter**: static card at `public/images/og-image.png` (1200×630), referenced with absolute URLs.
- **Sitemap**: generated via `@astrojs/sitemap` (`sitemap-index.xml`).
- **robots.txt**: allows all, disallows `/admin`, references the sitemap.
- **Cloudflare Web Analytics**: injected only when `PUBLIC_CF_ANALYTICS_TOKEN` is set. Custom events (`resume_download`, `github_click`, etc.) are wired via `data-analytics-event` attributes and the typed `trackEvent` helper.

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for Cloudflare Pages configuration, environment variables, KV bindings, and Supabase OAuth redirect setup.
