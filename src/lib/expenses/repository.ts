import { promises as fs } from "node:fs";
import path from "node:path";
import type { Expense } from "./types";
import { getExpensesFilePath } from "./paths";

const SEED_FILE = path.join(process.cwd(), "data", "expenses.json");

async function ensureFile(): Promise<string> {
  const filePath = getExpensesFilePath();
  try {
    await fs.access(filePath);
  } catch {
    try {
      const seed = await fs.readFile(SEED_FILE, "utf8");
      await fs.writeFile(filePath, seed, "utf8");
    } catch {
      await fs.writeFile(filePath, "[]", "utf8");
    }
  }
  return filePath;
}

export async function readExpenses(): Promise<Expense[]> {
  const filePath = await ensureFile();
  const raw = await fs.readFile(filePath, "utf8");
  const parsed = JSON.parse(raw) as unknown;
  if (!Array.isArray(parsed)) return [];
  return parsed.filter(isExpense);
}

function isExpense(x: unknown): x is Expense {
  if (x === null || typeof x !== "object") return false;
  const o = x as Record<string, unknown>;
  return (
    typeof o.id === "string" &&
    typeof o.category === "string" &&
    typeof o.amount === "number" &&
    typeof o.description === "string" &&
    typeof o.createdAt === "string"
  );
}

export async function writeExpenses(expenses: Expense[]): Promise<void> {
  const filePath = await ensureFile();
  await fs.writeFile(filePath, JSON.stringify(expenses, null, 2), "utf8");
}

export async function totalExpenses(): Promise<number> {
  const list = await readExpenses();
  return list.reduce((sum, e) => sum + e.amount, 0);
}
