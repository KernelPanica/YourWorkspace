import { avatarInitials, esc } from '@yourworkspace/core';
import { glyphs, paths } from './fluent.js';

type Translation = {ru: string; en: string};
type Icon = 'profile' | 'settings' | 'logout' | 'chevron' | 'check';
const shellGlyphs: Record<Icon, string> = {
  profile: 'User', settings: 'GearSix', logout: 'SignOut', chevron: 'CaretDown', check: 'Check'
};

/** A trusted 20×20 single-path glyph. Use this in a framework's own SVG node. */
export function studioIconPath(name: string, filled = false): string {
  if (!Object.hasOwn(glyphs, name)) return '';
  return paths[glyphs[name][filled ? 1 : 0]];
}

/** Decorative SVG. The caller supplies the visible text or accessible control label. */
export function renderStudioIcon(name: string, size = 20, filled = false, className = ''): string {
  const d = studioIconPath(name, filled);
  if (!d) return '';
  const px = Number.isFinite(size) ? Math.min(256, Math.max(1, Math.round(size))) : 20;
  return '<svg class="' + esc(('yw-icon ' + className).trim()) + '" width="' + px + '" height="' + px +
    '" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" focusable="false"><path d="' + d + '"/></svg>';
}

/** Visual choices for adaptive installations. Each product owns persistence and the fixed-mode guard. */
export const appearanceChoices = [
  {value:'system', icon:'Desktop', ru:'Системная', en:'System'},
  {value:'light', icon:'Sun', ru:'Светлая', en:'Light'},
  {value:'dark', icon:'Moon', ru:'Тёмная', en:'Dark'},
] as const;

