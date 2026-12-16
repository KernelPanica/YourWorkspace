import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Breadcrumbs } from "../../packages/ui/dist/breadcrumbs.js";

test("breadcrumbs name the hierarchy, use real links and hide separators", () => {
  const markup = renderToStaticMarkup(
    h(Breadcrumbs, {
      label: "File path",
      trailingSeparator: true,
      items: [
        { id: "home", label: "Files", href: "/" },
        { id: "parent", label: "Research & design", href: "/folders/a%2Fb" },
        {
          id: "current",
          label: "Release <notes>",
          current: true,
          href: "/documents/notes",
        },
      ],
    }),
  );
  assert.match(markup, /<nav[^>]*aria-label="File path"/);
  assert.match(markup, /<ol>/);
  assert.match(markup, /<a href="\/">Files<\/a>/);
  assert.match(markup, /href="\/folders\/a%2Fb"/);
  assert.match(
    markup,
    /<span aria-current="page">Release &lt;notes&gt;<\/span>/,
  );
  assert.doesNotMatch(markup, /href="\/documents\/notes"/);
  assert.equal((markup.match(/aria-hidden="true"/g) || []).length, 3);
});
test("router links are supplied by the consumer without replacing their semantics", () => {
  const markup = renderToStaticMarkup(
    h(Breadcrumbs, {
      label: "Workspace",
      items: [{ id: "home", label: "Spaces", href: "/spaces" }],
      renderLink: (item) =>
        h("a", { href: item.href, "data-router": "preserved" }, item.label),
    }),
  );
  assert.match(
    markup,
    /<a href="\/spaces" data-router="preserved">Spaces<\/a>/,
  );
  assert.equal(
    renderToStaticMarkup(h(Breadcrumbs, { label: "Empty", items: [] })),
    "",
  );
});
