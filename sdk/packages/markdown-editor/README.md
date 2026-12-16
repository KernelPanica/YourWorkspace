# Markdown editor

MIT-licensed shared React editor built on CodeMirror 6. The same component is used by YourWiki and YourTask.

```tsx
import {MarkdownEditor} from '@yourworkspace/markdown-editor';
import '@yourworkspace/markdown-editor/styles.css';

<MarkdownEditor
  source={source}
  baseline={savedSource}
  onChange={setSource}
  onSave={save}
  language="ru"
  ariaLabel="Описание задачи"
  initialTab="split"
  renderPreview={text => <MarkdownPreview source={text}/>}
/>
```

The host owns storage, permissions, autosave, conflict handling and Markdown rendering. `onChange` receives every local source change, including formatting, paste and upload insertion. Updates to `source` from the host update the editor without triggering `onChange` again. `readOnly` disables all editing operations. `onSave` is called by Ctrl/Cmd+S and Ctrl/Cmd+Enter. Changing `scopeKey` rebuilds the CodeMirror session, so use a stable document/task identity and mount with a React key when switching documents.

`initialTab` is `split` by default, with source and live preview visible together. It can be `write` for compact comment forms. Small screens stack the two bounded scrolling panes. `ariaLabel` labels the multiline textbox. `styleNonce` supplies the host Content Security Policy nonce for CodeMirror styles.

Formatting supports bold, italic, strikethrough, underline (`<u>`), inline code, fenced code, links (`[text](https://example.com)`), image URLs, lists, tables and spoilers (`<details><summary>Spoiler</summary>…</details>`). The host renderer must support the requested Markdown/HTML syntax. Advanced source remains source, preserving round trips.

Optional `adapters` integrate product APIs without coupling the editor to a product.

- `uploadFiles(files, options)` returns the Markdown to insert for uploaded images/files. Paste, drag-and-drop, the image picker and file attachment picker use this adapter. The host validates files and authorizes uploads. When `options?.imageOnly` is true the host should reject non-image content even if the filename suggests an image.
- `suggest(kind,query)` returns `{label,detail,insert}[]` for `@` users and `#` documents. `insert` replaces the complete prefix including `@`/`#`.
- `savedReplies.list/create/remove` enable personal saved templates. Omit this adapter to hide the template UI.

`markdownAction`, `markdownTableFromTSV` and their types are also exported for source transformations and tests.

## Compact editing

Pass `compact` and `initialTab="write"` to show the bottom insert, formatting, link and view controls. Provide `adapters.suggest` for the @ button. Selecting text opens the contextual toolbar. Its foreground and background follow `--color-on-primary` and `--color-primary` (or the SDK's `--yws-color-*` tokens). The eye button switches between writing, preview, split and changes. Use `baseline=""` for new drafts.

```tsx
<MarkdownEditor compact initialTab="write" source={draft} baseline=""
  language="ru" ariaLabel="Описание" onChange={setDraft}
  renderPreview={renderPreview} />
```

In compact mode the Insert menu includes image and file pickers when `adapters.uploadFiles` is set and saved replies when `adapters.savedReplies` is set. Omit `compact` to use the full toolbar.
