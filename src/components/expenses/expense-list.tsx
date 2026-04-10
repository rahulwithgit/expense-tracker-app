"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Expense } from "@/lib/expenses/types";
import { deleteExpense } from "@/lib/expenses/actions";
import { formatInr, formatShortDate } from "./currency";
import { CARD_LIST, CARD_MUTED } from "@/lib/ui-classes";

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
      <section className={CARD_MUTED} aria-label="Expense list">
        <p className="text-sm font-medium text-slate-600">
          No expenses yet. Add one using the form above.
        </p>
      </section>
    );
  }

  return (
    <section aria-label="Expense list" className="space-y-4">
      <div className="flex min-w-0 flex-wrap items-end justify-between gap-4">
        <h2 className="min-w-0 flex-1 break-words text-lg font-semibold text-slate-900">
          Your expenses
        </h2>
        <span className="shrink-0 text-xs font-medium uppercase tracking-wide text-slate-400">
          {expenses.length} item{expenses.length === 1 ? "" : "s"}
        </span>
      </div>
      {error ? (
        <p
          className="hyphens-auto break-words rounded-lg bg-red-50 px-3 py-2 text-sm leading-relaxed text-red-700 ring-1 ring-red-200/80 [overflow-wrap:anywhere]"
          role="alert"
        >
          {error}
        </p>
      ) : null}
      <ul className={`${CARD_LIST} divide-y divide-slate-100`}>
        {expenses.map((expense) => (
          <li
            key={expense.id}
            className="flex flex-col gap-4 p-5 first:pt-5 last:pb-5 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="min-w-0 flex-1">
              <p className="break-words font-semibold text-slate-900">
                <span className="text-slate-800">{expense.category}</span>
                <span className="mx-2 font-normal text-slate-300">·</span>
                <span className="tabular-nums text-indigo-700">
                  {formatInr(expense.amount)}
                </span>
              </p>
              <p className="mt-1 hyphens-auto break-words text-sm leading-relaxed text-slate-600 [overflow-wrap:anywhere]">
                {expense.description}
              </p>
              <p className="mt-2 inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                {formatShortDate(expense.spentOn)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onDelete(expense.id)}
              disabled={pendingId !== null}
              className="inline-flex h-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-red-600 shadow-sm transition hover:border-red-200 hover:bg-red-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {pendingId === expense.id ? "Removing…" : "Delete"}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
