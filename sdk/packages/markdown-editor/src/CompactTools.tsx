import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import { EditorView } from "@codemirror/view";
import { undo, redo } from "@codemirror/commands";
import { openSearchPanel } from "@codemirror/search";
import type { MarkdownAction } from "./github-markdown-actions.js";

type Mode = "write" | "preview" | "split" | "changes";
type Menu = "insert" | "format" | "view";
const format: MarkdownAction[] = [
  "bold",
  "italic",
  "strike",
  "underline",
  "code",
  "link",
];
const blocks: MarkdownAction[] = [
  "heading",
  "task",
  "bullet",
  "ordered",
  "table",
  "codeblock",
  "quote",
  "spoiler",
  "image",
  "details",
  "footnote",
  "alert",
  "mermaid",
  "math",
  "rule",
];
const paths = {
  plus: "M12 4v16M4 12h16",
  bold: "M6 4h7a4 4 0 0 1 0 8H6zm0 8h8a4 4 0 0 1 0 8H6z",
  italic: "M10 4h9M5 20h9M14.5 4l-5 16",
  strike: "M18 7c-1-5-12-5-12 0 0 2 2 3 6 5s6 2 6 5c0 5-11 5-12 0M3 12h18",
  link: "M10 13.8l4-4M9 8l2.5-2.5a5 5 0 1 1 7 7L16 15M15 16l-2.5 2.5a5 5 0 1 1-7-7L8 9",
  code: "M7 6l-6 6 6 6M17 6l6 6-6 6M14 4l-4 16",
  eye: "M2 12Q12 -3 22 12Q12 27 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  more: "M5 12h.2M12 12h.2M19 12h.2",
};
function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={name === "more" ? 3 : name === "bold" ? 2.5 : 1.75}
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}

