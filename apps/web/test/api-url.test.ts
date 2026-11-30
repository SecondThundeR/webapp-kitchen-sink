import assert from "node:assert/strict";
import process from "node:process";
import { test } from "node:test";
import viteConfig from "../vite.config.ts";

test("reject a production build with no API origin", () => {
  process.env.VITE_API_URL = "";
  assert.throws(
    () => viteConfig({ command: "build", mode: "production" }),
    /VITE_API_URL/,
  );
});
