# @yourworkspace/core

Framework-independent helpers for SSR and client code. ESM JavaScript and TypeScript declarations; no dependencies, browser globals, styles, or React runtime.

```ts
import { html, raw, avatarInitials } from '@yourworkspace/core';
const body = html`<p>${untrustedName}</p>`;
const avatar = avatarInitials('Иван Петров', 'compact'); // ИВ
const clientAvatar = avatarInitials('Иван Петров', 'words'); // ИП
```

`html` escapes interpolated text and quoted attributes, flattens arrays, and omits null, undefined and false. `esc` performs the same escaping directly. `Html` / `raw` explicitly trust application-owned markup: never wrap user input in them. These helpers do not sanitize URLs, scripts, styles, or HTML supplied by users.

`avatarInitials(name, strategy, fallback = '?')` preserves each product's selected presentation: `compact` takes the first two letters or digits after removing punctuation; `words` takes initials of the first two whitespace-separated words. `words-codepoints` preserves complete Unicode code points when taking word initials, as used by YourTask. Pass an empty fallback if the caller displays an icon for missing names.

YourSpace uses HTML templates and compact initials in its server-rendered pages; YourWiki uses word initials in its client account header. Consumers install the versioned vendor tarball, without sibling source aliases. Run `npm run build --prefix packages/core` and `node --test tests/core/*.test.mjs` from the SDK root.

`isRecord(value: unknown): value is Record<string, unknown>` checks for a non-null object excluding arrays. It deliberately accepts class instances, dates, maps, and objects with a null prototype, matching the existing product guards; it does not validate field names, prototypes, or application schemas. Wiki's office frame protocol and Dash's analytics/activity payload parsers use this guard before their own schema checks.

The shared paths now cover all four products: Space SSR templates, Wiki/Task account initials, and Dash SSR escaping plus browser payload guards. Dash wraps `esc` with `String(value ?? '')` to preserve its text-only coercion instead of accepting trusted `Html` or flattening arrays.

The export map includes `import` and `default` entries to the same ESM file. Node runtimes supporting `require(ESM)` can consume it through tools such as `tsx`, which may transform a product's TypeScript import to `require()`. No second runtime build or browser shim is needed. Tests cover both import and require resolution.
