// The made-up ledger, and the one tool that reads it.
// All amounts are whole rupees, so there are no rounding errors.

type SupplierLedger = { oldBalance: number; pastPayments: number[] };

// Made-up data. No real shop or supplier is in this file.
const ledger: Record<string, SupplierLedger> = {
  "Supplier A": { oldBalance: 48_000, pastPayments: [10_000, 8_000] },
  "Supplier B": { oldBalance: 15_500, pastPayments: [] },
};

// What we tell the model about the tool: its name, what it does and its inputs.
export const ledgerTool = {
  type: "function",
  function: {
    name: "lookupSupplierLedger",
    description:
      "Reads a supplier's ledger and works out what the shop still owes after a new payment. " +
      "Always use this for a balance. Never work out a balance yourself.",
    parameters: {
      type: "object",
      properties: {
        supplier: { type: "string", description: 'The supplier\'s name, for example "Supplier A"' },
        newPayment: { type: "integer", description: "The new payment in whole rupees, or 0 if there is none" },
      },
      required: ["supplier", "newPayment"],
    },
  },
} as const;

// The tool itself. The subtraction happens here, in code, and never in the model.
export function lookupSupplierLedger(input: unknown) {
  const { supplier, newPayment } = (input ?? {}) as { supplier?: unknown; newPayment?: unknown };
  // The model writes the input, so check it before using it.
  if (typeof supplier !== "string") return { error: "supplier must be a name" };
  if (typeof newPayment !== "number" || !Number.isSafeInteger(newPayment) || newPayment < 0) {
    return { error: "newPayment must be a whole number of rupees, 0 or more" };
  }
  const entry = Object.hasOwn(ledger, supplier) ? ledger[supplier] : undefined;
  if (!entry) return { error: `no supplier called "${supplier}" in the ledger` };

  const paidBefore = entry.pastPayments.reduce((sum, payment) => sum + payment, 0);
  const owedBefore = entry.oldBalance - paidBefore;
  return { supplier, ...entry, owedBefore, newPayment, owedNow: owedBefore - newPayment };
}
