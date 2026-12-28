# Product bar and account menu

Import the renderers from `@yourworkspace/shell-ui` and the base stylesheet from `@yourworkspace/shell-ui/styles.css`. Render the product switcher into the start of the bar and put the profile menu or application controls in its end slot. Pass only sites enabled for this installation, in the desired order. The caller supplies localized labels, destinations and the current product. Existing local SVG brand artwork can be supplied as trusted markup.

Bind each rendered disclosure after mounting. Use `bindShellMenu(details, {hover:true})` for the profile menu. A mouse can preview it, while click/touch and keyboard also work. Escape returns focus to the trigger. Store and invoke the returned cleanup before replacing or unmounting a menu. For an existing paired button and panel, use `bindPopupMenu` with an initially hidden panel.

Profile items accept a link, a delegated action button, or an explicit POST form. Supply the actual product logout route and its CSRF field for forms. Handle callback buttons using their `data-shell-action` attribute in the product. The package does not fetch the directory or start/end sessions on its own.

Use plain text for account names, link descriptions and labels. Fields ending in `Html` are trusted slots for application-owned markup; do not put account data, externally supplied SVG or unescaped text in them. Avatars accept ordinary image URLs and base64 PNG, JPEG or WebP images. See the runnable account bar in Storybook and `examples/top-bar.ts`.

After changing the package version, build and verify an SDK release. Run `node scripts/product-packages.mjs --install <release>` from the SDK checkout to update the four standalone pin sets. Use `--check` to inspect installed pins without changes.

The four standard service IDs use local inline SVG marks so the current service logo follows `--yws-brand-tile` and `--yws-brand-foreground`, including personal accent changes and reset. Trusted `markHtml` still overrides the standard artwork; other services retain their configured image/avatar. Non-current services have isolated colors and use their own stored preference on the same origin.

Call setAccentAccount(productId, directorySubject) from @yourworkspace/tokens/accent when the authenticated account is known. Pass null on logout and prefix unrelated local IDs with local: to disable cross-service sharing. The previous browser-wide accent is claimed once by the first signed-in account on that service. Preferences stay in this browser profile. A switch of account clears the previous scope before loading the new one. The local default applies until the user picks a color.

Palette sharing is enabled for the explicit HTTPS installation mapping `yourspace → space.ageofsilence.net`, `yourwiki → wiki.ageofsilence.net`, `yourtask → task.ageofsilence.net`, `yourdash → dash.ageofsilence.net`. The four services share one browser cookie per account, `yws.accents.<scope>`, scoped to `ageofsilence.net`, with `Secure`, `SameSite=Lax`, path `/` and one-year expiry. The scope is a pseudonymous SHA-256 prefix derived from the signed-in directory subject. All subdomains of the configured parent domain receive this cookie. Do not configure it on a domain containing untrusted tenants. The cookie contains no raw subject, login or session token. The destination must match its configured service origin. Values use an allowlisted format such as `yourspace:orange|yourtask:green|yourwiki:default.olive`. Each product merges its entry on binding and accent/reset changes. Other services reread on menu open, window focus and supported Cookie Store events. Older per-service cookies are imported before removal. Clearing site data removes these preferences. They do not travel across devices. A service must have been visited with this version to publish its preference; until then its mark uses the neutral fallback. Cookies must be available in the browser. Shared-domain cookies are cosmetic preferences, not trusted authorization data.

Other deployments are disabled by default. Opt in using installation-owned configuration passed to every `bindShellMenu(details, {accentSharing: {domain: 'workspace.example.test', origins: {yourspace: 'https://accounts.workspace.example.test', yourtask: 'https://tasks.workspace.example.test'}}})` call. Domains are never inferred from links or the current hostname; configure exact HTTPS origins under the explicit parent domain. Pass `{accentSharing: false}` to disable sharing. Invalid cookie values are ignored; default/reset publishes the installation palette. Browsers without cookies retain same-origin preferences and current-service CSS colors.

