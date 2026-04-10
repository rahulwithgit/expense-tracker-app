import type { Expense } from "./types";

export type CategorySlice = {
  name: string;
  value: number;
};

export function categoryBreakdown(expenses: Expense[]): CategorySlice[] {
  const map = new Map<string, number>();
  for (const e of expenses) {
    const key = e.category.trim() || "Other";
    map.set(key, (map.get(key) ?? 0) + e.amount);
  }
  return Array.from(map.entries())
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
}

export function filterByMonthKey(expenses: Expense[], monthKey: string): Expense[] {
  if (!/^\d{4}-\d{2}$/.test(monthKey)) return [];
  return expenses.filter((e) => e.spentOn.slice(0, 7) === monthKey);
}

export function totalFor(expenses: Expense[]): number {
  return expenses.reduce((s, e) => s + e.amount, 0);
}
