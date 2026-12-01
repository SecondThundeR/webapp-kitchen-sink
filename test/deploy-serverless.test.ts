import assert from "node:assert/strict";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { deploy } from "../scripts/deploy-serverless.mjs";

for (const failPush of [true, false]) {
  test(`clean up private payment config and sync only after a successful push (failPush=${failPush})`, (t) => {
    const dir = mkdtempSync(join(tmpdir(), "tgcloud-test-"));
    t.after(() => rmSync(dir, { recursive: true, force: true }));
    const config = join(dir, "paymentConfig.js");
    const calls: string[][] = [];
    function run(args: string[]) {
      calls.push(args);
      assert.match(readFileSync(config, "utf8"), /example-token/);
      if (failPush) throw new Error("upload failed");
    }
    const release = () => deploy("example-token", run, config);
    if (failPush) assert.throws(release, /upload failed/);
    else release();
    assert.equal(existsSync(config), false);
    assert.deepEqual(
      calls,
      failPush ? [["push"]] : [["push"], ["webhook", "sync"]],
    );
  });
}
