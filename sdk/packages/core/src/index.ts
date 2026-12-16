/** Explicitly trusted HTML. Construct only from application-owned markup, never user input. */
export class Html {
  readonly value: string;
  constructor(value: string) { this.value = value; }
  toString(): string { return this.value; }
}

/** Escape hatch for trusted application markup; this does not sanitize HTML. */
export const raw = (value: string): Html => new Html(value);

/** Escape text or quoted HTML attributes; not a URL, script, style, or HTML sanitizer. */
export function esc(value: unknown): string {
  if (value instanceof Html) return value.value;
  if (value === null || value === undefined || value === false) return '';
  if (Array.isArray(value)) return value.map(esc).join('');
  const entities: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(value).replace(/[&<>"']/g, character => entities[character]!);
}

/** Template for HTML text and quoted attributes, escaping all values except Html. */
export function html(strings: TemplateStringsArray, ...values: unknown[]): Html {
  let out = '';
  strings.forEach((value, index) => {
    out += value;
    if (index < values.length) out += esc(values[index]);
  });
  return new Html(out);
}

export type InitialsStrategy = 'compact' | 'words' | 'words-codepoints';
/** Product-selected avatar fallback: first two letters/numbers, or first two word initials. */
export function avatarInitials(name: string, strategy: InitialsStrategy, fallback = '?'): string {
  const initials = strategy === 'compact'
    ? name.replace(/[^\p{L}\p{N}]/gu, '').slice(0, 2)
    : name.trim().split(/\s+/).slice(0, 2).map(word => strategy === 'words-codepoints' ? Array.from(word)[0] : word[0]).join('');
  return initials.toUpperCase() || fallback;
}

/** A structural object guard, not a plain-object or schema validator. */
export function isRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === 'object' && !Array.isArray(value);
}
