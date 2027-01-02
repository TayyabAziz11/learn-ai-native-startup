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

export function checkPayment(input: Input): Result {
  const { payment, pastPayments, owed, today, newSupplierLimit } = input;

  // Rule 6. Dates like "2027-01-02" compare correctly as text.
  if (payment.amount <= 0) {
    return { answer: "refuse", reason: "The amount must be more than zero." };
  }
  if (payment.date > today) {
    return { answer: "refuse", reason: "The date is in the future." };
  }

  const samePayments = pastPayments.filter(
    (past) =>
      past.supplier === payment.supplier &&
      past.amount === payment.amount &&
      past.date === payment.date,
  );

  // Rule 1. All the refusals come before any "ask", so refuse wins (rule 7).
  if (payment.reference && samePayments.some((past) => past.reference === payment.reference)) {
    return { answer: "refuse", reason: "This payment is already in the ledger." };
  }

  // Rule 2
  if (samePayments.some((past) => !past.reference || !payment.reference)) {
    return { answer: "ask", reason: "This may be a duplicate: a reference is missing." };
  }

  // Rule 3. A past payment is valid if rule 6 would not refuse it.
  const validPast = pastPayments.filter(
    (past) => past.supplier === payment.supplier && past.amount > 0 && past.date <= today,
  );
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
