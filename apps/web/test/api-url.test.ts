import assert from "node:assert/strict";
import { test } from "node:test";
import viteConfig from "../vite.config.ts";

test("production build config works without an external API", () => {
  process.env.VITE_API_URL = "";
  assert.doesNotThrow(() =>
    viteConfig({ command: "build", mode: "production" }),
  );
});