export function CompactTools({
  view,
  ru,
  mode,
  setMode,
  labels,
  action,
  mention,
  chooseFile,
  uploading,
  replyControls,
  readOnly,
  refresh,
}: {
  view: RefObject<EditorView | null>;
  ru: boolean;
  mode: Mode;
  setMode: (mode: Mode) => void;
  labels: Record<MarkdownAction, string>;
  action: (name: MarkdownAction) => void;
  mention?: () => void;
  chooseFile?: (imageOnly: boolean) => void;
  uploading: boolean;
  replyControls?: ReactNode;
  readOnly: boolean;
  refresh: RefObject<(() => void) | null>;
}) {
  const root = useRef<HTMLDivElement>(null),
    bubble = useRef<HTMLDivElement>(null),
    list = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState<Menu | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const editing = !readOnly && (mode === "write" || mode === "split");
  const modes = {
    write: ru ? "Написание" : "Write",
    preview: ru ? "Предпросмотр" : "Preview",
    split: ru ? "Код + результат" : "Code + preview",
    changes: ru ? "Изменения" : "Changes",
  };
  const fmt = ru ? "Форматирование" : "Formatting";
  useEffect(() => {
    const bar = root.current!,
      floating = bubble.current!;
    let frame = 0,
      dismissed = false;
    function position() {
      frame = 0;
      const e = view.current,
        panel = list.current;
      const focused = bar.contains(document.activeElement);
      const sel = e?.state.selection.main;
      const hide = () => {
        floating.hidden = true;
      };
      const rect = bar.getBoundingClientRect();
      const limit = Math.min(
        innerHeight,
        window.visualViewport?.height ?? innerHeight,
      );
      if (menu && panel) {
        const gap = Math.max(80, rect.top - 12);
        panel.style.maxHeight = Math.min(300, gap) + "px";
        panel.style.left =
          Math.max(
            0,
            Math.min(
              rect.width - panel.offsetWidth,
              (trigger.current?.getBoundingClientRect().left ?? rect.left) -
                rect.left,
            ),
          ) + "px";
      }
      if (
        !editing ||
        !e ||
        !sel ||
        sel.empty ||
        menu ||
        dismissed ||
        (!e.hasFocus && !focused)
      )
        return hide();
      const start = e.coordsAtPos(sel.from),
        end = e.coordsAtPos(sel.to);
      if (!start || !end) return hide();
      const bounds = e.scrollDOM.getBoundingClientRect();
      if (
        end.bottom < Math.max(0, bounds.top) ||
        start.top > Math.min(limit, bounds.bottom)
      )
        return hide();
      floating.hidden = false;
      const width = floating.offsetWidth,
        height = floating.offsetHeight;
      const center =
        start.top === end.top ? (start.left + end.right) / 2 : end.left;
      const below = end.bottom + 7;
      const top =
        below + height <= Math.min(rect.top, limit) - 2
          ? below
          : start.top - height - 7;
      if (top < 0 || top + height > limit) return hide();
      floating.style.left =
        Math.max(
          0,
          Math.min(rect.width - width, center - rect.left - width / 2),
        ) + "px";
      floating.style.top = top - rect.top + "px";
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(position);
    }
    refresh.current = () => {
      dismissed = false;
      schedule();
    };
    function outside(ev: Event) {
      if (!bar.contains(ev.target as Node)) {
        setMenu(null);
        schedule();
      }
    }
    function escape(ev: KeyboardEvent) {
      if (ev.key !== "Escape" || (!menu && floating.hidden)) return;
      ev.preventDefault();
      ev.stopPropagation();
      dismissed = true;
      floating.hidden = true;
      if (menu) {
        setMenu(null);
        view.current?.focus();
      }
    }
    schedule();
    if (menu)
      list.current?.querySelector("button")?.focus({ preventScroll: true });
    document.addEventListener("keydown", escape, true);
    document.addEventListener("pointerdown", outside, true);
    document.addEventListener("focusin", outside, true);
    document.addEventListener("scroll", schedule, true);
    window.addEventListener("resize", schedule);
    window.visualViewport?.addEventListener("resize", schedule);
    return () => {
      refresh.current = null;
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", escape, true);
      document.removeEventListener("pointerdown", outside, true);
      document.removeEventListener("focusin", outside, true);
      document.removeEventListener("scroll", schedule, true);
      window.removeEventListener("resize", schedule);
      window.visualViewport?.removeEventListener("resize", schedule);
    };
  }, [menu, mode, editing, view, refresh]);
  function toggle(kind: Menu, button: HTMLButtonElement) {
    trigger.current = button;
    setMenu(menu === kind ? null : kind);
  }
  function run(fn: () => void) {
    setMenu(null);
    fn();
  }
  const insert = ru ? "Вставить" : "Insert";
  const viewLabel = ru ? "Режим просмотра" : "View mode";
  return (
    <div ref={root} className="md-compact-bar">
      <div
        ref={bubble}
        className="md-floating"
        role="group"
        aria-label={ru ? "Формат выделения" : "Format selection"}
        hidden
        onMouseDown={(ev) => ev.preventDefault()}
      >
        {(["bold", "italic", "strike", "link", "code"] as const).map((name) => (
          <button
            type="button"
            key={name}
            title={labels[name]}
            aria-label={labels[name]}
            onClick={() => action(name)}
          >
            <Icon name={name} />
          </button>
        ))}
        <button
          type="button"
          aria-label={ru ? "Ещё" : "More"}
          onClick={(ev) => toggle("format", ev.currentTarget)}
        >
          <Icon name="more" />
        </button>
      </div>
      {editing && (
        <>
          <button
            type="button"
            className="md-add"
            aria-expanded={menu === "insert"}
            onClick={(ev) => toggle("insert", ev.currentTarget)}
          >
            <Icon name="plus" />
            {uploading ? (ru ? "Загрузка…" : "Uploading…") : insert}
          </button>
          <button
            type="button"
            title={fmt}
            aria-label={fmt}
            aria-expanded={menu === "format"}
            onClick={(ev) => toggle("format", ev.currentTarget)}
          >
            Aa
          </button>
          {mention && (
            <button
              type="button"
              title={ru ? "Упомянуть" : "Mention"}
              aria-label={ru ? "Упомянуть" : "Mention"}
              onClick={() => run(mention)}
            >
              @
            </button>
          )}
          <button
            type="button"
            aria-label={labels.link}
            title={labels.link}
            onClick={() => run(() => action("link"))}
          >
            <Icon name="link" />
          </button>
        </>
      )}
      <button
        type="button"
        className="md-mode"
        title={viewLabel}
        aria-label={viewLabel}
        aria-expanded={menu === "view"}
        onClick={(ev) => toggle("view", ev.currentTarget)}
      >
        {mode !== "write" && modes[mode]}
        <Icon name="eye" />
      </button>
      {menu && (
        <div className="md-compact-menu" ref={list}>
          {menu === "insert" && chooseFile && (
            <>
              <button
                type="button"
                disabled={uploading}
                onClick={() => run(() => chooseFile(true))}
              >
                {ru ? "Загрузить изображение" : "Upload image"}
              </button>
              <button
                type="button"
                disabled={uploading}
                onClick={() => run(() => chooseFile(false))}
              >
                {ru ? "Прикрепить файл" : "Attach file"}
              </button>
            </>
          )}
          {menu === "insert" && replyControls}
          {menu === "view"
            ? (Object.keys(modes) as Mode[]).map((key) => (
                <button
                  type="button"
                  key={key}
                  aria-pressed={mode === key}
                  onClick={() =>
                    run(() => {
                      setMode(key);
                      requestAnimationFrame(() =>
                        key === "write" || key === "split"
                          ? view.current?.focus()
                          : trigger.current?.focus(),
                      );
                    })
                  }
                >
                  {modes[key]}
                </button>
              ))
            : (menu === "format" ? format : blocks).map((name) => (
                <button
                  type="button"
                  key={name}
                  onClick={() => run(() => action(name))}
                >
                  {labels[name]}
                </button>
              ))}
          {menu === "format" && (
            <>
              <button
                type="button"
                onClick={() =>
                  run(() => {
                    if (view.current) {
                      undo(view.current);
                      view.current.focus();
                    }
                  })
                }
              >
                {ru ? "Отменить" : "Undo"}
              </button>
              <button
                type="button"
                onClick={() =>
                  run(() => {
                    if (view.current) {
                      redo(view.current);
                      view.current.focus();
                    }
                  })
                }
              >
                {ru ? "Повторить" : "Redo"}
              </button>
              <button
                type="button"
                onClick={() =>
                  run(() => {
                    if (view.current) openSearchPanel(view.current);
                  })
                }
              >
                {ru ? "Найти / заменить" : "Find / replace"}
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
