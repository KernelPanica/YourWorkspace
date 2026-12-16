import {mountDialog, noticeRole} from './interactions.js';
import {
  forwardRef,
  useEffect,
  useId,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type CSSProperties,
  type InputHTMLAttributes,
  type ReactNode,
  type RefObject,
  type SelectHTMLAttributes,
  type TableHTMLAttributes,
} from "react";

const classes = (...values: (string | undefined | false)[]) =>
  values.filter(Boolean).join(" ");

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  loading?: boolean;
  size?: "sm" | "md";
}
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      variant = "primary",
      loading = false,
      size = "md",
      disabled,
      type = "button",
      className,
      children,
      ...props
    },
    ref,
  ) {
    return (
      <button
        {...props}
        ref={ref}
        type={type}
        className={classes(
          "yws-button",
          `yws-button--${variant}`,
          size === "sm" && "yws-button--sm",
          className,
        )}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
      >
        {loading ? <span className="yws-spinner" aria-hidden="true" /> : null}
        {children}
      </button>
    );
  },
);

interface FieldPresentation {
  label: string;
  hint?: string;
  error?: string;
}
export interface TextFieldProps
  extends InputHTMLAttributes<HTMLInputElement>,
    FieldPresentation {}
export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(
  function TextField(
    {
      label,
      hint,
      error,
      id,
      className,
      "aria-describedby": describedBy,
      ...props
    },
    ref,
  ) {
    const generated = useId();
    const fieldId = id ?? generated;
    const descriptionId = `${fieldId}-description`;
    return (
      <div className={classes("yws-field", className)}>
        <label htmlFor={fieldId}>{label}</label>
        <input
          {...props}
          id={fieldId}
          ref={ref}
          aria-invalid={error ? true : props["aria-invalid"]}
          aria-describedby={
            classes(describedBy, (error || hint) && descriptionId) || undefined
          }
        />
        {error || hint ? (
          <span
            id={descriptionId}
            className={error ? "yws-field-error" : "yws-field-hint"}
            role={error ? "alert" : undefined}
          >
            {error || hint}
          </span>
        ) : null}
      </div>
    );
  },
);

export interface SelectProps
  extends SelectHTMLAttributes<HTMLSelectElement>,
    FieldPresentation {}
export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  function Select(
    {
      label,
      hint,
      error,
      id,
      className,
      "aria-describedby": describedBy,
      children,
      ...props
    },
    ref,
  ) {
    const generated = useId();
    const fieldId = id ?? generated;
    const descriptionId = `${fieldId}-description`;
    return (
      <div className={classes("yws-field", className)}>
        <label htmlFor={fieldId}>{label}</label>
        <select
          {...props}
          id={fieldId}
          ref={ref}
          aria-invalid={error ? true : props["aria-invalid"]}
          aria-describedby={
            classes(describedBy, (error || hint) && descriptionId) || undefined
          }
        >
          {children}
        </select>
        {error || hint ? (
          <span
            id={descriptionId}
            className={error ? "yws-field-error" : "yws-field-hint"}
            role={error ? "alert" : undefined}
          >
            {error || hint}
          </span>
        ) : null}
      </div>
    );
  },
);

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
}
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  function Checkbox({ label, className, id, ...props }, ref) {
    const generated = useId();
    return (
      <label
        className={classes("yws-checkbox", className)}
        htmlFor={id ?? generated}
      >
        <input {...props} id={id ?? generated} ref={ref} type="checkbox" />
        <span>{label}</span>
      </label>
    );
  },
);

export interface CardProps extends HTMLAttributes<HTMLElement> {
  title?: string;
  actions?: ReactNode;
}
export function Card({
  title,
  actions,
  children,
  className,
  ...props
}: CardProps) {
  const titleId = useId();
  return (
    <section
      {...props}
      className={classes("yws-card", className)}
      aria-labelledby={
        props["aria-labelledby"] ?? (title ? titleId : undefined)
      }
    >
      {title || actions ? (
        <header className="yws-card-header">
          {title ? <h2 id={titleId}>{title}</h2> : null}
          {actions ? <div className="yws-actions">{actions}</div> : null}
        </header>
      ) : null}
      {children}
    </section>
  );
}

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: "neutral" | "info" | "success" | "warning" | "danger";
}
export function Badge({
  tone = "neutral",
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      {...props}
      className={classes("yws-badge", `yws-badge--${tone}`, className)}
    >
      {children}
    </span>
  );
}

