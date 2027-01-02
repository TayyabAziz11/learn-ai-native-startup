// Checks a new payment before it goes in the ledger. The rules are in SPEC.md.

export type Payment = {
  supplier: string;
  amount: number; // whole rupees
  date: string; // for example "2027-01-02"
  reference?: string; // the ? means that it may be missing
};

export type Input = {
  payment: Payment;
  pastPayments: Payment[]; // the [] means a list
  owed: number;
  today: string;
  newSupplierLimit: number;
};

export type Result = { answer: "record" | "ask" | "refuse"; reason: string };

const MIN_PAST_PAYMENTS = 3;
const LARGE_TIMES_AVERAGE = 2;

// Rule 8: capital letters and extra spaces don't matter in a name.
function cleanName(name: string): string {
  return name.trim().replace(/\s+/g, " ").toLowerCase();
}

// Rule 11: spaces around a reference don't matter. An empty reference counts as missing.
function cleanReference(reference?: string): string | undefined {
  return reference?.trim() || undefined;
}

// Rule 9: a real date written like "2027-01-02". 30 February is not a real date.
function isRealDate(text: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return false;
  const date = new Date(`${text}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(text);
}

// Rules 6 and 9: says what is wrong with a payment, or undefined if nothing is.
function findProblem(payment: Payment, today: string): string | undefined {
  if (cleanName(payment.supplier) === "") return "The supplier's name is missing.";
  if (!Number.isInteger(payment.amount)) return "The amount must be a whole number of rupees.";
  if (payment.amount <= 0) return "The amount must be more than zero.";
  if (!isRealDate(payment.date)) return "The date must be a real date, written like 2027-01-02.";
  // Dates in this form compare correctly as text.
  if (payment.date > today) return "The date is in the future.";
  return undefined;
}

export function checkPayment(input: Input): Result {
  const { payment, pastPayments, owed, today, newSupplierLimit } = input;

  const problem = findProblem(payment, today);
  if (problem) return { answer: "refuse", reason: problem };

  // Rule 13. What is owed can be below zero, after an advance.
  if (!Number.isInteger(owed)) {
    return { answer: "refuse", reason: "The amount owed is not a valid number. Correct it first." };
  }
  if (!Number.isInteger(newSupplierLimit) || newSupplierLimit <= 0) {
    return { answer: "refuse", reason: "The owner's limit is not a valid number. Correct it first." };
  }

  const supplier = cleanName(payment.supplier);
  const supplierPayments = pastPayments.filter((past) => cleanName(past.supplier) === supplier);

  const samePayments = supplierPayments.filter(
    (past) => past.amount === payment.amount && past.date === payment.date,
  );

  const reference = cleanReference(payment.reference);

  // Rule 1. All the refusals come before any "ask", so refuse wins (rule 7).
  if (reference && samePayments.some((past) => cleanReference(past.reference) === reference)) {
    return { answer: "refuse", reason: "This payment is already in the ledger." };
  }

  // Rule 2. Two different references are two payments (rule 10), so they pass.
  if (samePayments.some((past) => !cleanReference(past.reference) || !reference)) {
    return { answer: "ask", reason: "This may be a duplicate: a reference is missing." };
  }

  // Rule 12. The exact duplicates are gone by now, so here the date or the amount is different.
  if (reference && supplierPayments.some((past) => cleanReference(past.reference) === reference)) {
    return { answer: "ask", reason: "This reference is already in the ledger with another date or amount." };
  }

  // Rule 3. A past payment is valid if rules 6 and 9 find no problem with it.
  const validPast = supplierPayments.filter((past) => !findProblem(past, today));
  if (validPast.length < MIN_PAST_PAYMENTS) {
    if (payment.amount >= newSupplierLimit) {
      return { answer: "ask", reason: "There are few past payments, and this one reaches the owner's limit." };
    }
  } else {
    const total = validPast.reduce((sum, past) => sum + past.amount, 0);
    const average = total / validPast.length;
    if (payment.amount >= LARGE_TIMES_AVERAGE * average) {
      return { answer: "ask", reason: "This is at least twice the supplier's average payment." };
    }
  }

  // Rule 4
  if (payment.amount > owed) {
    return { answer: "ask", reason: "This is more than what is still owed." };
  }

  // Rules 5 and 7
  return { answer: "record", reason: "No rule gives a warning." };
}
