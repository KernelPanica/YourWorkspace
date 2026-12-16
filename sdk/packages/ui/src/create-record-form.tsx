import {
  createContext,
  useContext,
  forwardRef,
  useEffect,
  useId,
  useRef,
  useState,
  type FormHTMLAttributes,
  type ReactNode,
} from "react";
import { Banner, TextField } from "./index.js";

const CreatePendingContext = createContext(false);

export interface PickerOption {
  value: string;
  label: string;
  /** Decorative product-specific icon, shown in both selected and expanded states. */
  icon?: ReactNode;
  disabled?: boolean;
}
export interface OptionPickerProps {
  label: string;
  options: readonly PickerOption[];
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  hint?: string;
  error?: string;
  emptyLabel?: string;
}
/** Select-only combobox. Focus stays on the trigger; Tab closes without committing. */
export function OptionPicker({
  label,
  options,
  value,
  onChange,
  disabled: disabledProp,
  hint,
  error,
  emptyLabel = "—",
}: OptionPickerProps) {
  const pending = useContext(CreatePendingContext);
  const disabled = disabledProp || pending;
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const buffer = useRef({ text: "", time: 0 });
  const [activeValue, setActiveValue] = useState<string | null>(null);
  const enabled = options.filter((option) => !option.disabled);
  const selected = options.find((option) => option.value === value);
  const active =
    enabled.find((option) => option.value === activeValue) ??
    enabled.find((option) => option.value === value) ??
    enabled[0];
  const open = activeValue !== null && !disabled && Boolean(active);
  useEffect(() => {
    if (disabled) setActiveValue(null);
  }, [disabled]);
  const openList = () =>
    setActiveValue((enabled.find((option) => option.value === value) ?? enabled[0])?.value ?? null);
  const choose = (option: PickerOption) => {
    if (!option.disabled) {
      onChange(option.value);
      setActiveValue(null);
    }
  };
  useEffect(() => {
    if (!open) return;
    const close = (event: PointerEvent) => {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setActiveValue(null);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);
  const activeIndex = options.indexOf(active!);
  useEffect(() => {
    if (open) document.getElementById(`${id}-option-${activeIndex}`)?.scrollIntoView?.({ block: "nearest" });
  }, [open, activeIndex, id]);
  return (
    <div ref={root} className="yws-field yws-option-picker">
      <label id={`${id}-label`} htmlFor={id}>
        {label}
      </label>
      <button
        id={id}
        type="button"
        className="yws-option-picker-trigger"
        role="combobox"
        aria-labelledby={`${id}-label`}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={open ? `${id}-list` : undefined}
        aria-activedescendant={open ? `${id}-option-${activeIndex}` : undefined}
        aria-describedby={error || hint ? `${id}-hint` : undefined}
        aria-invalid={error ? true : undefined}
        disabled={disabled || !enabled.length}
        onClick={() => (open ? setActiveValue(null) : openList())}
        onBlur={() => setActiveValue(null)}
        onKeyDown={(event) => {
          if (!active) return;
          const index = enabled.indexOf(active);
          switch (event.key) {
            case "Escape":
              if (!open) return;
              event.stopPropagation();
              setActiveValue(null);
              break;
            case "Tab":
              setActiveValue(null);
              return;
            case "Enter":
            case " ":
              if (open) choose(active);
              else openList();
              break;
            case "ArrowDown":
            case "ArrowUp":
              if (!open) openList();
              else
                setActiveValue(
                  enabled[
                    Math.max(0, Math.min(enabled.length - 1, index + (event.key === "ArrowDown" ? 1 : -1)))
                  ]!.value,
                );
              break;
            case "Home":
              setActiveValue(enabled[0]!.value);
              break;
            case "End":
              setActiveValue(enabled[enabled.length - 1]!.value);
              break;
            default: {
              if (event.key.length !== 1 || event.ctrlKey || event.metaKey || event.altKey) return;
              const now = Date.now();
              const text =
                (now - buffer.current.time < 700 ? buffer.current.text : "") + event.key.toLocaleLowerCase();
              buffer.current = { text, time: now };
              const match = enabled.find((option) => option.label.toLocaleLowerCase().startsWith(text));
              if (match) setActiveValue(match.value);
            }
          }
          event.preventDefault();
        }}
      >
        {selected?.icon ? (
          <span className="yws-option-picker-icon" aria-hidden="true">
            {selected.icon}
          </span>
        ) : null}
        <span className="yws-option-picker-label">{selected?.label ?? emptyLabel}</span>
        <span aria-hidden="true">⌄</span>
      </button>
      {open ? (
        <ul
          className="yws-option-picker-list"
          id={`${id}-list`}
          role="listbox"
          aria-labelledby={`${id}-label`}
        >
          {options.map((option, index) => (
            <li
              key={option.value}
              id={`${id}-option-${index}`}
              role="option"
              aria-selected={value === option.value}
              aria-disabled={option.disabled || undefined}
              data-active={active?.value === option.value || undefined}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => choose(option)}
            >
              {option.icon ? (
                <span className="yws-option-picker-icon" aria-hidden="true">
                  {option.icon}
                </span>
              ) : null}
              <span className="yws-option-picker-label">{option.label}</span>
              {value === option.value ? <span aria-hidden="true">✓</span> : null}
            </li>
          ))}
        </ul>
      ) : null}
      {error || hint ? (
        <span
          id={`${id}-hint`}
          className={error ? "yws-field-error" : "yws-field-hint"}
          role={error ? "alert" : undefined}
        >
          {error || hint}
        </span>
      ) : null}
    </div>
  );
}

export interface CreateRecordFormProps
  extends Omit<FormHTMLAttributes<HTMLFormElement>, "title" | "children"> {
  label: string;
  pending?: boolean;
  error?: string | null;
  onDismissError?: () => void;
  dismissErrorLabel?: string;
  titleField?: {
    label: string;
    value: string;
    onChange: (value: string) => void;
    hint?: string;
    placeholder?: string;
    maxLength?: number;
    required?: boolean;
    autoFocus?: boolean;
  };
  intro?: ReactNode;
  selectors?: ReactNode;
  children?: ReactNode;
  actions: ReactNode;
}
/** Controlled create form: draft and async lifecycle stay with the consumer, including retries. */
export const CreateRecordForm = forwardRef<HTMLFormElement, CreateRecordFormProps>(function CreateRecordForm(
  {
    label,
    pending,
    error,
    onDismissError,
    dismissErrorLabel,
    titleField,
    intro,
    selectors,
    children,
    actions,
    className,
    ...props
  },
  ref,
) {
  return (
    <form
      {...props}
      ref={ref}
      aria-label={label}
      aria-busy={pending || undefined}
      className={["yws-create-record-form", className].filter(Boolean).join(" ")}
    >
      {intro}
      {error ? (
        <Banner
          tone="error"
          title={error}
          {...(onDismissError ? { onDismiss: onDismissError } : {})}
          {...(dismissErrorLabel ? { dismissLabel: dismissErrorLabel } : {})}
        />
      ) : null}
      <CreatePendingContext.Provider value={Boolean(pending)}>
        <fieldset className="yws-create-record-fields" disabled={pending}>
          {titleField ? (
            <TextField {...titleField} onChange={(event) => titleField.onChange(event.target.value)} />
          ) : null}
          {selectors ? <div className="yws-create-record-selectors">{selectors}</div> : null}
          {children}
        </fieldset>
      </CreatePendingContext.Provider>
      <div className="yws-create-record-actions">{actions}</div>
    </form>
  );
});
