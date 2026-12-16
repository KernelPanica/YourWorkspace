# @yourworkspace/tokens

Developer distribution for build-selected installation profiles. Run `node node_modules/@yourworkspace/tokens/dist/materialize.mjs --palette olive --color-mode adaptive` before building a runtime image. Unknown nonempty values fail. Use pristine input for each target; `--output` supports independent empty output directories.

The materializer removes its own code and developer profile registry. The selected runtime package contains five personal accents with one installation default, singleton `@yourworkspace/tokens/palettes` metadata and unchanged Raleway font assets/notices. Read `installationProfile`, `brandPalette`, `selectedPalette` and `selectedColorMode`; use `--yws-brand-tile`/`--yws-brand-foreground` for existing filled logos.

Raleway remains local and restricted to Cyrillic U+0400–052F. Preserve IBM Latin/mono imports and `dist/fonts/raleway-OFL.txt`. No icon geometry or animation changes are made.
