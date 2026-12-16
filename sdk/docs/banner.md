# Banner · UI 1.2.0

`Banner` is an inline notice for errors, warnings, tips, information and successful operations. It uses the existing 1.0.0 tokens and supports both themes, including nested `data-yws-theme="dark"` containers.

```tsx
import { Banner, Button } from "@yourworkspace/ui";
import "@yourworkspace/tokens/styles.css";
import "@yourworkspace/ui/styles.css";

<Banner
  tone="error"
  title="Could not save changes"
  description="Check your connection and try again."
  actions={<Button onClick={retry}>Retry</Button>}
/>
```

Props extend native div attributes, except `title`. `title` is required rich content; `description`, `children` and `actions` accept React content. `tone` is `info` (default), `neutral`, `success`, `warning`, `error` or `tip`. Compose buttons or links in `actions`.

Use `color="#8655DD"` to tint the surface, border, icon, text, links, SDK action buttons and dismiss button together. The palette follows the enclosing light or dark theme. Supported values are opaque `#RGB` and `#RRGGBB`; incomplete or invalid input uses the tone palette. Tone still selects the symbol and announcement behavior. Paste a value into the color field in the **Custom Color** story to preview both themes.

Errors default to `role="alert"`; other tones use `role="status"`. The title and description are associated through generated unique IDs. Pass `role="region"` for persistent guidance that should not announce updates; use `aria-label` or `aria-labelledby` to override the accessible name. The decorative symbol is hidden from assistive technology. The title is styled text, so consumers can supply a heading with an appropriate level if necessary.

`onDismiss` displays an accessible close button. Pass a localized `dismissLabel` (default `Dismiss notification`) and remove the notice in that callback. The consumer controls visibility and focus after removal. Banner forwards a div ref. It never dismisses itself or introduces timers.

## Independent UI release

Build with `npm run build --prefix packages/ui`; package with `npm run pack:ui`. Packaging refuses to replace an existing UI archive. It does not alter historical suite releases. UI 1.2.0 requires tokens 1.0.0; no token upgrade is needed.

For an existing consumer with tokens 1.0.0 installed:

```sh
npm install --save-exact ./vendor/sdk/yourworkspace-ui-1.2.0.tgz
```

For a new consumer, pass both local archives in the same install:

```sh
npm install --save-exact ./vendor/sdk/yourworkspace-tokens-1.0.0.tgz ./vendor/sdk/yourworkspace-ui-1.2.0.tgz
```

Use the existing token archive from `dist/releases/v1.0.0/`. Keep `ui-v1.2.0` and the historical full suite in separate directories. The independent UI release does not change the root suite version or storage packages. For a new mixed-version full suite use `node scripts/pack.mjs dist/releases/banner-suite`; manifests record each package version. `pack:release` refuses to overwrite an existing archive directory. Use `pack:ui` for this UI-only release. Verify via `npm run test:ui`, `npm run storybook:build` and `npm run test:browser`.
