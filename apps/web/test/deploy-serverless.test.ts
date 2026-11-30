import assert from "node:assert/strict";
import { test } from "node:test";
import { deploy } from "../scripts/deploy-serverless.mjs";

const env = {
  BOT_TOKEN: "123:test",
  TGCLOUD_TOKEN: "app123:test",
  BOT_WEBHOOK: "https://example.test/webhook",
  BOT_WEBHOOK_SECRET: "test-secret-value",
  BOT_ALLOWED_UPDATES: '["message","callback_query"]',
};

for (const status of [0, 1]) {
  test(`restore webhook after a push that clears it and exits ${status}`, async () => {
    let url = env.BOT_WEBHOOK;
    const calls: string[] = [];
    const exitCode = await deploy({
      env,
      push() {
        calls.push("push");
        url = "";
        return { status };
      },
      callBotApi(method: string, body?: { url: string }) {
        calls.push(method);
        if (method === "setWebhook") {
          assert.deepEqual(body, {
            url: env.BOT_WEBHOOK,
            secret_token: env.BOT_WEBHOOK_SECRET,
            allowed_updates: ["message", "callback_query"],
          });
          url = body.url;
          return true;
        }
        return { url };
      },
    });
    assert.equal(exitCode, status);
    assert.equal(url, env.BOT_WEBHOOK);
    assert.deepEqual(calls, [
      "getWebhookInfo",
      "push",
      "setWebhook",
      "getWebhookInfo",
    ]);
  });
}
