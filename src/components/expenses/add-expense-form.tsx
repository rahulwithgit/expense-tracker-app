"use client";

import { useEffect, useRef } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { useRouter } from "next/navigation";
import { addExpense } from "@/lib/expenses/actions";
import type { ExpenseFormState } from "@/lib/expenses/types";

const initialState: ExpenseFormState | null = null;

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex h-11 items-center justify-center rounded-xl bg-accent px-5 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? "Adding…" : "Add expense"}
    </button>
  );
}

export function AddExpenseForm() {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [state, formAction] = useFormState(addExpense, initialState);

  useEffect(() => {
    if (state?.ok) {
      formRef.current?.reset();
      router.refresh();
    }
  }, [state, router]);

  return (
    <section
      className="rounded-2xl border border-slate-200/80 bg-white/80 p-6 shadow-sm backdrop-blur dark:border-slate-700/80 dark:bg-slate-900/60"
      aria-labelledby="add-expense-heading"
    >
      <h2
        id="add-expense-heading"
        className="text-lg font-semibold text-ink"
      >
        Add expense
      </h2>
      <p className="mt-1 text-sm text-muted">
        Category, amount, and description. Updates the list without a full reload.
      </p>

      <form ref={formRef} action={formAction} className="mt-6 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block space-y-1.5">
            <span className="text-sm font-medium text-ink">Category</span>
            <input
              name="category"
              type="text"
              autoComplete="off"
              placeholder="e.g. Groceries"
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-ink shadow-sm outline-none ring-accent/40 placeholder:text-muted focus:border-accent focus:ring-2 dark:border-slate-600 dark:bg-slate-950"
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-sm font-medium text-ink">Amount (USD)</span>
            <input
              name="amount"
              type="number"
              inputMode="decimal"
              min={0}
              step="0.01"
              placeholder="0.00"
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-ink shadow-sm outline-none ring-accent/40 placeholder:text-muted focus:border-accent focus:ring-2 dark:border-slate-600 dark:bg-slate-950"
            />
          </label>
        </div>
        <label className="block space-y-1.5">
          <span className="text-sm font-medium text-ink">Description</span>
          <input
            name="description"
            type="text"
            autoComplete="off"
            placeholder="What was this for?"
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-ink shadow-sm outline-none ring-accent/40 placeholder:text-muted focus:border-accent focus:ring-2 dark:border-slate-600 dark:bg-slate-950"
          />
        </label>

        {state && !state.ok ? (
          <p className="text-sm text-danger" role="alert">
            {state.error}
          </p>
        ) : null}

        <SubmitButton />
      </form>
    </section>
  );
}
