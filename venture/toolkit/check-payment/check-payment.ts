// The shapes from SPEC.md. The rules are not written yet: the tests come first.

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

export function checkPayment(_input: Input): Result {
  throw new Error("not written yet");
}
