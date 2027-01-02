import { expect, test } from "vitest";
import { lookupSupplierLedger } from "../src/ledger.ts";

test("the code works out what is still owed", () => {
  // 48,000 - 10,000 - 8,000 = 30,000 owed before. 30,000 - 5,000 = 25,000 owed now.
  expect(lookupSupplierLedger({ supplier: "Supplier A", newPayment: 5_000 })).toMatchObject({
    owedBefore: 30_000,
    owedNow: 25_000,
  });
});

test.each([
  ["an unknown supplier", { supplier: "Supplier Z", newPayment: 5_000 }],
  ["a payment written as text", { supplier: "Supplier A", newPayment: "5,000" }],
  ["a negative payment", { supplier: "Supplier A", newPayment: -5_000 }],
  ["no input at all", null],
])("%s gives an error and no balance", (_name, input) => {
  const result = lookupSupplierLedger(input);
  expect(result).toHaveProperty("error");
  expect(result).not.toHaveProperty("owedNow");
});
