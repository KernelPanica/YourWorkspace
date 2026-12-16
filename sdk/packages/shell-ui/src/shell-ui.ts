import { avatarInitials, esc } from '@yourworkspace/core';

type Translation = {ru: string; en: string};
type Icon = 'profile' | 'settings' | 'logout' | 'chevron' | 'check';
const paths: Record<Icon,string> = {
  profile: 'M20 21a8 8 0 0 0-16 0M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
  settings: 'M3 6h7m4 0h7M3 12h12m4 0h2M3 18h3m4 0h11M10 3v6m5 0v6m-9 0v6',
  logout: 'M10 4H4v16h6m-1-8h12m-5-5 5 5-5 5',
  chevron: 'm6 9 6 6 6-6',
  check: 'm5 12 5 5 9-10'
};
export function renderShellIcon(icon: Icon, className = '') {
  return `<svg class="i ${esc(className)}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="${paths[icon]}"/></svg>`;
}
function url(value?: string) {
  if (!value) return '';
  try {
    const parsed = new URL(value, 'https://shell.invalid/');
    if (['https:', 'http:'].includes(parsed.protocol)) return esc(value);
  } catch { /* Missing or unusable configured destination. */ }
  return '';
}
function translated(copy?: Translation) {
  return copy ? ` data-ru="${esc(copy.ru)}" data-en="${esc(copy.en)}"` : '';
}
function avatarImage(src: string, size: number, fallback?: string) {
  const alt = url(fallback);
  return `<img class="appswitch-logo" alt="" width="${size}" height="${size}" src="${url(src)}"${alt ? ` data-fallback="${alt}"` : ''}>`;
}
export interface ShellProduct {
  id: string; name: string; href: string; description?: string; logo?: string;
  fallbackLogo?: string; descriptionTranslations?: Translation;
  /** Trusted application-owned SVG only. */ markHtml?: string;
}
export interface ProductSwitcherOptions {
  products: readonly ShellProduct[]; currentId: string; label: string; openLabel: string; currentLabel: string;
  id?: string; triggerMarkHtml?: string;
  translations?: Partial<Record<'openLabel'|'currentLabel'|'label',Translation>>;
}
export function renderProductSwitcher(options: ProductSwitcherOptions) {
  const {products, translations} = options;
  const here = products.find(p => p.id === options.currentId) ?? products[0];
  if (!here) return '';
  const mark = (p: ShellProduct, size: number) => p.markHtml ?? (url(p.logo) ? avatarImage(p.logo!,size,p.fallbackLogo) : renderAvatar({name:p.name}));
  const rows = products.map(p => {
    const current = p.id === here.id;
    const link = url(p.href);
    const currentMark = current ? renderShellIcon('check','appswitch-check') + `<span class="vh"${translated(translations?.currentLabel)}>${esc(options.currentLabel)}</span>` : '';
    return `<li><a class="appswitch-item"${link ? ` href="${link}"` : ' aria-disabled="true"'}${current ? ' aria-current="true"' : ''}>${mark(p,32)}<span class="appswitch-text"><span class="appswitch-name">${esc(p.name)}</span><span class="appswitch-desc"${translated(p.descriptionTranslations)}>${esc(p.description)}</span></span>${currentMark}</a></li>`;
  }).join('');
  return `<details class="appswitch"${options.id ? ` id="${esc(options.id)}"` : ''}><summary class="appswitch-trigger">${options.triggerMarkHtml ?? mark(here,28)}<span class="appswitch-current">${esc(here.name)}</span><span class="vh"${translated(translations?.openLabel)}>${esc(options.openLabel)}</span>${renderShellIcon('chevron','appswitch-chevron')}</summary><div class="appswitch-menu"><p class="appswitch-title" aria-hidden="true"${translated(translations?.label)}>${esc(options.label)}</p><ul>${rows}</ul></div></details>`;
}

/** Composes markup returned by the switcher/profile renderers or trusted application controls. */
export function renderTopBar({label,switcherHtml,endHtml=''}: {label:string; switcherHtml:string; endHtml?:string}) {
  return `<nav class="appbar" aria-label="${esc(label)}">${switcherHtml}<div class="appbar-end" data-slot="appbar-end">${endHtml}</div></nav>`;
}

