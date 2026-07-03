# Deployment guide

This project deploys to **Vercel** and is driven by a **GitHub Actions** CI/CD
pipeline. There are two supported ways to deploy; pick one.

---

## Overview of the pipeline

`.github/workflows/ci.yml` defines two jobs:

1. **`ci`** — runs on every push and pull request to `main`:
   `npm ci` → `lint` → `typecheck` → `build`.
2. **`deploy`** — runs only on a push to `main` *after* `ci` passes, and deploys the
   prebuilt app to Vercel production using the Vercel CLI.

---

## Step 1 — Provision a production database

Vercel's runtime is serverless, so you need a hosted PostgreSQL database. Two easy,
free options:

### Option A: Neon (recommended)

1. Create a project at <https://neon.tech>.
2. Copy the **pooled** connection string. It looks like:
   `postgresql://USER:PASSWORD@ep-xxx.REGION.aws.neon.tech/neondb?sslmode=require`

### Option B: Vercel Postgres

1. In your Vercel project → **Storage** → **Create Database** → **Postgres**.
2. Vercel injects `DATABASE_URL` (and related vars) automatically.

---

## Step 2 — Push the schema and seed the production DB

From your machine, point at the production database and run:

```bash
# Use the production connection string for this one-off setup
DATABASE_URL="<your-production-url>" npx prisma db push
DATABASE_URL="<your-production-url>" npx prisma db seed
```

---

## Step 3 — Import the project into Vercel

1. Go to <https://vercel.com/new> and import your GitHub repository.
2. Framework preset: **Next.js** (auto-detected).
3. Add an environment variable:
   - `DATABASE_URL` = your production connection string (from Step 1).
4. Deploy. Vercel runs `npm ci` and `prisma generate && next build`
   (from `vercel.json` / `package.json`).

At this point your site is live. You can stop here and let **Vercel's built-in Git
integration** auto-deploy on every push — that already satisfies "deploy on push".

---

## Step 4 — (Optional) Deploy *through* GitHub Actions

If you want the **GitHub Actions pipeline** itself to perform the deploy (rather than
Vercel's native Git integration), add three repository secrets so the workflow can
authenticate.

### Get the values

```bash
npm i -g vercel
vercel login
vercel link          # links this folder to your Vercel project
```

After `vercel link`, the IDs are in `.vercel/project.json`:

```json
{ "orgId": "team_xxx", "projectId": "prj_xxx" }
```

Create a token at <https://vercel.com/account/tokens>.

### Add the secrets

In GitHub: **Settings → Secrets and variables → Actions → New repository secret**:

| Secret | Value |
| --- | --- |
| `VERCEL_TOKEN` | the token you created |
| `VERCEL_ORG_ID` | `orgId` from `.vercel/project.json` |
| `VERCEL_PROJECT_ID` | `projectId` from `.vercel/project.json` |

> If you deploy through GitHub Actions, turn **off** Vercel's automatic Git deployments
> for production (Project → Settings → Git) to avoid double deploys. Also make sure
> `DATABASE_URL` is set in the Vercel project's **Production** environment, since
> `vercel build` uses it.

Now every push to `main` will lint, typecheck, build, and deploy to production.

---

## Troubleshooting

- **`prisma generate` errors on Vercel:** ensure the build command is
  `prisma generate && next build` (set in `vercel.json`) and that `@prisma/client`
  is a dependency (it is).
- **`Can't reach database server`:** confirm `DATABASE_URL` is set in the correct
  Vercel environment and that your Neon/Postgres instance allows connections
  (Neon requires `sslmode=require`).
- **Empty site (no jobs):** you haven't seeded the production DB — re-run Step 2.
