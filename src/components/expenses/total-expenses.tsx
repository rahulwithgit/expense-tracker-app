import { formatInr } from "./currency";
import { CARD } from "@/lib/ui-classes";

type Props = {
  total: number;
};

export function TotalExpenses({ total }: Props) {
  return (
    <section
      className={`${CARD} flex h-full min-h-[200px] min-w-0 flex-col justify-center`}
      aria-labelledby="total-expenses-heading"
    >
      <p
        id="total-expenses-heading"
        className="break-words text-sm font-medium text-slate-500"
      >
        Total expenses
      </p>
      <p className="mt-2 min-w-0 max-w-full break-words text-4xl font-bold tabular-nums tracking-tight text-slate-900">
        {formatInr(total)}
      </p>
      <p className="mt-3 break-words text-xs text-slate-500">
        All time · Indian Rupees (₹)
      </p>
    </section>
  );
}
