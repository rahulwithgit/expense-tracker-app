export type Expense = {
  id: string;
  category: string;
  amount: number;
  description: string;
  /** ISO date `YYYY-MM-DD` when the expense occurred */
  spentOn: string;
  createdAt: string;
};

export type ExpenseFormState =
  | { ok: true; message?: string }
  | { ok: false; error: string };
