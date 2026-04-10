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
  const out: Expense[] = [];
  for (const item of parsed) {
    const n = normalizeExpense(item);
    if (n) out.push(n);
  }
  return out;
}

function normalizeExpense(x: unknown): Expense | null {
  if (x === null || typeof x !== "object") return null;
  const o = x as Record<string, unknown>;
  if (
    typeof o.id !== "string" ||
    typeof o.category !== "string" ||
    typeof o.amount !== "number" ||
    typeof o.description !== "string" ||
    typeof o.createdAt !== "string"
  ) {
    return null;
  }
  const spentOn =
    typeof o.spentOn === "string" && /^\d{4}-\d{2}-\d{2}$/.test(o.spentOn)
      ? o.spentOn
      : o.createdAt.slice(0, 10);
  return {
    id: o.id,
    category: o.category,
    amount: o.amount,
    description: o.description,
    spentOn,
    createdAt: o.createdAt,
  };
}

export async function writeExpenses(expenses: Expense[]): Promise<void> {
  const filePath = await ensureFile();
  await fs.writeFile(filePath, JSON.stringify(expenses, null, 2), "utf8");
}

export async function totalExpenses(): Promise<number> {
  const list = await readExpenses();
  return list.reduce((sum, e) => sum + e.amount, 0);
}
