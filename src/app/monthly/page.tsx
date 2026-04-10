import Link from "next/link";
import type { Metadata } from "next";
import { readExpenses } from "@/lib/expenses/repository";
import { filterByMonthKey, totalFor } from "@/lib/expenses/aggregate";
import { ExpenseList } from "@/components/expenses/expense-list";
import { formatInr } from "@/components/expenses/currency";
import { CARD } from "@/lib/ui-classes";

export const metadata: Metadata = {
  title: "Monthly expense | Expense Tracker",
};

export const dynamic = "force-dynamic";

function currentMonthKey(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

function parseMonthKey(raw: string | undefined): string {
  if (raw && /^\d{4}-\d{2}$/.test(raw)) return raw;
  return currentMonthKey();
}

function shiftMonth(monthKey: string, delta: number): string {
  const [y, m] = monthKey.split("-").map(Number);
  const d = new Date(y, (m ?? 1) - 1 + delta, 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

function labelMonth(monthKey: string): string {
  const [y, m] = monthKey.split("-").map(Number);
  if (!y || !m) return monthKey;
  return new Intl.DateTimeFormat("en-IN", {
    month: "long",
    year: "numeric",
  }).format(new Date(y, m - 1, 1));
}

type PageProps = {
  searchParams: Record<string, string | string[] | undefined>;
};

export default async function MonthlyPage({ searchParams }: PageProps) {
  const raw = searchParams.m;
  const mParam = Array.isArray(raw) ? raw[0] : raw;
  const monthKey = parseMonthKey(mParam);
  const all = await readExpenses();
  const monthExpenses = filterByMonthKey(all, monthKey);
  const monthTotal = totalFor(monthExpenses);
  const prev = shiftMonth(monthKey, -1);
  const next = shiftMonth(monthKey, 1);
  const nextCap = currentMonthKey();

  return (
    <div className="min-w-0 space-y-8">
      <header className="min-w-0 border-b border-slate-200/80 pb-6">
        <h1 className="break-words text-3xl font-bold tracking-tight text-slate-900">
          Monthly expense
        </h1>
        <p className="mt-2 max-w-full hyphens-auto break-words text-sm leading-relaxed text-slate-600 [overflow-wrap:anywhere] sm:max-w-2xl">
          Expenses are grouped by the{" "}
          <strong className="font-semibold text-slate-800">spent-on</strong> date
          on each entry.
        </p>
      </header>

      <div
        className={`${CARD} flex min-w-0 flex-wrap items-center justify-between gap-4`}
      >
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Month
          </p>
          <p className="mt-1 break-words text-xl font-semibold text-slate-900">
            {labelMonth(monthKey)}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <Link
            href={`/monthly?m=${encodeURIComponent(prev)}`}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-800 no-underline shadow-sm transition hover:border-slate-300 hover:bg-slate-50"
          >
            ← Prev
          </Link>
          <Link
            href={`/monthly?m=${encodeURIComponent(next)}`}
            className={`rounded-xl border px-4 py-2 text-sm font-medium no-underline shadow-sm transition ${
              next > nextCap
                ? "pointer-events-none border-slate-100 bg-slate-50 text-slate-400 opacity-60"
                : "border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50"
            }`}
            aria-disabled={next > nextCap}
          >
            Next →
          </Link>
        </div>
      </div>

      <section className={CARD}>
        <p className="text-sm font-medium text-slate-500">Total this month</p>
        <p className="mt-2 min-w-0 max-w-full break-words text-4xl font-bold tabular-nums tracking-tight text-slate-900">
          {formatInr(monthTotal)}
        </p>
      </section>

      <ExpenseList expenses={monthExpenses} />
    </div>
  );
}