export function renderShellIcon(icon: Icon, className = '') {
  return renderStudioIcon(shellGlyphs[icon], 18, false, 'i ' + className);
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
// Local artwork keeps brand colors in the document's CSS cascade. External SVG
// images have their own document and cannot inherit personal accent variables.
const productArtwork: Record<string,string> = {
  yourspace: '<g transform="rotate(-35 16 16)" stroke-width="1.5"><ellipse cx="16" cy="16" rx="11" ry="5"/><circle cx="16" cy="16" r="6.25" fill="var(--yws-brand-tile,#565449)"/><path d="M27 16A11 5 0 0 1 5 16"/><circle cx="27" cy="16" r="2.4" fill="var(--yws-brand-tile,#565449)"/></g>',
  yourdash: '<path d="M9 23v-7M16 23V9M23 23v-4" stroke-width="2.5"/>',
  yourtask: '<path d="M23.5 17.75v2.75a4 4 0 0 1-4 4h-8a4 4 0 0 1-4-4v-9a4 4 0 0 1 4-4h8a4 4 0 0 1 3.35 1.81" stroke-width="1.8"/><path d="m11.5 15.75 3.5 3.5 10-10" stroke-width="2.25"/>',
  yourwiki: '<path d="M6 7h6a4 4 0 0 1 4 4v14a5 5 0 0 0-5-4H6z M26 7h-6a4 4 0 0 0-4 4v14a5 5 0 0 1 5-4h5z" stroke-width="2"/>',
};
function productMark(id: string, size: number) {
  const artwork = Object.hasOwn(productArtwork,id) ? productArtwork[id] : undefined;
  return artwork ? `<svg class="appswitch-logo" data-shell-product="${esc(id)}" width="${size}" height="${size}" viewBox="0 0 32 32" aria-hidden="true" focusable="false"><rect width="32" height="32" rx="7" fill="var(--yws-brand-tile,#565449)"/><g fill="none" stroke="var(--yws-brand-foreground,#FFFBF4)" stroke-linecap="round" stroke-linejoin="round">${artwork}</g></svg>` : undefined;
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
  const mark = (p: ShellProduct, size: number) => p.markHtml ?? productMark(p.id,size) ?? (url(p.logo) ? avatarImage(p.logo!,size,p.fallbackLogo) : renderAvatar({name:p.name}));
  const rows = products.map(p => {
    const current = p.id === here.id;
    const link = url(p.href);
    const currentMark = current ? renderShellIcon('check','appswitch-check') + `<span class="vh"${translated(translations?.currentLabel)}>${esc(options.currentLabel)}</span>` : '';
    return `<li><a class="appswitch-item" data-shell-product-id="${esc(p.id)}"${current ? ' data-shell-current="true"' : ' style="--yws-brand-tile:#565449;--yws-brand-foreground:#FFFBF4"'}${link ? ` href="${link}"` : ' aria-disabled="true"'}${current ? ' aria-current="true"' : ''}>${mark(p,32)}<span class="appswitch-text"><span class="appswitch-name">${esc(p.name)}</span><span class="appswitch-desc"${translated(p.descriptionTranslations)}>${esc(p.description)}</span></span>${currentMark}</a></li>`;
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

export interface ProductAccentSharing {
  /** Explicit installation-owned parent domain; never inferred from the current host. */
  domain: string;
  origins: Partial<Record<'yourspace'|'yourwiki'|'yourtask'|'yourdash',string>>;
}
interface MenuOptions {hover?: boolean; itemSelector?: string; onOpen?: () => void; accentSharing?: ProductAccentSharing | false}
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
    // Removing a dialog can uncover the avatar under a stationary cursor.
    // Preview only on actual movement, and only once during this hover.
    let previewOnMove = false;
    element.addEventListener('pointerenter',e => {
      if(e.pointerType !== 'mouse') return;
      clearTimeout(timer);
      previewOnMove = !open();
    },events);
    element.addEventListener('pointermove',e => {
      if (!previewOnMove || e.pointerType !== 'mouse' || e.buttons) return;
      previewOnMove = false;
      if (!open()) { transient = true; setOpen(true); }
    },events);
    element.addEventListener('pointerleave',e => {
      if(!transient || contains(e.relatedTarget as Node | null)) return;
      timer = setTimeout(()=>{if(!contains(doc.activeElement)) setOpen(false);},160);
    },events);
  }
  return () => {clearTimeout(timer); controller.abort(); if(details) panel.hidden = false;};
}
const accentTiles: Record<string,string> = {blue:'#0C5CAB',olive:'#565449',orange:'#9A4627',purple:'#7147A4',green:'#477B19'};
const siblingAccentSharing: ProductAccentSharing = {
  domain:'ageofsilence.net',
  origins:{yourspace:'https://space.ageofsilence.net',yourwiki:'https://wiki.ageofsilence.net',yourtask:'https://task.ageofsilence.net',yourdash:'https://dash.ageofsilence.net'},
};
function sharingFor(win: Window, configured?: ProductAccentSharing | false) {
  if (configured === false) return;
  const config = configured ?? siblingAccentSharing;
  // Only an explicit installation mapping can enable sharing. Do not derive a
  // parent domain from location, a link, or remote product metadata.
  if (!/^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/.test(config.domain)) return;
  const origins = new Map<string,string>();
  try {
    for (const [id,value] of Object.entries(config.origins)) {
      if (!Object.hasOwn(productArtwork,id)) return;
      const origin = new URL(value);
      if (origin.protocol !== 'https:' || origin.port || origin.username || origin.password || origin.origin !== value || !origin.hostname.endsWith('.'+config.domain)) return;
      origins.set(id,origin.origin);
    }
  } catch { return; }
  if (![...origins.values()].includes(win.location.origin)) return;
  return {domain:config.domain,origins};
}
// Only static SDK artwork and allowlisted colors enter the generated SVG.
function syncFavicon(doc: Document, id: string, color: string) {
  const mark = productMark(id,32);
  if (!mark) return;
  const svg = mark.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ')
    .replaceAll('var(--yws-brand-tile,#565449)',color)
    .replaceAll('var(--yws-brand-foreground,#FFFBF4)','#FFFBF4');
  const href = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  const icon = doc.head.querySelector<HTMLLinkElement>('link[data-yws-favicon],link[rel="icon"][type="image/svg+xml"]') ?? doc.createElement('link');
  if (icon.getAttribute('href') === href) return;
  icon.rel = 'icon';
  icon.type = 'image/svg+xml';
  icon.setAttribute('sizes','any');
  icon.dataset.ywsFavicon = id;
  icon.href = href;
  // Keep touch icons and installed-app assets intact.
  if (!icon.isConnected) doc.head.append(icon);
}

function decodeChoices(raw: string) {
  const choices = new Map<string,string>();
  for (const field of raw.split('|')) {
    const [id,value,...rest] = field.split(':');
    if (!id || !value || rest.length || !Object.hasOwn(productArtwork,id)) continue;
    if (Object.hasOwn(accentTiles,value.replace(/^default\./,''))) choices.set(id,value);
  }
  return choices;
}

/** Use on pages without a service menu. No cookie access is needed. */
export function bindProductFavicon(doc: Document, id: string) {
  const win = doc.defaultView;
  if (!win || !Object.hasOwn(productArtwork,id)) return () => {};
  const update = () => {
    const {ywsAccent, ywsPalette} = doc.documentElement.dataset;
    const palette = [ywsAccent,ywsPalette].find(value=>value && Object.hasOwn(accentTiles,value)) ?? 'olive';
    syncFavicon(doc,id,accentTiles[palette]!);
  };
  update();
  const observer = new win.MutationObserver(update);
  observer.observe(doc.documentElement,{attributes:true,attributeFilter:['data-yws-accent','data-yws-palette']});
  return () => observer.disconnect();
}

function bindProductAccents(details: HTMLDetailsElement, configured?: ProductAccentSharing | false) {
  const doc = details.ownerDocument;
  const win = doc.defaultView;
  if (!win || !details.classList.contains('appswitch')) return () => {};
  const sharing = sharingFor(win,configured);
  const currentId = details.querySelector<HTMLElement>('[data-shell-current]')?.dataset.shellProductId;
  if (!currentId || !Object.hasOwn(productArtwork,currentId)) return () => {};
  const validAccent = (value?: string) => value && Object.hasOwn(accentTiles,value) ? value : undefined;
  const root = doc.documentElement;
  const scope = () => root.dataset.ywsAccentScope ?? '';
  const scoped = () => /^[a-f0-9]{32}$/.test(scope());
  const localKey = (id: string) => 'yws.brand.'+id+'.'+scope();
  const cookieName = () => 'yws.accents.'+scope();
  const read = () => {
    if (!scoped() || !sharing || sharing.origins.get(currentId) !== win.location.origin) return;
    try {
      const cookies = new Map(doc.cookie.split(';').map(pair=>{
        const i = pair.indexOf('=');
        return [pair.slice(0,i).trim(),pair.slice(i+1)] as const;
      }));
      const value = cookies.get(cookieName());
      if (value !== undefined) return decodeChoices(value);
      // First visit after upgrading from the per-service cookie format.
      return decodeChoices([...sharing.origins.keys()].map(id=>id+':'+(cookies.get(localKey(id)) ?? '')).join('|'));
    } catch { return; }
  };
  const disposeIcon = bindProductFavicon(doc,currentId);
  let loadedScope = '';
  const publish = () => {
    const choices = read();
    // Restore once when identity becomes available. A subsequent reset must
    // replace the cookie, even though it also removes data-yws-accent.
    if (loadedScope !== scope()) {
      loadedScope = scope();
      const saved = validAccent(choices?.get(currentId));
      if (saved && !root.dataset.ywsAccent) {
        root.dataset.ywsAccent = saved;
        win.dispatchEvent(new win.Event('yws-accent-account'));
      }
    }
    const accent = validAccent(root.dataset.ywsAccent);
    const palette = validAccent(root.dataset.ywsPalette) ?? 'olive';
    if (!scoped()) return;
    try { win.localStorage.setItem(localKey(currentId),accent ?? palette); } catch { /* Optional. */ }
    if (!choices || !sharing) return;
    const value = accent ?? 'default.'+palette;
    choices.set(currentId,value);
    const encoded = Array.from(choices,([id,choice])=>id+':'+choice).join('|');
    const attrs = '; Domain='+sharing.domain+'; Path=/; Secure; SameSite=Lax';
    try {
      doc.cookie = cookieName()+'='+encoded+'; Max-Age=31536000'+attrs;
      if (doc.cookie.split(';').some(c=>c.trim()===cookieName()+'='+encoded)) {
        for (const id of sharing.origins.keys()) {
          if (doc.cookie.includes(localKey(id)+'=')) doc.cookie = localKey(id)+'=; Max-Age=0'+attrs;
        }
      }
    } catch { /* Third-party or blocked cookies leave local colors intact. */ }
  };
  const sync = () => {
    const choices = read();
    for (const row of details.querySelectorAll<HTMLAnchorElement>('[data-shell-product-id]:not([data-shell-current])')) {
      let accent: string | undefined;
      const id = row.dataset.shellProductId ?? '';
      try {
        if (row.hasAttribute('href')) {
          const origin = new URL(row.href).origin;
          if (sharing?.origins.get(id) === origin) accent = validAccent(choices?.get(id)?.replace(/^default\./,''));
          if (!accent && scoped() && origin === win.location.origin) accent = validAccent(win.localStorage.getItem(localKey(id)) ?? undefined);
        }
      } catch { /* Optional storage; keep the installation fallback. */ }
      row.style.setProperty('--yws-brand-tile',accentTiles[accent ?? 'olive']!);
      row.style.setProperty('--yws-brand-foreground','#FFFBF4');
    }
  };
  publish();
  sync();
  const observer = new win.MutationObserver(()=>{publish();sync();});
  observer.observe(root,{attributes:true,attributeFilter:['data-yws-accent','data-yws-palette','data-yws-accent-scope']});
  const controller = new win.AbortController();
  const events = {signal:controller.signal};
  win.addEventListener('storage',sync,events);
  win.addEventListener('focus',sync,events);
  details.addEventListener('toggle',sync,events);
  if ('cookieStore' in win) (win.cookieStore as EventTarget)?.addEventListener('change',sync,events);
  return () => {disposeIcon();observer.disconnect();controller.abort();};
}
export function bindShellMenu(details: HTMLDetailsElement, options: MenuOptions = {}) {
  const trigger = details.querySelector<HTMLElement>(':scope > summary');
  const panel = trigger?.nextElementSibling as HTMLElement | null;
  if (!trigger || !panel) return () => {};
  const disposeAccents = bindProductAccents(details,options.accentSharing);
  const dispose = bind(trigger,panel,details,options);
  return () => {dispose();disposeAccents();};
}
export function bindPopupMenu(trigger: HTMLElement,panel: HTMLElement,options: MenuOptions = {}) {
  return bind(trigger,panel,undefined,options);
}

export interface ProductTourStep {
  title:string;
  text:string;
  target:string|(()=>Element|null|undefined);
  path?:string;
  prepare?:()=>void|Promise<void>;
  cleanup?:()=>void;
  action?:string;
  onAction?:()=>void;
}
export interface ProductTourOptions {
  language:'ru'|'en';
  steps:ProductTourStep[];
  resumeKey?:string;
  onFinish?:(outcome:'completed'|'skipped')=>void;
}

const tourKey=(key:string)=>'yws.tour.'+key;
function pendingTour(key:string){
  try{
    const value=JSON.parse(sessionStorage.getItem(tourKey(key))||'null');
    if(value && value.path===location.pathname+location.search && Number.isSafeInteger(value.index)
      && value.until>Date.now())return value as {index:number;direction:number};
  }catch{ /* Storage may be disabled. */ }
}
export function hasPendingTour(key:string){return !!pendingTour(key)}
let closeActiveTour:(()=>void)|undefined;

/** The product owns account state and routing. A dialog keeps highlighted controls read-only. */
export function showProductTour({language,steps,resumeKey,onFinish}:ProductTourOptions):()=>void{
  closeActiveTour?.();
  const ru=language==='ru';
  const dialog=document.createElement('dialog');
  dialog.className='yws-tour first-visit-tour';
  dialog.lang=language;
  dialog.setAttribute('aria-labelledby','yws-tour-title');
  dialog.setAttribute('aria-describedby','yws-tour-copy');
  function make<K extends keyof HTMLElementTagNameMap>(tag:K,parent:HTMLElement,cls:string){
    const node=document.createElement(tag);node.className='yws-tour-'+cls;parent.append(node);return node;
  }
  const ring=make('div',dialog,'ring');
  ring.setAttribute('aria-hidden','true');
  const panel=make('div',dialog,'panel');
  const header=make('div',panel,'header');
  const count=make('span',header,'count');
  const progress=make('progress',header,'progress');
  progress.max=steps.length||1;
  progress.setAttribute('aria-hidden','true');
  const content=make('div',panel,'content');
  content.setAttribute('aria-live','polite');
  content.setAttribute('aria-atomic','true');
  const title=make('h2',content,'title'); title.id='yws-tour-title';
  const copy=make('p',content,'copy');copy.id='yws-tour-copy';
  const action=make('button',panel,'action');
  const footer=make('div',panel,'footer');
  const skip=make('button',footer,'skip'),back=make('button',footer,'back'),next=make('button',footer,'next');
  for(const button of [skip,back,next,action])button.type='button';
  skip.textContent=ru?'Пропустить тур':'Skip tour';
  back.textContent=ru?'Назад':'Back';
  const resume=resumeKey?pendingTour(resumeKey):undefined;
  let index=resume?.index??0,disposed=false,cleanup:(()=>void)|undefined,waiting=false;
  let frame=0,timer=0,target:Element|null=null;
  function reset(){
    clearTimeout(timer);cancelAnimationFrame(frame);
    target=null;
    const fn=cleanup;cleanup=undefined;fn?.();
  }
  function dispose(){
    if(disposed)return;
    disposed=true;reset();
    window.removeEventListener('resize',schedule);
    window.removeEventListener('scroll',schedule,true);
    if(dialog.open)dialog.close?.();
    dialog.remove();
    if(closeActiveTour===dispose)closeActiveTour=undefined;
  }
  function finish(outcome:'completed'|'skipped'){
    if(disposed)return;
    dispose();onFinish?.(outcome);
  }
  function schedule(){cancelAnimationFrame(frame);frame=requestAnimationFrame(position)}
  function position(){
    if(!target||disposed)return;
    const r=target.getBoundingClientRect(),w=innerWidth,h=innerHeight;
    const clamp=(n:number,min:number,max:number)=>Math.max(min,Math.min(n,max));
    const x=clamp(r.left-5,6,w-12),y=clamp(r.top-5,6,h-12);
    const right=clamp(r.right+5,x+6,w-6),bottom=clamp(r.bottom+5,y+6,h-6);
    Object.assign(ring.style,{left:x+'px',top:y+'px',width:right-x+'px',height:bottom-y+'px'});
    const pw=panel.offsetWidth,ph=panel.offsetHeight;
    let left=(x+right-pw)/2,top=bottom+16;
    if(top+ph>h-12){
      if(y>=ph+28)top=y-ph-16;
      else if(w-right>pw+28||x>pw+28){
        left=w-right>pw+28?right+16:x-pw-16;top=(y+bottom-ph)/2;
      }else if(y>h-bottom)top=12;
    }
    panel.style.left=clamp(left,12,w-pw-12)+'px';
    panel.style.top=clamp(top,12,h-ph-12)+'px';
  }
  function advance(direction:number){
    if(waiting||disposed)return;
    if(index+direction>=steps.length)return finish('completed');
    if(index+direction<0)return;
    index+=direction;void show(direction);
  }
  async function show(direction:number){
    reset();waiting=true;
    const step=steps[index];
    if(!step||disposed)return finish('skipped');
    const missing=()=>{
      if(disposed)return;
      index+=direction;
      if(index<0||index>=steps.length)finish('skipped');
      else void show(direction);
    };
    if(step.path && step.path!==location.pathname+location.search){
      if(!resumeKey||!step.path.startsWith('/')||new URL(step.path,location.href).origin!==location.origin)return missing();
      try{
        sessionStorage.setItem(tourKey(resumeKey),JSON.stringify({index,direction,path:step.path,until:Date.now()+60000}));
      }catch{return missing()}
      dispose();location.assign(step.path);return;
    }
    cleanup=step.cleanup;
    try{if(step.prepare)await step.prepare()}catch{return missing()}
    const until=Date.now()+2000;
    function find(){
      if(disposed)return;
      const el=typeof step.target==='string'?Array.from(document.querySelectorAll(step.target)).find(visible):step.target();
      if(!el||!visible(el)){
        if(Date.now()>=until)return missing();
        timer=window.setTimeout(find,60);return;
      }
      target=el;
      el.scrollIntoView?.({block:'center',inline:'nearest',behavior:'instant'});
      count.textContent=ru?'Шаг '+(index+1)+' из '+steps.length:'Step '+(index+1)+' of '+steps.length;
      progress.value=index+1;
      title.textContent=step.title;copy.textContent=step.text;
      action.hidden=!(step.action&&step.onAction);action.textContent=step.action??'';
      back.disabled=index===0;
      next.textContent=index===steps.length-1?(ru?'Завершить':'Finish'):(ru?'Далее':'Next');
      if(!dialog.isConnected){document.body.append(dialog);if(dialog.showModal)dialog.showModal();else dialog.open=true}
      panel.scrollTop=0;waiting=false;
      position();schedule();
      timer=window.setTimeout(position,320);
      (direction===-1&&index>0?back:next).focus({preventScroll:true});
    }
    find();
  }
  function visible(el:Element){
    return el.isConnected&&el.getClientRects().length>0&&getComputedStyle(el).visibility!=='hidden';
  }
  dialog.oncancel=e=>{e.preventDefault();finish('skipped')};
  skip.onclick=()=>finish('skipped');
  back.onclick=()=>advance(-1);next.onclick=()=>advance(1);
  action.onclick=()=>{if(!waiting){const fn=steps[index].onAction;finish('skipped');fn?.()}};
  dialog.onkeydown=e=>{
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();advance(e.key==='ArrowRight'?1:-1)}
    e.stopPropagation();
  };
  window.addEventListener('resize',schedule);
  window.addEventListener('scroll',schedule,true);
  closeActiveTour=dispose;
  if(resumeKey)try{sessionStorage.removeItem(tourKey(resumeKey))}catch{}
  void show(resume?.direction===-1?-1:1);
  return dispose;
}
