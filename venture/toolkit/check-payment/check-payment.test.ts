import { expect, test } from "vitest";
import { checkPayment } from "./check-payment.ts";

test("case 1: refuse an exact duplicate payment", () => {
  const result = checkPayment({
    payment: {
      supplier: "Supplier A",
      amount: 5_000,
      date: "2027-01-01",
      reference: "101",
    },
    pastPayments: [
      {
        supplier: "Supplier A",
        amount: 5_000,
        date: "2027-01-01",
        reference: "101",
      },
    ],
    owed: 25_000,
    today: "2027-01-02",
    newSupplierLimit: 10_000,
  });

  expect(result.answer).toBe("refuse");
});

test("case 2: ask about a possible duplicate without reference", () => {
  const result = checkPayment({
    payment: {
      supplier: "Supplier A",
      amount: 5_000,
      date: "2027-01-01",
    },
    pastPayments: [
      {
        supplier: "Supplier A",
        amount: 5_000,
        date: "2027-01-01",
      },
    ],
    owed: 25_000,
    today: "2027-01-02",
    newSupplierLimit: 10_000,
  });

  expect(result.answer).toBe("ask");
});

test("case 3: ask when payment is exactly twice the average", () => {
  const result = checkPayment({
    payment: {
      supplier: "Supplier B",
      amount: 10_000,
      date: "2027-01-02",
    },
    pastPayments: [
      { supplier: "Supplier B", amount: 4_000, date: "2026-12-10" },
      { supplier: "Supplier B", amount: 5_000, date: "2026-12-15" },
      { supplier: "Supplier B", amount: 6_000, date: "2026-12-20" },
    ],
    owed: 30_000,
    today: "2027-01-02",
    newSupplierLimit: 10_000,
  });

  expect(result.answer).toBe("ask");
});

test("case 4: record a payment just below twice the average", () => {
  const result = checkPayment({
    payment: {
      supplier: "Supplier B",
      amount: 9_999,
      date: "2027-01-02",
    },
    pastPayments: [
      { supplier: "Supplier B", amount: 4_000, date: "2026-12-10" },
      { supplier: "Supplier B", amount: 5_000, date: "2026-12-15" },
      { supplier: "Supplier B", amount: 6_000, date: "2026-12-20" },
    ],
    owed: 30_000,
    today: "2027-01-02",
    newSupplierLimit: 10_000,
  });

  expect(result.answer).toBe("record");
});

test("case 5: ask when payment exceeds the outstanding balance", () => {
  const result = checkPayment({
    payment: {
      supplier: "Supplier C",
      amount: 30_000,
      date: "2027-01-02",
    },
    pastPayments: [
      { supplier: "Supplier C", amount: 15_000, date: "2026-12-10" },
      { supplier: "Supplier C", amount: 20_000, date: "2026-12-15" },
      { supplier: "Supplier C", amount: 25_000, date: "2026-12-20" },
    ],
    owed: 25_000,
    today: "2027-01-02",
    newSupplierLimit: 10_000,
  });

  expect(result.answer).toBe("ask");
});

test("case 6: record the same amount on a different date", () => {
  const result = checkPayment({
    payment: {
      supplier: "Supplier A",
      amount: 5_000,
      date: "2027-01-02",
    },
    pastPayments: [
      {
        supplier: "Supplier A",
        amount: 5_000,
        date: "2027-01-01",
      },
    ],
    owed: 25_000,
    today: "2027-01-02",
    newSupplierLimit: 10_000,
  });

  expect(result.answer).toBe("record");
});

test("case 7: refuse a zero amount payment", () => {
  const result = checkPayment({
    payment: {
      supplier: "Supplier A",
      amount: 0,
      date: "2027-01-02",
    },
    pastPayments: [],
    owed: 25_000,
    today: "2027-01-02",
    newSupplierLimit: 10_000,
  });

  expect(result.answer).toBe("refuse");
});

test("case 8: refuse a negative payment", () => {
  const result = checkPayment({
    payment: {
      supplier: "Supplier A",
      amount: -5_000,
      date: "2027-01-02",
    },
    pastPayments: [],
    owed: 25_000,
    today: "2027-01-02",
    newSupplierLimit: 10_000,
  });

  expect(result.answer).toBe("refuse");
});

test("case 9: refuse a payment with a future date", () => {
  const result = checkPayment({
    payment: {
      supplier: "Supplier A",
      amount: 5_000,
      date: "2027-01-03",
    },
    pastPayments: [],
    owed: 25_000,
    today: "2027-01-02",
    newSupplierLimit: 10_000,
  });

  expect(result.answer).toBe("refuse");
});

test("case 10: ask when a new supplier reaches the payment limit", () => {
  const result = checkPayment({
    payment: {
      supplier: "Supplier D",
      amount: 10_000,
      date: "2027-01-02",
    },
    pastPayments: [],
    owed: 25_000,
    today: "2027-01-02",
    newSupplierLimit: 10_000,
  });

  expect(result.answer).toBe("ask");
});

