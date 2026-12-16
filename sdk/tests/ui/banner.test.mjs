import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as ui from "../../packages/ui/dist/index.js";

test("Banner exposes accessible error content and composed actions", () => {
  assert.equal(typeof ui.Banner, "object", "Banner must be exported with a forwarded ref");
  const html = renderToStaticMarkup(h(ui.Banner, {
    tone: "error", title: "Save failed", description: "Try again.",
    actions: h(ui.Button, null, "Retry"), onDismiss() {}, dismissLabel: "Dismiss error",
  }));
  assert.match(html, /role="alert"/);
  assert.match(html, /aria-labelledby="([^"]+)"/);
  assert.match(html, /aria-describedby="([^"]+)"/);
  assert.match(html, /Save failed/);
  assert.match(html, /Try again\./);
  assert.match(html, /type="button"[^>]*>Retry/);
  assert.match(html, /aria-label="Dismiss error"/);
});

test("Banner supports all tones and caller announcement semantics", () => {
  for (const tone of ["neutral", "info", "success", "warning", "error", "tip"]) {
    const html = renderToStaticMarkup(h(ui.Banner, { tone, title: tone, role: "region", "aria-label": "Notice" }, "Details"));
    assert.match(html, new RegExp(`yws-banner--${tone}`));
    assert.match(html, /role="region"/);
    assert.match(html, /Details/);
    assert.doesNotMatch(html, /aria-label="Dismiss/);
  }
  assert.match(renderToStaticMarkup(h(ui.Banner, { title: "Hint" })), /role="status"/);
});

test("custom HEX is scoped to the banner and preserves tone semantics", () => {
  for (const color of ["#abc", " #12aBcF "]) {
    const html = renderToStaticMarkup(h(ui.Banner, { color, title: "Error", tone: "error", style: {margin: 4} }));
    assert.ok(html.includes("--yws-banner-color:" + color.trim()));
    assert.match(html, /margin:4px/);
    assert.match(html, /role="alert"/);
  }
  for (const color of [undefined, "", "#ab", "#abcde", "red", "var(--other)"])
    assert.doesNotMatch(renderToStaticMarkup(h(ui.Banner, {color, title:"Hint"})), /yws-banner--custom/);
});
