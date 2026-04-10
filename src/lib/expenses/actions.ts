"use server";

import { revalidatePath } from "next/cache";
import { randomUUID } from "node:crypto";
import type { Expense, ExpenseFormState } from "./types";
import { readExpenses, writeExpenses } from "./repository";
import { parseExpenseForm } from "./validation";

function revalidateExpenseViews() {
  revalidatePath("/");
  revalidatePath("/monthly");
}

export async function addExpense(
  _prev: ExpenseFormState | null,
  formData: FormData,
): Promise<ExpenseFormState> {
  const parsed = parseExpenseForm(formData);
  if (!parsed.valid) {
    return { ok: false, error: parsed.error };
  }

  const { category, amount, description, spentOn } = parsed;
  const list = await readExpenses();
  const next: Expense = {
    id: randomUUID(),
    category,
    amount,
    description,
    spentOn,
    createdAt: new Date().toISOString(),
  };
  await writeExpenses([next, ...list]);
  revalidateExpenseViews();
  return { ok: true };
}

export async function deleteExpense(id: string): Promise<ExpenseFormState> {
  if (!id || typeof id !== "string") {
    return { ok: false, error: "Invalid expense id." };
  }
  const list = await readExpenses();
  const filtered = list.filter((e) => e.id !== id);
  if (filtered.length === list.length) {
    return { ok: false, error: "Expense was not found." };
  }
  await writeExpenses(filtered);
  revalidateExpenseViews();
  return { ok: true };
}
