export type ParsedExpenseInput =
  | { valid: true; category: string; amount: number; description: string; spentOn: string }
  | { valid: false; error: string };

function isYyyyMmDd(s: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(s);
}

export function parseExpenseForm(formData: FormData): ParsedExpenseInput {
  const category = String(formData.get("category") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const amountRaw = String(formData.get("amount") ?? "").trim();
  const spentOnRaw = String(formData.get("spentOn") ?? "").trim();

  if (!category) {
    return { valid: false, error: "Category is required." };
  }
  if (!description) {
    return { valid: false, error: "Description is required." };
  }
  if (!amountRaw) {
    return { valid: false, error: "Amount is required." };
  }
  if (!spentOnRaw || !isYyyyMmDd(spentOnRaw)) {
    return { valid: false, error: "Please choose a valid date." };
  }

  const amount = Number.parseFloat(amountRaw);
  if (Number.isNaN(amount)) {
    return { valid: false, error: "Amount must be a valid number." };
  }
  if (amount <= 0) {
    return { valid: false, error: "Amount must be greater than zero." };
  }
  if (!Number.isFinite(amount)) {
    return { valid: false, error: "Amount is not valid." };
  }

  return { valid: true, category, description, amount, spentOn: spentOnRaw };
}
