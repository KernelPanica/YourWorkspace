import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { useRecordSubmission } from "../../packages/ui/dist/record-submission.js";

// Exercise request/ref semantics independently of a DOM. YourTask's runtime hook tests
// additionally cover rendered state, controlled draft rerenders and unmount effects.
function mount(options) {
  let submission;
  function Harness() {
    submission = useRecordSubmission(options);
    return null;
  }
  renderToStaticMarkup(h(Harness));
  return submission;
}
function deferred() {
  let resolve;
  let reject;
  const promise = new Promise((yes, no) => {
    resolve = yes;
    reject = no;
  });
  return { promise, resolve, reject };
}

test("same-tick submits send one request and preserve the submitted snapshot", async () => {
  const gate = deferred();
  let calls = 0;
  const draft = Object.freeze({ title: "Release", typeId: "task" });
  const lifecycle = mount({
    draft,
    create: async (submitted) => {
      assert.equal(submitted, draft);
      calls++;
      return gate.promise;
    },
  });
  const first = lifecycle.submit();
  assert.deepEqual(await lifecycle.submit(), { status: "ignored" });
  assert.equal(calls, 1);
  gate.resolve("TASK-1");
  assert.deepEqual(await first, { status: "success", result: "TASK-1" });
  assert.deepEqual(await lifecycle.submit(), { status: "ignored" });
});

test("validation prevents requests and a failed request can retry the identical draft", async () => {
  let valid = false;
  let calls = 0;
  const draft = { title: "Keep me" };
  const lifecycle = mount({
    draft,
    validate: () => (valid ? null : "Choose a space"),
    create: async (submitted) => {
      assert.equal(submitted, draft);
      if (++calls === 1) throw new Error("offline");
      return "TASK-2";
    },
  });
  assert.deepEqual(await lifecycle.submit(), { status: "invalid", message: "Choose a space" });
  assert.equal(calls, 0);
  valid = true;
  assert.equal((await lifecycle.submit()).status, "error");
  assert.deepEqual(draft, { title: "Keep me" });
  assert.deepEqual(await lifecycle.submit(), { status: "success", result: "TASK-2" });
});

test("post-success failure stays successful and cannot replay creation", async () => {
  const failure = new Error("navigation failed");
  let calls = 0;
  const lifecycle = mount({
    draft: {},
    create: async () => {
      calls++;
      return "TASK-3";
    },
    onSuccess: () => {
      throw failure;
    },
  });
  assert.deepEqual(await lifecycle.submit(), {
    status: "success",
    result: "TASK-3",
    completionError: failure,
  });
  assert.deepEqual(await lifecycle.submit(), { status: "ignored" });
  assert.equal(calls, 1);
});

test("reset aborts the old signal and suppresses late success without disturbing a new request", async () => {
  const gates = [deferred(), deferred()];
  const signals = [];
  let successes = 0;
  const lifecycle = mount({
    draft: {},
    create: (_draft, { signal }) => {
      signals.push(signal);
      return gates[signals.length - 1].promise;
    },
    onSuccess: () => {
      successes++;
    },
  });
  const first = lifecycle.submit();
  lifecycle.reset();
  assert.equal(signals[0].aborted, true);
  const second = lifecycle.submit();
  gates[0].resolve("old");
  assert.deepEqual(await first, { status: "cancelled" });
  assert.equal(successes, 0);
  assert.deepEqual(await lifecycle.submit(), { status: "ignored" });
  gates[1].resolve("new");
  assert.deepEqual(await second, { status: "success", result: "new" });
  assert.equal(successes, 1);
});

test("validation and error formatter exceptions do not leave submission locked", async () => {
  let checks = 0;
  const lifecycle = mount({
    draft: {},
    validate: () => {
      if (++checks === 1) throw new Error("validation failed");
    },
    create: async () => "TASK-4",
    errorMessage: () => {
      throw new Error("translation failed");
    },
  });
  assert.equal((await lifecycle.submit()).status, "error");
  assert.deepEqual(await lifecycle.submit(), { status: "success", result: "TASK-4" });
});

test("formatter-triggered reset cannot restore a stale error over the new lifecycle", async () => {
  let lifecycle;
  lifecycle = mount({
    draft: {},
    create: async () => {
      throw new Error("offline");
    },
    errorMessage: () => {
      lifecycle.reset();
      return "stale";
    },
  });
  assert.deepEqual(await lifecycle.submit(), { status: "cancelled" });
});