test("case 11: refuse a duplicate even when it is a large payment", () => {
  const result = checkPayment({
    payment: {
      supplier: "Supplier A",
      amount: 10_000,
      date: "2027-01-01",
      reference: "101",
    },
    pastPayments: [
      { supplier: "Supplier A", amount: 2_000, date: "2026-12-10" },
      { supplier: "Supplier A", amount: 3_000, date: "2026-12-20" },
      {
        supplier: "Supplier A",
        amount: 10_000,
        date: "2027-01-01",
        reference: "101",
      },
    ],
    owed: 60_000,
    today: "2027-01-02",
    newSupplierLimit: 10_000,
  });

  expect(result.answer).toBe("refuse");
});

test("case 12: ask when only the old payment has a reference", () => {
  const result = checkPayment({
    payment: {
      supplier: "Supplier A",
      amount: 5_000,
      date: "2027-01-01",
    },
    pastPayments: [
      {
        supplier: "Supplier A",
        amount: 5_000,
        date: "2027-01-01",
        reference: "101",
      },
    ],
    owed: 25_000,
    today: "2027-01-02",
    newSupplierLimit: 10_000,
  });

  expect(result.answer).toBe("ask");
});

test("case 13: use the fixed limit when fewer than three past payments exist", () => {
  const result = checkPayment({
    payment: {
      supplier: "Supplier E",
      amount: 1_000,
      date: "2027-01-02",
    },
    pastPayments: [
      { supplier: "Supplier E", amount: 500, date: "2026-12-15" },
      { supplier: "Supplier E", amount: 500, date: "2026-12-20" },
    ],
    owed: 5_000,
    today: "2027-01-02",
    newSupplierLimit: 10_000,
  });

  expect(result.answer).toBe("record");
});

test("case 14: ask when full balance payment is unusually large", () => {
  const result = checkPayment({
    payment: {
      supplier: "Supplier B",
      amount: 25_000,
      date: "2027-01-02",
    },
    pastPayments: [
      { supplier: "Supplier B", amount: 4_000, date: "2026-12-10" },
      { supplier: "Supplier B", amount: 5_000, date: "2026-12-15" },
      { supplier: "Supplier B", amount: 6_000, date: "2026-12-20" },
    ],
    owed: 25_000,
    today: "2027-01-02",
    newSupplierLimit: 10_000,
  });

  expect(result.answer).toBe("ask");
});

test("case 15: record a normal payment that clears the full balance", () => {
  const result = checkPayment({
    payment: {
      supplier: "Supplier C",
      amount: 25_000,
      date: "2027-01-02",
    },
    pastPayments: [
      { supplier: "Supplier C", amount: 15_000, date: "2026-12-10" },
      { supplier: "Supplier C", amount: 20_000, date: "2026-12-15" },
      { supplier: "Supplier C", amount: 25_000, date: "2026-12-20" },
    ],
    owed: 25_000,
    today: "2027-01-02",
    newSupplierLimit: 10_000,
  });

  expect(result.answer).toBe("record");
});

test("case 16: refuse a duplicate with a lowercase supplier name", () => {
  const result = checkPayment({
    payment: {
      supplier: "supplier a",
      amount: 5_000,
      date: "2027-01-01",
      reference: "101",
    },
    pastPayments: [
      {
        supplier: "Supplier A",
        amount: 5_000,
        date: "2027-01-01",
        reference: "101",
      },
    ],
    owed: 25_000,
    today: "2027-01-02",
    newSupplierLimit: 10_000,
  });

  expect(result.answer).toBe("refuse");
});

test("case 17: refuse a duplicate with extra spaces in the supplier name", () => {
  const result = checkPayment({
    payment: {
      supplier: "Supplier A ",
      amount: 5_000,
      date: "2027-01-01",
      reference: "101",
    },
    pastPayments: [
      {
        supplier: "Supplier A",
        amount: 5_000,
        date: "2027-01-01",
        reference: "101",
      },
    ],
    owed: 25_000,
    today: "2027-01-02",
    newSupplierLimit: 10_000,
  });

  expect(result.answer).toBe("refuse");
});

test("case 18: refuse a payment with an empty supplier name", () => {
  const result = checkPayment({
    payment: {
      supplier: "",
      amount: 5_000,
      date: "2027-01-02",
    },
    pastPayments: [],
    owed: 25_000,
    today: "2027-01-02",
    newSupplierLimit: 10_000,
  });

  expect(result.answer).toBe("refuse");
});

test("case 19: refuse an invalid numeric amount", () => {
  const result = checkPayment({
    payment: {
      supplier: "Supplier A",
      amount: Number("paanch hazaar"),
      date: "2027-01-02",
    },
    pastPayments: [],
    owed: 25_000,
    today: "2027-01-02",
    newSupplierLimit: 10_000,
  });

  expect(result.answer).toBe("refuse");
});

