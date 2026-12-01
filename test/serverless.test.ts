import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { test } from "node:test";

// Load the actual deployable modules with a recording Bot API in place of
// the platform's virtual SDK. The private config uses a synthetic token.
registerHooks({
  resolve(specifier, context, next) {
    if (specifier === "../lib/paymentConfig.js") {
      return {
        shortCircuit: true,
        url: "data:text/javascript,export const providerToken='test-provider'",
      };
    }
    if (specifier === "sdk") {
      const fixture = `
        export const calls = [];
        export const failures = new Map();
        export class BotApiError extends Error {}
        export class EndpointError extends Error {}
        export const api = new Proxy({}, {get: (_, method) => async (args) => {
          calls.push([method, args]);
          const error = failures.get(method)?.shift();
          if (error instanceof Error) throw error;
          if (error) throw Object.assign(new BotApiError(error.description), { description: "" }, error);
          if (method === "createInvoiceLink") return "test-url";
          if (method === "getMe") return { id: 123, username: "test_bot" };
          return { id: "result" };
        }});
      `;
      return {
        shortCircuit: true,
        url: `data:text/javascript,${encodeURIComponent(fixture)}`,
      };
    }
    return next(specifier, context);
  },
});
const { calls, failures } = await import("sdk");
const { default: message } = await import("../tgcloud/handlers/message.js");
const context = { initData: { user: { id: 42 } } };
const chat = { type: "private", id: 42 };

test("launch commands target the active bot's hosted Mini App", async () => {
  for (const command of ["start", "keyboard", "minimized"]) {
    const text = `/${command}@test_bot`;
    await message({
      chat,
      text,
      entities: [{ type: "bot_command", offset: 0, length: text.length }],
    });
    const markup = calls.at(-1)[1].reply_markup;
    const buttons =
      command === "keyboard" ? markup.keyboard : markup.inline_keyboard;
    assert.equal(
      buttons[0][0].web_app.url,
      `https://app123.tgcloud.ai/${command === "start" ? "" : `?mode=${command}`}`,
    );
  }
});

const firstPayment = {
  message_id: 107,
  chat,
  from: { id: 42 },
  successful_payment: {
    currency: "XTR",
    telegram_payment_charge_id: "first-charge",
    is_recurring: true,
    is_first_recurring: true,
  },
};

const firstCharge = { user_id: 42, telegram_payment_charge_id: "first-charge" };

test("a failed chat notification cannot block refund or cancellation", async () => {
  calls.length = 0;
  failures.set("sendMessage", [new Error("Message unavailable")]);
  await assert.rejects(message(firstPayment), /Message unavailable/);
  assert.deepEqual(calls.slice(0, 2), [
    ["refundStarPayment", firstCharge],
    ["editUserStarSubscription", { ...firstCharge, is_canceled: true }],
  ]);
});

test("refund retries stop after one transient retry and cancellation still runs", async () => {
  const unavailable = { code: 503, description: "Service unavailable" };
  for (const errors of [[unavailable], [unavailable, unavailable]]) {
    calls.length = 0;
    failures.set("refundStarPayment", [...errors]);
    await message(firstPayment);
    assert.deepEqual(calls.slice(0, 3), [
      ["refundStarPayment", firstCharge],
      ["refundStarPayment", firstCharge],
      ["editUserStarSubscription", { ...firstCharge, is_canceled: true }],
    ]);
    const status = calls[3][1].text;
    assert.match(status, errors.length === 1 ? /refunded/i : /\/refund/);
    assert.match(status, /renewal is off/i);
  }
});

test("rate-limited cancellation reports the wait and preserves the successful refund", async () => {
  calls.length = 0;
  failures.set("editUserStarSubscription", [
    { code: 429, parameters: { retry_after: 12 } },
  ]);
  await message(firstPayment);
  const [method, status] = calls[2];
  assert.equal(method, "sendMessage");
  assert.equal(status.reply_parameters.message_id, firstPayment.message_id);
  assert.match(status.text, /Stars refunded/);
  assert.match(status.text, /Cancellation unconfirmed.*12 seconds.*\/refund/);
});

test("renewals refund their own charge and direct cancellation to the first receipt", async () => {
  calls.length = 0;
  await message({
    ...firstPayment,
    successful_payment: {
      currency: "XTR",
      is_recurring: true,
      telegram_payment_charge_id: "renewal-charge",
    },
  });
  assert.deepEqual(calls[0], [
    "refundStarPayment",
    { user_id: 42, telegram_payment_charge_id: "renewal-charge" },
  ]);
  assert.ok(
    calls.every(([method]: [string]) => method !== "editUserStarSubscription"),
  );
  assert.match(calls[1][1].text, /first.*receipt/i);
});

test("retrying the first receipt can cancel renewal after the payment was already refunded", async () => {
  calls.length = 0;
  failures.set("refundStarPayment", [
    { code: 400, description: "CHARGE_ALREADY_REFUNDED" },
  ]);
  await message({
    chat,
    from: firstPayment.from,
    text: "/refund",
    entities: [{ type: "bot_command", offset: 0, length: 7 }],
    reply_to_message: firstPayment,
  });
  assert.deepEqual(calls.at(-2), [
    "editUserStarSubscription",
    { ...firstCharge, is_canceled: true },
  ]);
  assert.match(calls.at(-1)[1].text, /renewal is off/i);
});

