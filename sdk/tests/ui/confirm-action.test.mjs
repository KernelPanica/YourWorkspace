import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ConfirmAction } from "../../packages/ui/dist/confirm-action.js";

const props = {
  open: true,
  onClose() {},
  async onConfirm() {},
  title: "Remove saved view?",
  description: "The view will be removed. Tickets remain available.",
  confirmLabel: "Remove",
  cancelLabel: "Cancel",
  closeLabel: "Close confirmation",
  failureMessage: "Could not remove the view. Try again.",
};
test("confirmation names the dialog, prioritizes cancel and renders controlled errors", () => {
  const markup = renderToStaticMarkup(
    h(ConfirmAction, {
      ...props,
      error: "Permission changed. Refresh the list.",
    }),
  );
  assert.match(markup, /aria-labelledby/);
  assert.match(markup, /Remove saved view\?/);
  assert.match(markup, /Tickets remain available/);
  assert.match(markup, /<button[^>]*autofocus[^>]*>Cancel/);
  assert.match(markup, /role="alert"/);
  assert.match(markup, /Permission changed/);
  assert.doesNotMatch(markup, /Could not remove/);
});
test("pending disables confirmation, cancellation and header close with busy semantics", () => {
  const markup = renderToStaticMarkup(
    h(ConfirmAction, { ...props, pending: true }),
  );
  assert.match(markup, /aria-busy="true"/);
  assert.equal((markup.match(/disabled=""/g) || []).length, 3);
  assert.match(markup, /aria-label="Close confirmation"/);
  assert.match(markup, /type="button"/);
});
