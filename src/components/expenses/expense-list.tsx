"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Expense } from "@/lib/expenses/types";
import { deleteExpense } from "@/lib/expenses/actions";
import { formatUsd } from "./currency";

type Props = {
  expenses: Expense[];
};

export function ExpenseList({ expenses }: Props) {
  const router = useRouter();
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function onDelete(id: string) {
    setError(null);
    setPendingId(id);
    try {
      const result = await deleteExpense(id);
      if (!result.ok) {
        setError(result.error);
        return;
      }
      router.refresh();
    } finally {
      setPendingId(null);
    }
  }

  if (expenses.length === 0) {
    return (
      <section
        className="rounded-2xl border border-dashed border-slate-300/90 bg-white/40 p-10 text-center dark:border-slate-600 dark:bg-slate-900/30"
        aria-label="Expense list"
      >
        <p className="text-sm text-muted">
          No expenses yet. Add one using the form above.
        </p>
      </section>
    );
  }

  return (
    <section aria-label="Expense list">
      <h2 className="mb-3 text-lg font-semibold text-ink">Your expenses</h2>
      {error ? (
        <p className="mb-3 text-sm text-danger" role="alert">
          {error}
        </p>
      ) : null}
      <ul className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200/80 bg-white/80 shadow-sm dark:divide-slate-700 dark:border-slate-700/80 dark:bg-slate-900/60">
        {expenses.map((expense) => (
          <li
            key={expense.id}
            className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <p className="font-medium text-ink">
                {expense.category}{" "}
                <span className="text-muted">—</span>{" "}
                <span className="tabular-nums text-ink">
                  {formatUsd(expense.amount)}
                </span>
              </p>
              <p className="mt-0.5 text-sm text-muted">{expense.description}</p>
            </div>
            <button
              type="button"
              onClick={() => onDelete(expense.id)}
              disabled={pendingId !== null}
              className="inline-flex h-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 px-3 text-sm font-medium text-danger transition hover:bg-red-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-danger disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-600 dark:hover:bg-red-950/40"
            >
              {pendingId === expense.id ? "Removing…" : "Delete"}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
