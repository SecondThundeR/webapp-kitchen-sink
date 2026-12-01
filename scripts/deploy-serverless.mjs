import { execFileSync } from "node:child_process";
import { unlinkSync, writeFileSync } from "node:fs";
import { setTimeout as sleep } from "node:timers/promises";

const paymentConfig = new URL(
  "../tgcloud/lib/paymentConfig.js",
  import.meta.url,
);

export async function deploy(token, run, path = paymentConfig, wait = sleep) {
  if (!token?.trim())
    throw new Error(
      "Set PAYMENT_PROVIDER_TOKEN for regular invoices before deploying.",
    );
  writeFileSync(
    path,
    `export const providerToken = ${JSON.stringify(token)};\n`,
    { flag: "wx", mode: 0o600 },
  );
  try {
    run(["push"]);
  } finally {
    unlinkSync(path);
  }

  for (let attempt = 1; ; attempt++) {
    try {
      run(["webhook", "sync"]);
      return;
    } catch (error) {
      if (
        attempt >= 3 ||
        !/\bHTTP (502|503|504)\b/.test(error.stderr?.toString())
      )
        throw error;
      const delay = attempt * 2000;
      console.warn(`Retrying webhook sync in ${delay / 1000}s...`);
      await wait(delay);
    }
  }
}

if (import.meta.main) {
  await deploy(process.env.PAYMENT_PROVIDER_TOKEN, (args) => {
    const command = [
      "--yes",
      "--package=@tgcloud/cli@0.2.0",
      "tgcloud",
      ...args,
    ];
    if (args[0] === "push") {
      execFileSync("npx", command, { stdio: "inherit" });
      return;
    }
    try {
      execFileSync("npx", command, { stdio: ["inherit", "inherit", "pipe"] });
    } catch (error) {
      if (error.stderr) process.stderr.write(error.stderr);
      throw error;
    }
  });
}
