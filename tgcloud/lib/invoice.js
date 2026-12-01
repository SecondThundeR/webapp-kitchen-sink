import { EndpointError } from "sdk";

const positiveInteger = (v) => Number.isSafeInteger(v) && v > 0;
const text = (value, limit) =>
  typeof value === "string" && value.length > 0 && value.length <= limit;

function check(valid, field) {
  if (!valid)
    throw new EndpointError(`Invalid invoice field: ${field}`, {
      code: "INVALID_INVOICE",
      field,
    });
}

export function invoice(input, stars) {
  check(input && typeof input === "object", "invoice");
  check(text(input.title, 32), "title");
  check(text(input.description, 255), "description");
  check(
    Array.isArray(input.prices) &&
      input.prices.length > 0 &&
      (!stars || input.prices.length === 1),
    "prices",
  );
  const prices = input.prices.map((price) => {
    check(
      price &&
        typeof price.label === "string" &&
        price.label.length &&
        positiveInteger(price.amount),
      "prices",
    );
    return { label: price.label, amount: price.amount };
  });
  const result = {
    title: input.title,
    description: input.description,
    prices,
    currency: stars ? "XTR" : input.currency,
    payload: `${stars ? "stars" : "regular"}-order-${Date.now()}`,
  };
  if (input.photo_url !== undefined) {
    check(
      typeof input.photo_url === "string" &&
        /^https?:\/\/[^\s/]+(?:[/?#][^\s]*)?$/i.test(input.photo_url),
      "photo_url",
    );
    result.photo_url = input.photo_url;
  }
  for (const key of ["photo_size", "photo_width", "photo_height"]) {
    if (input[key] === undefined) continue;
    check(Number.isSafeInteger(input[key]) && input[key] >= 0, key);
    result[key] = input[key];
  }
  if (stars) {
    if (input.subscription_period !== undefined) {
      check(
        input.subscription_period === 2592000 && prices[0].amount <= 10000,
        "subscription_period",
      );
      result.subscription_period = input.subscription_period;
    }
    return result;
  }

  check(
    typeof result.currency === "string" &&
      /^[A-Z]{3}$/.test(result.currency) &&
      result.currency !== "XTR",
    "currency",
  );
  for (const key of [
    "need_name",
    "need_phone_number",
    "need_email",
    "need_shipping_address",
    "is_flexible",
  ]) {
    if (input[key] === undefined) continue;
    check(typeof input[key] === "boolean", key);
    result[key] = input[key];
  }
  if (input.max_tip_amount !== undefined) {
    check(positiveInteger(input.max_tip_amount), "max_tip_amount");
    result.max_tip_amount = input.max_tip_amount;
  }
  if (input.suggested_tip_amounts !== undefined) {
    const tips = input.suggested_tip_amounts;
    check(
      Array.isArray(tips) &&
        tips.length <= 4 &&
        tips.every(
          (tip, index) =>
            positiveInteger(tip) &&
            tip <= result.max_tip_amount &&
            (!index || tip > tips[index - 1]),
        ),
      "suggested_tip_amounts",
    );
    result.suggested_tip_amounts = tips;
  }
  return result;
}
