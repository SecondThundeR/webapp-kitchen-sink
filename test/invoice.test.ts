import assert from "node:assert/strict";
import { test } from "node:test";
import { regularInvoicePayload } from "../src/pages/invoice/regular-invoice-payload.ts";

for (const [currency, price, priceUnits, tip, tipUnits] of [
  ["JPY", 500, 500, 2, 2],
  ["USD", 0.29, 29, 0.07, 7],
  ["BHD", 1.234, 1234, 0.005, 5],
] as const) {
  test(`convert prices, max tip, and sorted suggested tips for ${currency}`, () => {
    const invoice = regularInvoicePayload({
      title: "Test",
      description: "Test",
      currency,
      prices: [{ label: "Item", amount: price }],
      max_tip_amount: price,
      suggested_tip_amounts: [{ tip: price }, { tip }],
    });
    assert.equal(invoice.prices[0].amount, priceUnits);
    assert.equal(invoice.max_tip_amount, priceUnits);
    assert.deepEqual(invoice.suggested_tip_amounts, [tipUnits, priceUnits]);
  });
}

test("reject amounts smaller than the currency's smallest unit", () => {
  assert.throws(
    () =>
      regularInvoicePayload({
        title: "Test",
        description: "Test",
        currency: "JPY",
        prices: [{ label: "Item", amount: 1.5 }],
      }),
    RangeError,
  );
});