test("case 20: refuse an incorrectly formatted date", () => {
  const result = checkPayment({
    payment: {
      supplier: "Supplier A",
      amount: 5_000,
      date: "05/01/2027",
    },
    pastPayments: [],
    owed: 25_000,
    today: "2027-01-02",
    newSupplierLimit: 10_000,
  });

  expect(result.answer).toBe("refuse");
});

test("case 21: record a payment with a different reference", () => {
  const result = checkPayment({
    payment: {
      supplier: "Supplier A",
      amount: 5_000,
      date: "2027-01-01",
      reference: "102",
    },
    pastPayments: [
      {
        supplier: "Supplier A",
        amount: 5_000,
        date: "2027-01-01",
        reference: "101",
      },
    ],
    owed: 25_000,
    today: "2027-01-02",
    newSupplierLimit: 10_000,
  });

  expect(result.answer).toBe("record");
});

test("case 22: exclude other suppliers from the payment average", () => {
  const result = checkPayment({
    payment: {
      supplier: "Supplier B",
      amount: 20_000,
      date: "2027-01-02",
    },
    pastPayments: [
      { supplier: "Supplier B", amount: 4_000, date: "2026-12-10" },
      { supplier: "Supplier B", amount: 5_000, date: "2026-12-15" },
      { supplier: "Supplier B", amount: 6_000, date: "2026-12-20" },
      { supplier: "Supplier C", amount: 85_000, date: "2026-12-25" },
    ],
    owed: 30_000,
    today: "2027-01-02",
    newSupplierLimit: 10_000,
  });

  expect(result.answer).toBe("ask");
});

test("case 23: ask when only the new payment has a reference", () => {
  const result = checkPayment({
    payment: {
      supplier: "Supplier A",
      amount: 5_000,
      date: "2027-01-01",
      reference: "101",
    },
    pastPayments: [
      {
        supplier: "Supplier A",
        amount: 5_000,
        date: "2027-01-01",
      },
    ],
    owed: 25_000,
    today: "2027-01-02",
    newSupplierLimit: 10_000,
  });

  expect(result.answer).toBe("ask");
});

test("case 24: record a payment belonging to a different supplier", () => {
  const result = checkPayment({
    payment: {
      supplier: "Supplier B",
      amount: 5_000,
      date: "2027-01-01",
      reference: "101",
    },
    pastPayments: [
      {
        supplier: "Supplier A",
        amount: 5_000,
        date: "2027-01-01",
        reference: "101",
      },
    ],
    owed: 25_000,
    today: "2027-01-02",
    newSupplierLimit: 10_000,
  });

  expect(result.answer).toBe("record");
});

test("case 25: refuse a duplicate reference with trailing spaces", () => {
  const result = checkPayment({
    payment: {
      supplier: "Supplier A",
      amount: 5_000,
      date: "2027-01-01",
      reference: "101 ",
    },
    pastPayments: [
      {
        supplier: "Supplier A",
        amount: 5_000,
        date: "2027-01-01",
        reference: "101",
      },
    ],
    owed: 25_000,
    today: "2027-01-02",
    newSupplierLimit: 10_000,
  });

  expect(result.answer).toBe("refuse");
});

test("case 26: ask when same reference has a different date", () => {
  const result = checkPayment({
    payment: {
      supplier: "Supplier A",
      amount: 5_000,
      date: "2027-01-02",
      reference: "101",
    },
    pastPayments: [
      {
        supplier: "Supplier A",
        amount: 5_000,
        date: "2027-01-01",
        reference: "101",
      },
    ],
    owed: 25_000,
    today: "2027-01-02",
    newSupplierLimit: 10_000,
  });

  expect(result.answer).toBe("ask");
});

test("case 27: ask when same reference has a different amount", () => {
  const result = checkPayment({
    payment: {
      supplier: "Supplier A",
      amount: 5_500,
      date: "2027-01-01",
      reference: "101",
    },
    pastPayments: [
      {
        supplier: "Supplier A",
        amount: 5_000,
        date: "2027-01-01",
        reference: "101",
      },
    ],
    owed: 25_000,
    today: "2027-01-02",
    newSupplierLimit: 10_000,
  });

  expect(result.answer).toBe("ask");
});

test("case 28: refuse a payment when owed is invalid", () => {
  const result = checkPayment({
    payment: {
      supplier: "Supplier A",
      amount: 5_000,
      date: "2027-01-02",
    },
    pastPayments: [],
    owed: Number("kharab"),
    today: "2027-01-02",
    newSupplierLimit: 10_000,
  });

  expect(result.answer).toBe("refuse");
  expect(result.reason).toContain("owed");
});

test("case 29: refuse a payment when supplier limit is invalid", () => {
  const result = checkPayment({
    payment: {
      supplier: "Supplier A",
      amount: 5_000,
      date: "2027-01-02",
    },
    pastPayments: [],
    owed: 25_000,
    today: "2027-01-02",
    newSupplierLimit: Number("kharab"),
  });

  expect(result.answer).toBe("refuse");
  expect(result.reason).toContain("limit");
});
