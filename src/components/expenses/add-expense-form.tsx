"use client";

import { useEffect, useRef } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { useRouter } from "next/navigation";
import { addExpense } from "@/lib/expenses/actions";
import type { ExpenseFormState } from "@/lib/expenses/types";
import { CARD, INPUT } from "@/lib/ui-classes";

const initialState: ExpenseFormState | null = null;

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex h-11 w-full shrink-0 items-center justify-center rounded-xl bg-indigo-600 px-6 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:min-w-[140px]"
    >
      {pending ? "Adding…" : "Add expense"}
    </button>
  );
}

type Props = {
  defaultSpentOn: string;
};

export function AddExpenseForm({ defaultSpentOn }: Props) {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [state, formAction] = useFormState(addExpense, initialState);

  useEffect(() => {
    if (state?.ok) {
      formRef.current?.reset();
      const dateInput = formRef.current?.elements.namedItem(
        "spentOn",
      ) as HTMLInputElement | undefined;
      if (dateInput) dateInput.value = defaultSpentOn;
      router.refresh();
    }
  }, [state, router, defaultSpentOn]);

  return (
    <section className={CARD} aria-labelledby="add-expense-heading">
      <h2
        id="add-expense-heading"
        className="break-words text-lg font-semibold text-slate-900"
      >
        Add expense
      </h2>
      <p className="mt-1 hyphens-auto break-words text-sm leading-relaxed text-slate-600 [overflow-wrap:anywhere]">
        Amounts are in ₹. Submitting updates the list without a full page
        reload.
      </p>

      <form ref={formRef} action={formAction} className="mt-6 min-w-0 space-y-5">
        <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2">
          <label className="block min-w-0 space-y-2">
            <span className="block break-words text-sm font-medium text-slate-800">
              Category
            </span>
            <input
              name="category"
              type="text"
              autoComplete="off"
              placeholder="e.g. Groceries"
              className={INPUT}
            />
          </label>
          <label className="block min-w-0 space-y-2">
            <span className="block break-words text-sm font-medium text-slate-800">
              Amount (₹)
            </span>
            <input
              name="amount"
              type="number"
              inputMode="decimal"
              min={0}
              step="0.01"
              placeholder="0.00"
              className={INPUT}
            />
          </label>
        </div>

        <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2">
          <label className="block min-w-0 space-y-2">
            <span className="block break-words text-sm font-medium text-slate-800">
              Date
            </span>
            <input
              name="spentOn"
              type="date"
              required
              defaultValue={defaultSpentOn}
              className={INPUT}
            />
          </label>
          <label className="block min-w-0 space-y-2 sm:col-span-2">
            <span className="block break-words text-sm font-medium text-slate-800">
              Description
            </span>
            <input
              name="description"
              type="text"
              autoComplete="off"
              placeholder="What was this for?"
              className={INPUT}
            />
          </label>
        </div>

        {state && !state.ok ? (
          <p
            className="hyphens-auto break-words rounded-lg bg-red-50 px-3 py-2 text-sm leading-relaxed text-red-700 ring-1 ring-red-200/80 [overflow-wrap:anywhere]"
            role="alert"
          >
            {state.error}
          </p>
        ) : null}

        <div className="flex min-w-0 flex-col gap-4 border-t border-slate-100 pt-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
          <p className="min-w-0 flex-1 hyphens-auto break-words text-xs leading-relaxed text-slate-500 [overflow-wrap:anywhere]">
            Tip: pick the day the spend happened, not only today.
          </p>
          <SubmitButton />
        </div>
      </form>
    </section>
  );
}
