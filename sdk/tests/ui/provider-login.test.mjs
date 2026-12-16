import assert from "node:assert/strict";
import { test } from "node:test";
import { localLoginReturn } from "../../packages/ui/dist/provider-login.js";

test("provider return keeps document query and anchor", () => {
  const target = "/documents/design%20notes?view=source#draft";
  assert.equal(localLoginReturn(target), target);
});

test("provider return accepts only local paths", () => {
  for (const target of [null, "", "//example.com", "/\\example.com", "/\n/example.com", "https://example.com"]) {
    assert.equal(localLoginReturn(target), null);
  }
});
