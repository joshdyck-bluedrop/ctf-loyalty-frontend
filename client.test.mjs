import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { displayTier } from "./src/client.mjs";

test("displays the member's tier from a backend response", () => {
  const resp = JSON.parse(readFileSync(new URL("./fixtures/member-status.json", import.meta.url)));
  assert.equal(displayTier(resp), "gold");
});
