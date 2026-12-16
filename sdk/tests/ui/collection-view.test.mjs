import { test } from "node:test";
import assert from "node:assert/strict";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { CollectionView } from "../../packages/ui/dist/collection-view.js";
const search = { label: "Search people", value: "Ada", onChange() {} };
test("collection composes controlled search, filters, count and product content", () => {
  const html = renderToStaticMarkup(
    h(
      CollectionView,
      {
        label: "People",
        search,
        filters: h(
          "select",
          { "aria-label": "Team" },
          h("option", null, "Core"),
        ),
        summary: "1 person",
      },
      h("ul", null, h("li", null, "Ada")),
    ),
  );
  assert.match(html, /role="search"/);
  assert.match(html, /type="search"/);
  assert.match(html, /value="Ada"/);
  assert.match(html, /Search people/);
  assert.match(html, /aria-label="Team"/);
  assert.match(html, /role="status"/);
  assert.match(html, /<li>Ada<\/li>/);
});
test("loading, empty and error replace stale collection content without hiding search", () => {
  for (const kind of ["loading", "empty", "error"]) {
    const html = renderToStaticMarkup(
      h(
        CollectionView,
        {
          label: "People",
          search,
          state: { kind, title: "State title", description: "State details" },
          onRetry() {},
          retryLabel: "Try again",
        },
        "stale records",
      ),
    );
    assert.doesNotMatch(html, /stale records/);
    assert.match(html, /State title/);
    assert.match(html, /State details/);
    assert.match(html, /type="search"/);
    assert.match(html, kind === "error" ? /role="alert"/ : /role="status"/);
    if (kind === "loading") assert.match(html, /aria-busy="true"/);
    if (kind === "error") assert.match(html, /Try again/);
    else assert.doesNotMatch(html, /Try again/);
  }
});
