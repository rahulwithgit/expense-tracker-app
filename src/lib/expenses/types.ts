export type Expense = {
  id: string;
  category: string;
  amount: number;
  description: string;
  createdAt: string;
};

export type ExpenseFormState =
  | { ok: true; message?: string }
  | { ok: false; error: string };
