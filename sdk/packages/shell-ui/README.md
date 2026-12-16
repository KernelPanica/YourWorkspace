# Product bar and account menu

Import the renderers from `@yourworkspace/shell-ui` and the base stylesheet from `@yourworkspace/shell-ui/styles.css`. Render the product switcher into the start of the bar and put the profile menu or application controls in its end slot. Pass only sites enabled for this installation, in the desired order. The caller supplies localized labels, destinations and the current product. Existing local SVG brand artwork can be supplied as trusted markup.

Bind each rendered disclosure after mounting. Use `bindShellMenu(details, {hover:true})` for the profile menu. A mouse can preview it, while click/touch and keyboard also work. Escape returns focus to the trigger. Store and invoke the returned cleanup before replacing or unmounting a menu. For an existing paired button and panel, use `bindPopupMenu` with an initially hidden panel.

Profile items accept a link, a delegated action button, or an explicit POST form. Supply the actual product logout route and its CSRF field for forms. Handle callback buttons using their `data-shell-action` attribute in the product. The package does not fetch the directory, inspect cookies, or start/end sessions on its own.

Use plain text for account names, link descriptions and labels. Fields ending in `Html` are trusted slots for application-owned markup; do not put account data, externally supplied SVG or unescaped text in them. Avatars accept ordinary image URLs and base64 PNG, JPEG or WebP images. See the runnable account bar in Storybook and `examples/top-bar.ts`.

Build the package, then run `node scripts/sync-shell-ui.mjs` from the SDK checkout to refresh the portable files in the four product repositories. Pass `--check` to compare them without writing.
