const labels = {
  default: ['По умолчанию', 'Default'],
  blue: ['Синий', 'Blue'],
  olive: ['Оливковый', 'Olive'],
  orange: ['Рыжий', 'Orange'],
  purple: ['Фиолетовый', 'Purple'],
  green: ['Моховой', 'Moss'],
} as const;
type Accent = keyof typeof labels;
const key = (product: string) => 'yws.' + product + '.accent';
function normalize(value: string | null): Accent {
  return value && Object.hasOwn(labels, value) ? value as Accent : 'default';
}
function apply(value: Accent) {
  const root = document.documentElement;
  if (value === 'default') root.removeAttribute('data-yws-accent');
  else root.dataset.ywsAccent = value;
}
export function restoreAccent(product: string) {
  try { apply(normalize(localStorage.getItem(key(product)))); }
  catch { /* Storage is optional in private windows. */ }
}

let sequence = 0;
export function mountAccentPicker(element: HTMLElement, product: string, locale: string) {
  const ru = locale.toLowerCase().startsWith('ru');
  const group = document.createElement('fieldset');
  group.className = 'yws-accent-picker';
  const legend = document.createElement('legend');
  legend.textContent = ru ? 'Акцентный цвет' : 'Accent color';
  const row = document.createElement('div');
  const name = 'yws-accent-' + ++sequence;
  const inputs = new Map<Accent, HTMLInputElement>();
  const caption = document.createElement('span');
  function select(value: Accent) {
    apply(value);
    caption.textContent = labels[value][ru ? 0 : 1];
    inputs.get(value)!.checked = true;
  }
  for (const id of Object.keys(labels) as Accent[]) {
    const label = document.createElement('label');
    label.title = labels[id][ru ? 0 : 1];
    const radio = document.createElement('input');
    radio.type = 'radio';
    radio.name = name;
    radio.value = id;
    radio.setAttribute('aria-label', label.title);
    const dot = document.createElement('span');
    dot.dataset.swatch = id;
    radio.addEventListener('change', () => {
      if (!radio.checked) return;
      select(id);
      try {
        if (id === 'default') localStorage.removeItem(key(product));
        else localStorage.setItem(key(product), id);
      } catch { /* Keep the choice active in this page. */ }
    });
    inputs.set(id, radio);
    label.append(radio, dot);
    row.append(label);
  }
  group.append(legend, row, caption);
  element.append(group);
  select(normalize(document.documentElement.getAttribute('data-yws-accent')));
  const sync = (event: StorageEvent) => {
    if (event.key === key(product) || event.key === null) select(normalize(event.newValue));
  };
  window.addEventListener('storage', sync);
  return () => {
    window.removeEventListener('storage', sync);
    group.remove();
  };
}
