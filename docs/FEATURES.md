# Feature documentation

A screen-by-screen guide to everything JobBoard does. Each section describes the
feature, how to use it, and how it works under the hood.

---

## 1. Home / job listing (`/`)

The landing page presents every open role.

- **Hero + live stats.** A headline plus three counters — total jobs, remote jobs,
  and distinct companies — computed from the database on each request.
- **Job cards.** Each card shows the company logo (emoji), title, company, location,
  a **Remote** indicator, "posted X ago", the employment type and level, up to three
  skill tags, and the salary range. **Featured** roles get a highlighted ribbon and
  are pinned to the top.
- **Result count.** A live "N results" reflects the current filters.
- **Empty state.** When no jobs match, a friendly empty state suggests clearing filters.

**How it works:** `src/app/page.tsx` is an async Server Component. It reads the URL
search params, calls `getJobs()` (`src/lib/jobs.ts`), which builds a Prisma
`where` clause, and renders `JobCard` components. No client-side data fetching is
needed for the list.

---

## 2. Search

A search box at the top of the filter bar performs a **debounced** (350 ms)
free-text search.

- Matches against **title, company, location, description, and tags**
  (case-insensitive).
- The query is written to the URL as `?q=...`, so results are **shareable** and
  survive refresh / back / forward.

**How it works:** `JobFilters` (`src/components/job-filters.tsx`) is a Client
Component. Typing updates local state; a debounced effect pushes `?q=` to the router.
The Server Component re-renders with the new results.

---

## 3. Filters & sorting

Alongside search, the filter bar offers:

- **Type** — Full-time, Part-time, Contract, Internship.
- **Level** — Junior, Mid-level, Senior, Lead.
- **Remote** — a toggle that restricts to remote-friendly roles.
- **Sort** — Newest (default) or Top salary.
- **Clear** — appears when any filter is active and resets everything.

All filter state lives in the **URL query string**, making every filtered view a
bookmarkable link. Filtering and sorting happen **server-side** in the database via
Prisma for correctness and speed.

---

## 4. Job detail page (`/jobs/[id]`)

Clicking a card opens its dedicated page.

- Full header with logo, title, company, and a Featured badge where relevant.
- A metadata grid: **location** (with remote indicator), **type**, **level**, and **salary**.
- All skill tags.
- **About the role** — the full description, split into paragraphs.
- **What we're looking for** — a checklist of requirements.
- Two **Apply** call-to-actions (top and bottom).
- **Per-job SEO:** `generateMetadata()` sets the page title and description from the job.
- **404 handling:** unknown IDs render the custom not-found page.

**How it works:** `src/app/jobs/[id]/page.tsx` awaits the route `params`, fetches the
job with `getJob()`, and calls `notFound()` if it doesn't exist.

---

## 5. Apply flow

Every job can be applied to via a modal dialog.

- Fields: **full name** and **email** (required), plus optional **resume/portfolio URL**
  and **cover letter**.
- **Validation** happens on both the client (HTML constraints) and the server
  (required fields + email format).
- On submit, the form POSTs to `/api/applications`; the application is persisted and a
  **success toast** confirms it. Errors surface as a toast too.

**How it works:** `ApplyDialog` (`src/components/apply-dialog.tsx`) posts JSON to the
route handler in `src/app/api/applications/route.ts`, which validates and writes an
`Application` row linked to the job.

---

## 6. Post a job (`/post`)

A complete form for creating a new listing.

- Title, company, logo emoji, location, remote toggle, type, level, salary range,
  skills/tags, requirements (one per line), and description.
- On submit it POSTs to `/api/jobs`; on success the user is redirected to the newly
  created job's detail page.
- Server-side validation guards required fields and valid enum values.

**How it works:** `src/app/post/page.tsx` is a Client Component form; the API handler
in `src/app/api/jobs/route.ts` normalizes tags/requirements (comma- or newline-
separated) and creates the `Job`.

---

## 7. Theming (light / dark)

- A toggle in the header switches between light and dark.
- Defaults to the **system** preference; the choice persists across visits.
- Built with `next-themes`; the theme is applied via a `class` on `<html>` with no
  flash on load (`suppressHydrationWarning` + `disableTransitionOnChange`).

---

## 8. UX polish & accessibility

- **Loading skeletons** (`src/app/loading.tsx`) show while the home page streams.
- **Custom 404** (`src/app/not-found.tsx`) with a route back to the board.
- **Responsive**, mobile-first layouts throughout.
- **Accessible** form labels, `aria-label`s on icon buttons, and keyboard-navigable
  dialogs and selects (via Base UI primitives).
- **Sticky, blurred header** and a consistent max-width content column.

---

## 9. Command palette (⌘K)

Press **⌘K** (macOS) or **Ctrl+K** (Windows/Linux) anywhere in the app — or click the
**Search…** button in the header — to open a command palette.

- **Fuzzy search** across every job by title, company, and skills.
- **Jump** straight to a job's detail page.
- **Quick actions:** post a job, view saved jobs, toggle the theme.

**How it works:** `CommandMenu` (`src/components/command-menu.tsx`) registers a global
keydown listener, lazy-loads the job list from `/api/jobs` the first time it opens, and
uses [`cmdk`](https://cmdk.paco.me) for filtering and keyboard navigation.

## 10. Save / bookmark jobs

Click the bookmark icon on any job card or detail page to save it.

- Saved jobs **persist in the browser** (localStorage) — no account needed.
- The home toolbar has a **Saved (N)** toggle that filters to just your saved jobs
  (also reachable from the command palette, via `?saved=1`).

**How it works:** a `PersonalizationProvider`
(`src/components/personalization-provider.tsx`) holds saved/applied/skills state, backed
by an SSR-safe `useLocalStorage` hook so there's never a hydration mismatch.

## 11. Skill-match scoring

Tell the board your skills once and it personalizes to you.

- Add skills via **Set your skills** (or the suggestions) in the home toolbar.
- Every job then shows a live **% match** badge based on how many of its skills you have.
- Sort the whole board by **Best match** to surface the most relevant roles first.

**How it works:** `computeMatch()` (`src/lib/match.ts`) scores tag overlap; `MatchBadge`
renders the per-job score and `JobResults` re-sorts client-side when "Best match" is on.

## 12. Applied tracking

When you submit an application, the app remembers it.

- The job shows an **Applied ✓** badge on cards and its detail page.
- The apply button becomes a disabled **Applied** state so you can't apply twice.

**How it works:** on a successful POST to `/api/applications`, `ApplyDialog` calls
`markApplied(jobId)`; `AppliedBadge` and the apply button read that state.

## 13. Similar roles

Each job detail page lists up to three related openings.

**How it works:** `getSimilarJobs()` (`src/lib/jobs.ts`) queries other jobs whose `tags`
overlap (`hasSome`) the current job's tags, ordered with featured roles first.

---

## Data model

```prisma
model Job {
  id           String   @id @default(cuid())
  title        String
  company      String
  companyLogo  String?
  location     String
  remote       Boolean
  type         JobType          // FULL_TIME | PART_TIME | CONTRACT | INTERNSHIP
  level        ExperienceLevel  // JUNIOR | MID | SENIOR | LEAD
  salaryMin    Int?
  salaryMax    Int?
  currency     String
  description  String
  requirements String[]
  tags         String[]
  featured     Boolean
  createdAt    DateTime
  updatedAt    DateTime
  applications Application[]
}

model Application {
  id          String   @id @default(cuid())
  jobId       String
  name        String
  email       String
  coverLetter String?
  resumeUrl   String?
  createdAt   DateTime
}
```
