# Expense Tracker

Next.js 14 (App Router) expense dashboard: totals, list, add, and delete. Mutations use **Server Actions**; the UI refreshes via `router.refresh()` without a full document reload.

## Stack

- Next.js 14 App Router (no `pages/`)
- Tailwind CSS
- JSON file persistence (local `data/expenses.json`; on Vercel, `/tmp` — see below)

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy (Vercel)

1. Push this repo to a **public** GitHub repository.
2. In [Vercel](https://vercel.com/new), import the repo (framework preset: Next.js).
3. Deploy and copy the production URL for your submission.

**Persistence on serverless:** The app writes to `data/expenses.json` locally. On Vercel, writes go to `/tmp`, which is **ephemeral** (data can reset). For a durable production demo, plug in PostgreSQL, Vercel Postgres, MongoDB, or KV and replace `src/lib/expenses/repository.ts`.

## Submission checklist

1. Public GitHub repository URL  
2. Live deployed URL (Vercel or similar)