interface AvatarOptions { name: string; initials?: string; src?: string; className?: string }
export function renderAvatar({name, initials, src, className=''}: AvatarOptions) {
  const source = /^data:image\/(?:png|jpeg|webp);base64,[a-z0-9+/=]+$/i.test(src ?? '') ? esc(src) : url(src);
  const letters = esc(initials ?? avatarInitials(name,'words-codepoints'));
  return `<span class="shell-avatar ${esc(className)}" aria-hidden="true">${source ? `<img src="${source}" alt="">` : letters}</span>`;
}
interface ShellAction {
  label: string; action?: string; method?: 'post'; fields?: Record<string,string>; className?: string; icon?: Icon;
}
function actionButton(item: ShellAction) {
  const post = item.method === 'post';
  const action = url(item.action);
  const fields = Object.entries(item.fields ?? {}).map(([key,value]) => `<input type="hidden" name="${esc(key)}" value="${esc(value)}">`).join('');
  const button = `<button class="${esc(item.className ?? 'shell-profile-item')}" type="${post ? 'submit' : 'button'}"${post ? (action ? '' : ' disabled') : ` data-shell-action="${esc(item.action)}"`}>${item.icon ? renderShellIcon(item.icon) : ''}${esc(item.label)}</button>`;
  return post ? `<form method="post" action="${action}">${fields}${button}</form>` : button;
}
export function renderLogout(item: ShellAction) {
  return actionButton({...item, icon:'logout', action:item.action ?? 'logout'});
}
export interface ProfileMenuOptions {
  label: string; menuLabel?: string; name?: string; subtitle?: string; avatarHtml?: string; id?: string;
  items: readonly (ShellAction & {href?: string})[];
  /** Trusted application-owned controls only. */ extraHtml?: string;
}
export function renderProfileMenu(options: ProfileMenuOptions) {
  const rows = options.items.map(item => item.href === undefined ? actionButton(item) :
    `<a class="shell-profile-item" href="${url(item.href) || '#'}">${item.icon ? renderShellIcon(item.icon) : ''}${esc(item.label)}</a>`).join('');
  return `<details class="shell-profile"${options.id ? ` id="${esc(options.id)}"` : ''}><summary class="shell-profile-trigger" role="button" aria-label="${esc(options.label)}">${options.avatarHtml ?? renderAvatar({name:options.name ?? ''})}</summary><div class="shell-profile-panel" role="group" aria-label="${esc(options.menuLabel ?? options.label)}">${options.name ? `<strong class="shell-profile-name">${esc(options.name)}</strong>` : ''}${options.subtitle ? `<small class="shell-profile-subtitle">${esc(options.subtitle)}</small>` : ''}${rows}${options.extraHtml ?? ''}</div></details>`;
}

interface MenuOptions {hover?: boolean; itemSelector?: string; onOpen?: () => void}
function bind(trigger: HTMLElement, panel: HTMLElement, details: HTMLDetailsElement | undefined, options: MenuOptions) {
  const doc = trigger.ownerDocument;
  const controller = new AbortController();
  const events = {signal:controller.signal};
  let timer: ReturnType<typeof setTimeout>;
  let transient = false;
  const open = () => details ? details.open : !panel.hidden;
  const contains = (n: Node | null) => !!n && (trigger.contains(n) || panel.contains(n));
  const sync = () => {
    trigger.setAttribute('aria-expanded',String(open()));
    if(details?.classList.contains('shell-profile')) panel.hidden = !details.open;
  };
  const setOpen = (value: boolean) => {
    const changed = value !== open();
    if (details) details.open = value;
    else { panel.hidden = !value; panel.classList.toggle('open',value); }
    sync();
    if (value && changed) options.onOpen?.();
    if (!value) transient = false;
  };
  sync();
  details?.addEventListener('toggle',sync,events);
  trigger.addEventListener('click',event => {
    clearTimeout(timer);
    // Hover previews the menu. Clicking the avatar pins it until the next dismissal.
    if (transient) { event.preventDefault(); transient = false; return; }
    if (!details) setOpen(!open());
  },events);
  const outside = (e: Event) => {if (!contains(e.target as Node)) setOpen(false);};
  doc.addEventListener('click',outside,events);
  doc.addEventListener('focusin',outside,events);
  const keydown = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && open()) { e.preventDefault(); e.stopPropagation(); setOpen(false); trigger.focus(); return; }
    if (!['ArrowDown','ArrowUp','Home','End'].includes(e.key)) return;
    if ((e.target as Element).closest('input,textarea,select,[contenteditable=true]')) return;
    setOpen(true);
    const items = Array.from(panel.querySelectorAll<HTMLElement>(options.itemSelector ?? 'a[href],button:not(:disabled)')).filter(el => !el.closest('[hidden], [inert]') && el.getAttribute('aria-disabled') !== 'true' && doc.defaultView?.getComputedStyle(el).display !== 'none');
    if (!items.length) return;
    e.preventDefault();
    const at = items.indexOf(doc.activeElement as HTMLElement);
    let next = (at + 1) % items.length;
    if (e.key === 'ArrowUp') next = at <= 0 ? items.length-1 : at-1;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = items.length-1;
    items[next].focus();
  };
  doc.addEventListener('keydown',e => {
    if(e.key==='Escape' && transient && !contains(e.target as Node)) keydown(e);
  },events);
  for (const element of [trigger,panel]) {
    element.addEventListener('keydown',keydown,events);
    if (!options.hover) continue;
    element.addEventListener('pointerenter',e => {
      if(e.pointerType !== 'mouse') return;
      clearTimeout(timer);
      if(!open()) {transient = true; setOpen(true);}
    },events);
    element.addEventListener('pointerleave',e => {
      if(!transient || contains(e.relatedTarget as Node | null)) return;
      timer = setTimeout(()=>{if(!contains(doc.activeElement)) setOpen(false);},160);
    },events);
  }
  return () => {clearTimeout(timer); controller.abort(); if(details) panel.hidden = false;};
}
export function bindShellMenu(details: HTMLDetailsElement, options: MenuOptions = {}) {
  const trigger = details.querySelector<HTMLElement>(':scope > summary');
  const panel = trigger?.nextElementSibling as HTMLElement | null;
  if (!trigger || !panel) return () => {};
  return bind(trigger,panel,details,options);
}
export function bindPopupMenu(trigger: HTMLElement,panel: HTMLElement,options: MenuOptions = {}) {
  return bind(trigger,panel,undefined,options);
}