After building, run `node tests/shell-ui/product-accents.browser.mjs` and `node tests/shell-ui/sibling-accents.browser.mjs` for isolated Chromium regressions (set `CHROMIUM_PATH` if needed). The sibling test intercepts every URL locally and makes no requests to deployed services.

The active product also gets an SVG tab icon made from SDK-owned artwork. The tab icon reacts to accent, account and installation palette changes without remote image requests. Keep `data:` allowed for SVG images. Browser bookmarks, touch icons and installed app assets are unchanged.

## Guided product tours

Load the shell stylesheet and start the tour after the authenticated workspace is ready. The host claims the first visit atomically by account. A replay button starts the same tour without another claim.

```ts
import { hasPendingTour, showProductTour } from '@yourworkspace/shell-ui';

const resumeKey = 'people-tour:' + account.id;
if (hasPendingTour(resumeKey) || (await claimFirstVisit()).show) {
  const dispose = showProductTour({
    language: 'en',
    resumeKey,
    steps: [
      { path: '/people', target: '[data-people-search]', title: 'Find a colleague',
        text: 'Search by name, nickname or login.' },
      { path: '/account', target: '[data-product-tour-replay]', title: 'Replay the tour',
        text: 'Start again here whenever you need a refresher.' }
    ],
    onFinish: outcome => saveOutcome(outcome)
  });
  window.addEventListener('pagehide', dispose, { once: true });
}
```

Use a same-site path for full page transitions. The next page resumes the step from session storage for up to a minute. For client-side routes, use a step’s prepare callback instead. It may open a menu or an empty form. Pair this with cleanup to close only UI opened by the tour. Never submit the form or change persisted settings. The target accepts a selector or a function returning an element. Absent controls are skipped after two seconds. The modal blocks clicks on the page, supports arrow keys and Escape, and returns a disposer for unmounts.


## Shared application styling

Import `@yourworkspace/shell-ui/styles.css` once at the application root. The header, sidebar, content and raised surfaces use `--yw-bar`, `--yw-nav`, `--yw-bg` and `--yw-face`. Use `--yw-tint` for foreground accents, and pair `--yw-brand` with `--yw-on` on primary buttons. The installation and the current user's per-service preferences continue to determine theme and accent. Preserve the existing product switcher and favicon artwork.

For an icon-only action, provide its accessible name on the button. Frameworks can put the path returned by `studioIconPath("Link")` into their own decorative 20 × 20 SVG.

```ts
import { renderStudioIcon } from '@yourworkspace/shell-ui';

const openLinks = '<button type="button" aria-label="Show linked tickets">' +
  renderStudioIcon('Link', 16) + '</button>';
```

The icon catalog lives in `icon-map.json`. Unknown names return an empty string. Use `node import-fluent.mjs /path/to/@iconify-json/fluent/icons.json` from this package to refresh the checked-in Microsoft Fluent subset. Regular builds need no font service or icon registry. Keep both WOFF2 subsets beside the stylesheet in `fonts/`, along with the Golos Text OFL and Microsoft Fluent MIT notices. Run `npm run test:shell-ui` from the SDK root to check the package.

### Adaptive color mode

Use `appearanceChoices` from `@yourworkspace/shell-ui` in the account settings of an adaptive installation. Render a fieldset with a visible legend, then a group of labelled radio buttons. The label wraps the radio, decorative icon and localised name. For fixed installations, omit this control.

```tsx
<fieldset className="yws-theme-choices">
  <legend>{locale === 'ru' ? 'Тема' : 'Theme'}</legend>
  <div className="yws-theme-options">
    {appearanceChoices.map(choice => (
      <label key={choice.value}>
        <input type="radio" name="theme" value={choice.value}
          checked={choice.value === preference}
          onChange={() => savePreference(choice.value)} />
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 20 20" fill="currentColor">
          <path d={studioIconPath(choice.icon)} />
        </svg>
        {choice[locale]}
      </label>
    ))}
  </div>
</fieldset>
```

Read the saved preference once on mount. Keep `system` selected when the OS changes. Save only explicit choices. For server-rendered settings initialise each radio through its `checked` property, preserving the original values and the user's independent accent preference.
