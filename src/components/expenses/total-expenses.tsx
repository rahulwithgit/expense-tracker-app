import { formatUsd } from "./currency";

type Props = {
  total: number;
};

export function TotalExpenses({ total }: Props) {
  return (
    <section
      className="rounded-2xl border border-slate-200/80 bg-white/80 p-6 shadow-sm backdrop-blur dark:border-slate-700/80 dark:bg-slate-900/60"
      aria-labelledby="total-expenses-heading"
    >
      <p id="total-expenses-heading" className="text-sm font-medium text-muted">
        Total expenses
      </p>
      <p className="mt-1 text-3xl font-semibold tracking-tight text-ink">
        {formatUsd(total)}
      </p>
    </section>
  );
}
