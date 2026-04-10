import { readExpenses, totalExpenses } from "@/lib/expenses/repository";
import { categoryBreakdown } from "@/lib/expenses/aggregate";
import { AddExpenseForm } from "@/components/expenses/add-expense-form";
import { ExpenseList } from "@/components/expenses/expense-list";
import { TotalExpenses } from "@/components/expenses/total-expenses";
import { ExpenseDonut } from "@/components/expenses/expense-donut";
import { DateBanner } from "@/components/expenses/date-banner";

export const dynamic = "force-dynamic";

function defaultSpentOn(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export default async function HomePage() {
  const [expenses, total] = await Promise.all([
    readExpenses(),
    totalExpenses(),
  ]);
  const donutData = categoryBreakdown(expenses);
  const spentOnDefault = defaultSpentOn();

  return (
    <div className="min-w-0 space-y-8">
      <header className="min-w-0 border-b border-slate-200/80 pb-6">
        <h1 className="break-words text-3xl font-bold tracking-tight text-slate-900">
          Dashboard
        </h1>
        <p className="mt-2 max-w-full hyphens-auto break-words text-sm leading-relaxed text-slate-600 [overflow-wrap:anywhere] sm:max-w-2xl">
          Track spending in ₹, see category split, and manage your list — all
          in one place.
        </p>
      </header>

      <DateBanner />

      <div className="grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-2 lg:items-stretch">
        <TotalExpenses total={total} />
        <ExpenseDonut data={donutData} />
      </div>

      <AddExpenseForm defaultSpentOn={spentOnDefault} />
      <ExpenseList expenses={expenses} />
    </div>
  );
}
