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
    <div className="min-w-0 space-y-10">
      <header className="min-w-0 animate-fade-in-up motion-reduce:animate-none [animation-fill-mode:both] [animation-delay:0ms]">
        <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-indigo-50/90 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-indigo-700 shadow-sm ring-1 ring-indigo-100/80">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-indigo-500" />
          </span>
          Live overview
        </span>
        <h1 className="mt-4 max-w-3xl break-words bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-900 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-4xl">
          Dashboard
        </h1>
        <p className="mt-3 max-w-2xl hyphens-auto break-words text-base leading-relaxed text-slate-600 [overflow-wrap:anywhere]">
          Track spending in ₹, watch category mix in the chart, and keep every
          receipt dated — updates feel instant with server actions.
        </p>
      </header>

      <div className="animate-fade-in-up motion-reduce:animate-none [animation-fill-mode:both] [animation-delay:80ms]">
        <DateBanner />
      </div>

      <div className="grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-2 lg:items-stretch">
        <div className="animate-fade-in-up motion-reduce:animate-none [animation-fill-mode:both] [animation-delay:140ms]">
          <TotalExpenses total={total} />
        </div>
        <div className="animate-fade-in-up motion-reduce:animate-none [animation-fill-mode:both] [animation-delay:200ms]">
          <ExpenseDonut data={donutData} />
        </div>
      </div>

      <div className="animate-fade-in-up motion-reduce:animate-none [animation-fill-mode:both] [animation-delay:260ms]">
        <AddExpenseForm defaultSpentOn={spentOnDefault} />
      </div>
      <div className="animate-fade-in-up motion-reduce:animate-none [animation-fill-mode:both] [animation-delay:320ms]">
        <ExpenseList expenses={expenses} />
      </div>
    </div>
  );
}
