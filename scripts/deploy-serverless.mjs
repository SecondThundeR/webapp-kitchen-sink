import { execFileSync } from "node:child_process";
import { unlinkSync, writeFileSync } from "node:fs";

const paymentConfig = new URL(
  "../tgcloud/lib/paymentConfig.js",
  import.meta.url,
);

export function deploy(token, run, path = paymentConfig) {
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
    run(["webhook", "sync"]);
  } finally {
    unlinkSync(path);
  }
}

if (import.meta.main) {
  deploy(process.env.PAYMENT_PROVIDER_TOKEN, (args) => {
    execFileSync(
      "npx",
      ["--yes", "--package=@tgcloud/cli@0.2.0", "tgcloud", ...args],
      { stdio: "inherit" },
    );
  });
}
