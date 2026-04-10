# Expense Tracker

A small Next.js app to log spending in **Indian Rupees (₹)**, see totals and category mix, and review entries by month.

## Features

- **Dashboard (`/`)** — Running total, a **donut chart** of spend by category, a **“Today”** date strip, and a full list of expenses (category, amount, description, and **spent-on date**).
- **Add expense** — Category, amount (₹), **date**, and description. Submits via **Server Actions**; the total, chart, and list refresh without a full page reload.
- **Delete** — Remove an entry; totals and charts update after the action completes.
- **Menu (top right)** — Opens links to **Profile** (`/profile`) and **Monthly expense** (`/monthly`).
- **Monthly expense** — Pick a month (Prev / Next) and see only expenses whose **spent-on** date falls in that month, plus the month total.
- **Validation** — Required fields; amount must be a finite number **greater than zero**.
- **Loading feedback** — Submit and delete show in-progress states while requests run.

## Stack

- **Next.js 14** — **App Router** only (no `pages/`).
- **React 18** — Client forms use `useFormState` / `useFormStatus` where appropriate.
- **Tailwind CSS** — Layout, cards, and responsive overflow-safe text.
- **Recharts** — Donut (pie) chart for category breakdown.
- **Data** — JSON file at `data/expenses.json` for local runs. On serverless hosts (e.g. Vercel), filesystem writes are often ephemeral; use a hosted database for durable production data.

## Scripts

```bash
npm install          # install dependencies
npm run dev          # dev server → http://localhost:3000
npm run build        # production build
npm start            # run production build
npm run lint         # ESLint
```

## Troubleshooting

- If the dev server shows errors like **missing `./xxx.js` chunks**, stop the server, delete the `.next` folder, and run `npm run dev` again.
