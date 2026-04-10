"use client";

import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import type { CategorySlice } from "@/lib/expenses/aggregate";
import { formatInr } from "./currency";
import { CARD } from "@/lib/ui-classes";

const COLORS = [
  "#4f46e5",
  "#7c3aed",
  "#db2777",
  "#ea580c",
  "#0d9488",
  "#ca8a04",
  "#64748b",
  "#16a34a",
];

type Props = {
  data: CategorySlice[];
};

export function ExpenseDonut({ data }: Props) {
  if (data.length === 0) {
    return (
      <div
        className={`${CARD} flex h-full min-h-[280px] min-w-0 flex-col items-center justify-center text-center`}
        aria-label="Spending by category"
      >
        <p className="text-sm font-medium text-slate-700">No data yet</p>
        <p className="mt-2 max-w-full hyphens-auto break-words px-1 text-sm leading-relaxed text-slate-500 [overflow-wrap:anywhere]">
          Add an expense with a category to see your spending split here.
        </p>
      </div>
    );
  }

  return (
    <div
      className={`${CARD} flex h-full min-h-[320px] min-w-0 flex-col`}
      aria-label="Spending by category"
    >
      <div className="min-w-0">
        <h2 className="break-words text-base font-semibold text-slate-900">
          By category
        </h2>
        <p className="mt-1 break-words text-sm text-slate-500">
          Share of total amount (₹)
        </p>
      </div>
      <div className="relative mt-2 min-h-[240px] min-w-0 w-full flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius="48%"
              outerRadius="78%"
              paddingAngle={2}
            >
              {data.map((_, i) => (
                <Cell
                  key={`cell-${i}`}
                  fill={COLORS[i % COLORS.length]}
                  stroke="white"
                  strokeWidth={2}
                />
              ))}
            </Pie>
            <Tooltip
              formatter={(value: number) => formatInr(value)}
              contentStyle={{
                borderRadius: "12px",
                border: "1px solid rgb(226 232 240)",
                boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.08)",
                maxWidth: "min(100vw - 2rem, 16rem)",
                wordBreak: "break-word",
              }}
            />
            <Legend
              verticalAlign="bottom"
              formatter={(value) => (
                <span className="inline-block max-w-[12rem] break-words text-xs text-slate-700">
                  {value}
                </span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
