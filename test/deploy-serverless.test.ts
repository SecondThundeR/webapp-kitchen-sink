import assert from "node:assert/strict";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { deploy } from "../scripts/deploy-serverless.mjs";

for (const failPush of [true, false]) {
  test(`clean up private payment config and sync only after a successful push (failPush=${failPush})`, async (t) => {
    const dir = mkdtempSync(join(tmpdir(), "tgcloud-test-"));
    t.after(() => rmSync(dir, { recursive: true, force: true }));
    const config = join(dir, "paymentConfig.js");
    const calls: string[][] = [];
    function run(args: string[]) {
      calls.push(args);
      if (args[0] === "push")
        assert.match(readFileSync(config, "utf8"), /example-token/);
      if (failPush) throw new Error("upload failed");
    }
    const release = () => deploy("example-token", run, config);
    if (failPush) await assert.rejects(release, /upload failed/);
    else await release();
    assert.equal(existsSync(config), false);
    assert.deepEqual(
      calls,
      failPush ? [["push"]] : [["push"], ["webhook", "sync"]],
    );
  });
}

for (const [status, failures, attempts] of [
  [502, 1, 2],
  [503, 3, 3],
  [401, 1, 1],
]) {
  test(`webhook HTTP ${status} with ${failures} failures takes ${attempts} attempts`, async (t) => {
    const dir = mkdtempSync(join(tmpdir(), "tgcloud-test-"));
    t.after(() => rmSync(dir, { recursive: true, force: true }));
    const config = join(dir, "paymentConfig.js");
    const calls: string[][] = [];
    const delays: number[] = [];
    let syncs = 0;
    function run(args: string[]) {
      calls.push(args);
      if (args[0] === "webhook" && ++syncs <= failures) {
        throw Object.assign(new Error("webhook sync failed"), {
          stderr: Buffer.from(
            `Error: Invalid response from server (not JSON). HTTP ${status}\n`,
          ),
        });
      }
    }
    const release = async () =>
      deploy("example-token", run, config, async (ms: number) => {
        delays.push(ms);
      });
    if (failures < attempts) await release();
    else await assert.rejects(release, /webhook sync failed/);
    assert.deepEqual(calls, [
      ["push"],
      ...Array(attempts).fill(["webhook", "sync"]),
    ]);
    assert.deepEqual(delays, [2000, 4000].slice(0, attempts - 1));
    assert.equal(existsSync(config), false);
  });
}