test("prepared items and session use verified user data", async () => {
  for (const name of [
    "prepareInlineMessage",
    "prepareKeyboardButton",
    "validateSession",
  ]) {
    const { default: endpoint } = await import(
      `../tgcloud/endpoints/${name}.js`
    );
    const result = await endpoint({ user_id: 7 }, context);
    if (name === "validateSession")
      assert.deepEqual(result, { user: { id: 42 } });
    else {
      assert.deepEqual(result, { id: "result" });
      assert.equal(calls.at(-1)[1].user_id, 42);
    }
  }
});

test("invoice endpoints validate prices and own payload, currency and credentials", async () => {
  const { default: regular } = await import(
    "../tgcloud/endpoints/createRegularInvoice.js"
  );
  const { default: stars } = await import(
    "../tgcloud/endpoints/createStarsInvoice.js"
  );
  const input = {
    title: "Test",
    description: "Test",
    prices: [{ label: "Item", amount: 10 }],
    currency: "USD",
    provider_token: "client",
    payload: "client",
  };
  assert.deepEqual(await regular(input), { url: "test-url" });
  assert.equal(calls.at(-1)[1].provider_token, "test-provider");
  assert.notEqual(calls.at(-1)[1].payload, "client");
  await stars(input);
  assert.equal(calls.at(-1)[1].currency, "XTR");
  assert.equal(calls.at(-1)[1].provider_token, undefined);
  await assert.rejects(
    regular({ ...input, prices: [{ label: "Item", amount: 1.5 }] }),
    /prices/,
  );
  await assert.rejects(
    stars({ ...input, subscription_period: 1 }),
    /subscription_period/,
  );
});

test("both emoji manifests account for all bundled emoji media", () => {
  const dir = new URL("../public/", import.meta.url);
  const mediaPaths = new Set<string>();
  for (const name of ["ApplicationEmoji", "NecoMoji"]) {
    const { emojis } = JSON.parse(
      readFileSync(new URL(`emoji/${name}.json`, dir), "utf8"),
    );
    assert.ok(emojis.length);
    for (const emoji of emojis) {
      assert.match(emoji.id, /^\d+$/);
      mediaPaths.add(emoji.file_path);
      const bytes = readFileSync(new URL(emoji.file_path.slice(1), dir));
      if (emoji.is_animated)
        assert.ok(JSON.parse(bytes.toString()).layers.length);
      else if (emoji.is_video) assert.equal(bytes.readUInt32BE(), 0x1a45dfa3);
      else assert.equal(bytes.toString("ascii", 8, 12), "WEBP");
    }
  }
  for (const name of readdirSync(new URL("emoji/", dir))) {
    if (/^\d+\.(json|webm|webp)$/.test(name))
      assert.ok(
        mediaPaths.has(`/emoji/${name}`),
        `Unreferenced emoji: ${name}`,
      );
  }
});

test("keyboard sendData and contacts are echoed in private chats", async () => {
  await message({ chat, web_app_data: { data: "hello" } });
  assert.deepEqual(calls.at(-1), [
    "sendMessage",
    {
      chat_id: 42,
      text: "Received: hello",
      reply_markup: { remove_keyboard: true },
    },
  ]);
  const contact = { first_name: "Ana", phone_number: "123" };
  await message({ chat, contact });
  assert.deepEqual(JSON.parse(calls.at(-1)[1].text), contact);
});

test("keyboard echoes keep the prefix only when the whole reply fits", async () => {
  for (const length of [4086, 4087, 4096]) {
    const data = "x".repeat(length);
    await message({ chat, web_app_data: { data } });
    assert.deepEqual(calls.at(-1), [
      "sendMessage",
      {
        chat_id: chat.id,
        text: length === 4086 ? `Received: ${data}` : data,
        reply_markup: { remove_keyboard: true },
      },
    ]);
  }
});

test("callback, shipping and checkout handlers answer their originating queries", async () => {
  const { default: callback } = await import(
    "../tgcloud/handlers/callback_query.js"
  );
  const { default: shipping } = await import(
    "../tgcloud/handlers/shipping_query.js"
  );
  const { default: checkout } = await import(
    "../tgcloud/handlers/pre_checkout_query.js"
  );
  await callback({ id: "cb", message: { chat } });
  assert.deepEqual(calls.at(-1), [
    "answerCallbackQuery",
    { callback_query_id: "cb" },
  ]);
  await shipping({ id: "ship" });
  const [method, answer] = calls.at(-1);
  assert.equal(method, "answerShippingQuery");
  assert.equal(answer.shipping_query_id, "ship");
  assert.deepEqual(
    answer.shipping_options.map((option: { id: string }) => option.id),
    ["today", "yesterday", "instant", "pochta"],
  );
  await checkout({ id: "pay" });
  assert.deepEqual(calls.at(-1), [
    "answerPreCheckoutQuery",
    { pre_checkout_query_id: "pay", ok: true },
  ]);
});

test("a refund retry only accepts the current payer's Stars receipt", async () => {
  const command = {
    chat,
    from: { id: 42 },
    text: "/refund",
    entities: [{ type: "bot_command", offset: 0, length: 7 }],
  };
  const receipt = {
    chat,
    from: command.from,
    successful_payment: {
      currency: "XTR",
      telegram_payment_charge_id: "test-charge",
    },
  };
  calls.length = 0;
  await message({
    ...command,
    reply_to_message: { ...receipt, from: { id: 9 } },
  });
  assert.ok(
    calls.every(([method]: [string]) => method !== "refundStarPayment"),
  );
  await message({ ...command, reply_to_message: receipt });
  assert.deepEqual(calls.at(-2), [
    "refundStarPayment",
    { user_id: 42, telegram_payment_charge_id: "test-charge" },
  ]);
});
