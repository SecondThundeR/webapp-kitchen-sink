import { CURRENCIES } from "./constants.ts";
import type { InvoiceSchema } from "./schemas";

export function regularInvoicePayload(data: InvoiceSchema) {
  const currency = CURRENCIES.find(({ code }) => code === data.currency);
  if (!currency) throw new RangeError("Choose a supported currency");

  const { exponent } = currency;
  const scale = 10 ** exponent;
  function toMinorUnits(amount: number) {
    const units = Math.round(amount * scale);
    if (!Number.isSafeInteger(units) || units / scale !== amount) {
      throw new RangeError(
        `Enter a representable ${data.currency} amount with at most ${exponent} decimal places`,
      );
    }
    return units;
  }

  return {
    ...data,
    prices: data.prices.map((price) => ({
      ...price,
      amount: toMinorUnits(price.amount),
    })),
    max_tip_amount:
      data.max_tip_amount === undefined
        ? undefined
        : toMinorUnits(data.max_tip_amount),
    suggested_tip_amounts: data.suggested_tip_amounts
      ?.map(({ tip }) => toMinorUnits(tip))
      .sort((a, b) => a - b),
  };
}