export type BannerTone = "neutral" | "info" | "success" | "warning" | "error" | "tip";
export interface BannerProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  title: ReactNode;
  description?: ReactNode;
  tone?: BannerTone;
  /** Optional opaque HEX accent (#RGB or #RRGGBB). */
  color?: string;
  actions?: ReactNode;
  onDismiss?: () => void;
  dismissLabel?: string;
}

/** Inline notice. Dismissal is controlled by the consumer. */
export const Banner = forwardRef<HTMLDivElement, BannerProps>(function Banner(
  {
    title, description, tone = "info", color, style, actions, children, onDismiss,
    dismissLabel = "Dismiss notification", className, role,
    "aria-labelledby": labelledBy, "aria-describedby": describedBy,
    ...props
  },
  ref,
) {
  const id = useId();
  const hex = color?.trim();
  const custom = hex && /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(hex);
  const paletteStyle: CSSProperties = custom ? { ...style, "--yws-banner-color": hex } as CSSProperties : style ?? {};
  const symbols: Record<BannerTone, string> = {
    neutral: "i", info: "i", success: "✓", warning: "!", error: "!", tip: "✦",
  };
  return (
    <div
      {...props}
      ref={ref}
      role={role ?? noticeRole(tone)}
      aria-labelledby={labelledBy ?? (props["aria-label"] ? undefined : `${id}-title`)}
      aria-describedby={classes(describedBy, description != null && `${id}-description`) || undefined}
      style={paletteStyle}
      className={classes("yws-banner", `yws-banner--${tone}`, custom ? "yws-banner--custom" : undefined, className)}
    >
      <span className="yws-banner-icon" aria-hidden="true">{symbols[tone]}</span>
      <div className="yws-banner-content">
        <div id={`${id}-title`} className="yws-banner-title">{title}</div>
        {description != null ? <div id={`${id}-description`} className="yws-banner-description">{description}</div> : null}
        {children}
        {actions ? <div className="yws-banner-actions">{actions}</div> : null}
      </div>
      {onDismiss ? (
        <Button className="yws-banner-dismiss" variant="ghost" size="sm" onClick={onDismiss} aria-label={dismissLabel}>×</Button>
      ) : null}
    </div>
  );
});

export interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children?: ReactNode;
  actions?: ReactNode;
  closeLabel?: string;
  closeDisabled?: boolean;
  initialFocus?: RefObject<HTMLElement | null>;
  className?: string;
}
export function Dialog({
  open,
  onClose,
  title,
  children,
  actions,
  closeLabel = "Close",
  closeDisabled = false,
  initialFocus,
  className,
}: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const onCloseRef = useRef(() => {});
  onCloseRef.current = () => { if (!closeDisabled) onClose(); };
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || !open) return;
    return mountDialog(dialog, {
      initialFocus: initialFocus?.current ?? null,
      requestClose: () => onCloseRef.current(),
    });
  }, [open, initialFocus]);
  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      className={classes("yws-dialog", className)}
      tabIndex={-1}
      aria-modal="true"
    >
      <header className="yws-card-header">
        <h2 id={titleId}>{title}</h2>
        <Button variant="ghost" disabled={closeDisabled} onClick={() => onCloseRef.current()} aria-label={closeLabel}>
          ×
        </Button>
      </header>
      <div className="yws-dialog-body">{children}</div>
      {actions ? (
        <footer className="yws-dialog-actions">{actions}</footer>
      ) : null}
    </dialog>
  );
}

