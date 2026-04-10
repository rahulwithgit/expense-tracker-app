import { formatInr } from "./currency";
import { CARD } from "@/lib/ui-classes";

type Props = {
  total: number;
};

export function TotalExpenses({ total }: Props) {
  return (
    <section
      className={`${CARD} relative flex h-full min-h-[200px] min-w-0 flex-col justify-center overflow-hidden`}
      aria-labelledby="total-expenses-heading"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-300/60 to-transparent" />
      <p
        id="total-expenses-heading"
        className="break-words text-sm font-medium text-slate-500"
      >
        Total expenses
      </p>
      <p className="mt-2 min-w-0 max-w-full text-4xl font-bold tabular-nums tracking-tight text-slate-900 sm:text-5xl">
        {formatInr(total)}
      </p>
      <p className="mt-3 break-words text-xs text-slate-500">
        All time · Indian Rupees (₹)
      </p>
    </section>
  );
}
