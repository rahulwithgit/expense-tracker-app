import { readExpenses, totalExpenses } from "@/lib/expenses/repository";
import { AddExpenseForm } from "@/components/expenses/add-expense-form";
import { ExpenseList } from "@/components/expenses/expense-list";
import { TotalExpenses } from "@/components/expenses/total-expenses";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [expenses, total] = await Promise.all([
    readExpenses(),
    totalExpenses(),
  ]);

  return (
    <div className="mx-auto min-h-screen max-w-2xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-10">
        <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
          Expense tracker
        </h1>
        <p className="mt-2 text-sm text-muted">
          Dashboard, add, and delete — powered by the App Router and server
          actions.
        </p>
      </header>

      <div className="flex flex-col gap-8">
        <TotalExpenses total={total} />
        <AddExpenseForm />
        <ExpenseList expenses={expenses} />
      </div>
    </div>
  );
}