export interface TabItem {
  id: string;
  label: string;
  content: ReactNode;
  disabled?: boolean;
}
export interface TabsProps {
  items: readonly TabItem[];
  value: string;
  onChange: (id: string) => void;
  label: string;
  className?: string;
}
export function Tabs({ items, value, onChange, label, className }: TabsProps) {
  const prefix = useId();
  const active =
    items.find((item) => item.id === value && !item.disabled) ??
    items.find((item) => !item.disabled);
  return (
    <div className={classes("yws-tabs", className)}>
      <div
        className="yws-tab-list"
        role="tablist"
        aria-label={label}
        onKeyDown={(event) => {
          const enabled = items.filter((item) => !item.disabled);
          const current = enabled.findIndex((item) => item.id === active?.id);
          let target: TabItem | undefined;
          if (event.key === "ArrowRight")
            target = enabled[(current + 1) % enabled.length];
          if (event.key === "ArrowLeft")
            target = enabled[(current - 1 + enabled.length) % enabled.length];
          if (event.key === "Home") target = enabled[0];
          if (event.key === "End") target = enabled.at(-1);
          if (!target) return;
          event.preventDefault();
          onChange(target.id);
          event.currentTarget
            .querySelector<HTMLButtonElement>(
              `[data-tab-index="${items.indexOf(target)}"]`,
            )
            ?.focus();
        }}
      >
        {items.map((item, index) => (
          <button
            key={item.id}
            id={`${prefix}-tab-${index}`}
            type="button"
            role="tab"
            data-tab-index={index}
            aria-controls={`${prefix}-panel-${index}`}
            aria-selected={active?.id === item.id}
            tabIndex={active?.id === item.id ? 0 : -1}
            disabled={item.disabled}
            onClick={() => onChange(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      {items.map((item, index) => (
        <div
          key={item.id}
          id={`${prefix}-panel-${index}`}
          role="tabpanel"
          aria-labelledby={`${prefix}-tab-${index}`}
          hidden={active?.id !== item.id}
          tabIndex={0}
        >
          {item.content}
        </div>
      ))}
    </div>
  );
}

export interface MenuItem {
  id: string;
  label: string;
  href?: string;
  onSelect?: () => void;
  disabled?: boolean;
}
export interface MenuProps {
  label: string;
  items: readonly MenuItem[];
  className?: string;
}
export function Menu({ label, items, className }: MenuProps) {
  const ref = useRef<HTMLDetailsElement>(null);
  return (
    <details
      ref={ref}
      className={classes("yws-menu", className)}
      onKeyDown={(event) => {
        if (event.key === "Escape" && ref.current?.open) {
          event.preventDefault();
          ref.current.open = false;
          ref.current.querySelector("summary")?.focus();
        }
      }}
    >
      <summary>{label}</summary>
      <div className="yws-menu-items">
        {items.map((item) =>
          item.href && !item.disabled ? (
            <a
              key={item.id}
              href={item.href}
              onClick={() => {
                item.onSelect?.();
                if (ref.current) ref.current.open = false;
              }}
            >
              {item.label}
            </a>
          ) : (
            <button
              key={item.id}
              type="button"
              disabled={item.disabled}
              onClick={() => {
                item.onSelect?.();
                if (ref.current) ref.current.open = false;
              }}
            >
              {item.label}
            </button>
          ),
        )}
      </div>
    </details>
  );
}

export interface TableProps extends TableHTMLAttributes<HTMLTableElement> {
  caption: string;
}
export function Table({ caption, className, children, ...props }: TableProps) {
  return (
    <div className="yws-table-scroll">
      <table {...props} className={classes("yws-table", className)}>
        <caption>{caption}</caption>
        {children}
      </table>
    </div>
  );
}

export interface NavigationItem {
  id: string;
  label: string;
  href?: string;
  active?: boolean;
  icon?: ReactNode;
  onSelect?: () => void;
}
export interface AppShellProps {
  productName: string;
  navigation: readonly NavigationItem[];
  children: ReactNode;
  brand?: ReactNode;
  headerActions?: ReactNode;
  navigationLabel?: string;
  menuLabel?: string;
  skipLabel?: string;
}
export function AppShell({
  productName,
  navigation,
  children,
  brand,
  headerActions,
  navigationLabel = "Main navigation",
  menuLabel = "Toggle navigation",
  skipLabel = "Skip to content",
}: AppShellProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const id = useId();
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeMenu = () => setMenuOpen(false);
  return (
    <div
      className={classes("yws-shell", menuOpen && "yws-shell--menu-open")}
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          closeMenu();
          menuButton.current?.focus();
        }
      }}
    >
      <a className="yws-skip-link" href={`#${id}-main`}>
        {skipLabel}
      </a>
      <header className="yws-shell-header">
        <Button
          ref={menuButton}
          variant="ghost"
          className="yws-shell-menu-toggle"
          aria-label={menuLabel}
          aria-expanded={menuOpen}
          aria-controls={`${id}-navigation`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </Button>
        <div className="yws-brand">
          {brand}
          <span>{productName}</span>
        </div>
        {headerActions ? (
          <div className="yws-shell-header-actions">{headerActions}</div>
        ) : null}
      </header>
      <aside id={`${id}-navigation`} className="yws-shell-sidebar">
        <nav aria-label={navigationLabel}>
          {navigation.map((item) =>
            item.href ? (
              <a
                key={item.id}
                className={classes(
                  "yws-nav-item",
                  item.active && "yws-nav-item--active",
                )}
                href={item.href}
                aria-current={item.active ? "page" : undefined}
                onClick={() => {
                  item.onSelect?.();
                  closeMenu();
                }}
              >
                {item.icon ? <span aria-hidden="true">{item.icon}</span> : null}
                {item.label}
              </a>
            ) : (
              <button
                key={item.id}
                type="button"
                className={classes(
                  "yws-nav-item",
                  item.active && "yws-nav-item--active",
                )}
                aria-current={item.active ? "page" : undefined}
                onClick={() => {
                  item.onSelect?.();
                  closeMenu();
                }}
              >
                {item.icon ? <span aria-hidden="true">{item.icon}</span> : null}
                {item.label}
              </button>
            ),
          )}
        </nav>
      </aside>
      <main id={`${id}-main`} tabIndex={-1} className="yws-shell-main">
        {children}
      </main>
    </div>
  );
}

export interface PageState {
  kind: "empty" | "loading" | "error" | "forbidden";
  title: string;
  description?: string;
  action?: ReactNode;
}
export interface PageProps {
  title: string;
  description?: string;
  actions?: ReactNode;
  children?: ReactNode;
  state?: PageState;
}
function PageTemplate({
  title,
  description,
  actions,
  children,
  state,
  variant,
}: PageProps & { variant: "list" | "settings" }) {
  return (
    <div className={`yws-page yws-page--${variant}`}>
      <header className="yws-page-header">
        <div>
          <h1>{title}</h1>
          {description ? <p>{description}</p> : null}
        </div>
        {actions ? <div className="yws-actions">{actions}</div> : null}
      </header>
      {state ? (
        <section
          className={`yws-page-state yws-page-state--${state.kind}`}
          role={
            state.kind === "error"
              ? "alert"
              : state.kind === "loading"
                ? "status"
                : undefined
          }
          aria-busy={state.kind === "loading" || undefined}
        >
          <h2>{state.title}</h2>
          {state.description ? <p>{state.description}</p> : null}
          {state.action}
        </section>
      ) : (
        children
      )}
    </div>
  );
}
export function ListPage(props: PageProps) {
  return <PageTemplate {...props} variant="list" />;
}
export function SettingsPage(props: PageProps) {
  return <PageTemplate {...props} variant="settings" />;
}

export { CreateRecordForm, OptionPicker } from "./create-record-form.js";
export type { CreateRecordFormProps, OptionPickerProps, PickerOption } from "./create-record-form.js";

export * from "./record-submission.js";
export * from "./collection-view.js";
export * from "./confirm-action.js";
export * from "./pagination.js";
export * from "./breadcrumbs.js";

export { ObjectHeader, type ObjectHeaderProps } from "./object-header.js";
export * from "./provider-login.js";

/** Side sheet sharing Dialog's focus restoration, modal stack and Escape policy. */
export function Drawer({ className, ...props }: DialogProps) {
  return <Dialog {...props} className={classes("yws-drawer", className)} />;
}

/** Secondary form sections stay mounted, retaining values when collapsed. */
export function Disclosure({ label, children, className }: {
  label: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <details className={classes("yws-disclosure", className)}>
      <summary>{label}</summary>
      {children}
    </details>
  );
}
