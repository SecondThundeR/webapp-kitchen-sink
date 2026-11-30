import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import process from "node:process";

async function telegram(method, body) {
  const response = await fetch(
    `https://api.telegram.org/bot${process.env.BOT_TOKEN}/${method}`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(15000),
    },
  );
  const data = await response.json();
  if (!response.ok || !data.ok) {
    throw new Error(`Telegram ${method} failed (HTTP ${response.status}).`);
  }
  return data.result;
}

function pushMiniApp() {
  return spawnSync(
    "npx",
    [
      "--yes",
      "--package=@tgcloud/cli@0.2.0",
      "tgcloud",
      "push",
      "tgcloud/endpoints/ping.js",
      "dist/",
    ],
    { stdio: "inherit" },
  );
}

export async function deploy({ env, push, callBotApi }) {
  const {
    BOT_TOKEN,
    BOT_WEBHOOK,
    BOT_WEBHOOK_SECRET,
    BOT_ALLOWED_UPDATES = "[]",
  } = env;

  if (
    !/^\d+:[\w-]+$/.test(BOT_TOKEN ?? "") ||
    !/^[\w-]{12,256}$/.test(BOT_WEBHOOK_SECRET ?? "") ||
    !URL.canParse(BOT_WEBHOOK) ||
    new URL(BOT_WEBHOOK).protocol !== "https:"
  ) {
    throw new Error(
      "Check BOT_TOKEN, BOT_WEBHOOK and BOT_WEBHOOK_SECRET on the production Railway bot service.",
    );
  }
  const cloudToken =
    env.TGCLOUD_TOKEN ||
    JSON.parse(readFileSync(".tgcloud/credentials", "utf8")).token;
  if (cloudToken.split(":")[0] !== `app${BOT_TOKEN.split(":")[0]}`) {
    throw new Error("Railway and tgcloud are linked to different bots.");
  }

  const allowedUpdates = JSON.parse(BOT_ALLOWED_UPDATES);
  if (
    !Array.isArray(allowedUpdates) ||
    !allowedUpdates.every((u) => typeof u === "string")
  ) {
    throw new Error(
      "BOT_ALLOWED_UPDATES must be a JSON array of update types.",
    );
  }

  // Check Bot API access before an upload can disconnect the hosted bot.
  await callBotApi("getWebhookInfo");
  const result = push();

  // A push can reach Telegram even if the CLI loses the response.
  await callBotApi("setWebhook", {
    url: BOT_WEBHOOK,
    secret_token: BOT_WEBHOOK_SECRET,
    allowed_updates: allowedUpdates,
  });
  if ((await callBotApi("getWebhookInfo")).url !== BOT_WEBHOOK) {
    throw new Error("Telegram did not retain the hosted bot webhook URL.");
  }
  console.log("Hosted bot webhook verified.");
  if (result.error) throw result.error;
  return result.status ?? 1;
}

if (import.meta.main) {
  try {
    process.exitCode = await deploy({
      env: process.env,
      push: pushMiniApp,
      callBotApi: telegram,
    });
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
