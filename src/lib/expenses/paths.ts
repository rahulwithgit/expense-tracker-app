import path from "node:path";

/**
 * Writable JSON path: project `data/` locally, `/tmp` on Vercel (bundle is read-only).
 * Ephemeral on serverless; use a hosted DB for durable production data.
 */
export function getExpensesFilePath(): string {
  if (process.env.VERCEL) {
    return path.join("/tmp", "expense-tracker-expenses.json");
  }
  return path.join(process.cwd(), "data", "expenses.json");
}
