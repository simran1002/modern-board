# JobBoard

A modern, full-stack **job board** built with Next.js 16, Prisma, PostgreSQL, and shadcn/ui.
Browse and filter openings, read rich job detail pages, apply in seconds, and post new roles — with a polished, responsive UI and light/dark themes.

> Live demo: **_add your Vercel URL here after deploying_**

---

## ✨ Features

| Area | What it does |
| --- | --- |
| **Job listing** | Server-rendered list of openings with company logos, salary, tags, and "posted X ago" timestamps. Featured jobs are highlighted and sorted first. |
| **Search** | Debounced full-text search across title, company, location, description, and tags. |
| **Filters** | Filter by employment type, experience level, and remote-only. State lives in the URL, so filtered views are shareable and back/forward works. |
| **Sorting** | Sort by newest or top salary. |
| **Job detail pages** | Dedicated route per job (`/jobs/[id]`) with full description, requirements checklist, salary, and metadata. SEO metadata generated per job. |
| **Apply flow** | Modal application form with client + server validation; submissions are persisted to the database. Toast feedback on success/error. |
| **Post a job** | A full form to create a new listing (`/post`) that writes to the database and redirects to the new job. |
| **⌘K command palette** | Press `⌘K` / `Ctrl+K` anywhere to fuzzy-search every job and jump to it, or run quick actions (post a job, view saved, toggle theme). |
| **Save / bookmark jobs** | Bookmark any job; saved jobs persist in your browser and get their own **Saved** view. |
| **Skill-match scoring** | Add your skills once and every job shows a live **% match**; sort the board by **Best match**. |
| **Applied tracking** | After you apply, the job is marked **Applied ✓** across the app and you can't double-apply. |
| **Similar roles** | Each job detail page suggests related openings that share skills. |
| **Dark mode** | System-aware light/dark theme with a toggle, powered by `next-themes`. |
| **Polish** | Loading skeletons, empty states, a custom 404 page, accessible labels, and mobile-first responsive layout. |

See [`docs/FEATURES.md`](docs/FEATURES.md) for a detailed, screen-by-screen breakdown.

---

## 🧱 Tech stack

- **[Next.js 16](https://nextjs.org)** (App Router, Server Components, Route Handlers)
- **[React 19](https://react.dev)** + **TypeScript**
- **[Tailwind CSS v4](https://tailwindcss.com)** + **[shadcn/ui](https://ui.shadcn.com)** (Base UI primitives)
- **[Prisma ORM](https://www.prisma.io)** with **PostgreSQL**
- **[lucide-react](https://lucide.dev)** icons, **[sonner](https://sonner.emilkowal.ski)** toasts, **[next-themes](https://github.com/pacocoursey/next-themes)**
- **GitHub Actions** CI/CD → **Vercel** hosting

---

## 🚀 Getting started (local development)

### Prerequisites

- **Node.js 20+**
- **Docker** (for a local PostgreSQL database) — or any Postgres instance.

### 1. Install dependencies

```bash
npm install
```

### 2. Start a local PostgreSQL database

The easiest way is Docker:

```bash
docker run -d --name jobboard-pg \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_DB=jobboard \
  -p 5433:5432 postgres:16-alpine
```

### 3. Configure environment variables

Copy the example file and adjust if needed:

```bash
cp .env.example .env
```

The default `DATABASE_URL` matches the Docker command above:

```
DATABASE_URL="postgresql://postgres:postgres@localhost:5433/jobboard?schema=public"
```

### 4. Create the schema and seed data

```bash
npm run db:push   # sync the Prisma schema to the database
npm run db:seed   # insert 12 realistic sample jobs
```

### 5. Run the dev server

```bash
npm run dev
```

Open **http://localhost:3000**.

---

## 📜 Available scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the development server. |
| `npm run build` | Generate the Prisma client and build for production. |
| `npm run start` | Start the production server (after `build`). |
| `npm run lint` | Run ESLint. |
| `npm run typecheck` | Type-check with `tsc --noEmit`. |
| `npm run db:push` | Push the Prisma schema to the database. |
| `npm run db:seed` | Seed the database with sample jobs. |
| `npm run db:studio` | Open Prisma Studio to browse data. |

---

## 🗂️ Project structure

```
src/
├── app/
│   ├── page.tsx              # Home: hero, filters, job list
│   ├── jobs/[id]/page.tsx    # Job detail page
│   ├── post/page.tsx         # "Post a job" form
│   ├── api/
│   │   ├── jobs/route.ts         # GET (list/filter) + POST (create)
│   │   └── applications/route.ts # POST (apply)
│   ├── loading.tsx           # Home loading skeleton
│   ├── not-found.tsx         # Custom 404
│   └── layout.tsx            # Root layout, theme, header/footer, toaster
├── components/
│   ├── job-card.tsx          # A job in the list
│   ├── job-filters.tsx       # Search + filter bar (URL-driven)
│   ├── apply-dialog.tsx      # Application modal
│   ├── site-header.tsx / site-footer.tsx
│   ├── theme-provider.tsx / theme-toggle.tsx
│   └── ui/                   # shadcn/ui components
├── lib/
│   ├── prisma.ts             # Prisma client singleton
│   ├── jobs.ts               # Data access + filtering
│   └── format.ts             # Salary/date/label formatting helpers
prisma/
├── schema.prisma             # Job + Application models
└── seed.ts                   # Seed script
```

---

## 🔌 API reference

| Method | Route | Body | Description |
| --- | --- | --- | --- |
| `GET` | `/api/jobs` | — (query params: `q`, `type`, `level`, `remote`, `sort`) | List/filter jobs. |
| `POST` | `/api/jobs` | `{ title, company, location, description, type?, level?, remote?, salaryMin?, salaryMax?, tags?, requirements?, companyLogo? }` | Create a job. |
| `POST` | `/api/applications` | `{ jobId, name, email, coverLetter?, resumeUrl? }` | Submit an application. |

All write endpoints validate input and return descriptive `400`/`404` errors.

---

## 🔁 CI/CD

Continuous integration and deployment run on **GitHub Actions** — see
[`.github/workflows/ci.yml`](.github/workflows/ci.yml).

- **On every push and PR to `main`:** install, **lint**, **typecheck**, and **build**.
- **On push to `main` (after checks pass):** deploy to **Vercel production** via the Vercel CLI.

See [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) for the full deployment guide, including
the required GitHub secrets and how to provision the production database.

---

## 📦 Deployment (summary)

1. Provision a production PostgreSQL database (e.g. **Neon** or **Vercel Postgres**).
2. Import the repo into **Vercel** and set the `DATABASE_URL` environment variable.
3. Run `prisma db push` and the seed once against the production database.
4. Add `VERCEL_TOKEN`, `VERCEL_ORG_ID`, and `VERCEL_PROJECT_ID` as GitHub repo secrets so the
   pipeline can deploy.

Full step-by-step instructions live in [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md).

---

## 📄 License

MIT — this is a demo project built for an engineering assessment.
