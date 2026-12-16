import { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Button,
  CollectionView,
  ConfirmAction,
  CreateRecordForm,
  Dialog,
  OptionPicker,
  ObjectHeader,
  Pagination,
  usePagination,
  useRecordSubmission,
} from "@yourworkspace/ui";
import "@yourworkspace/tokens/styles.css";
import "@yourworkspace/ui/styles.css";
import "./screen.css";
import {
  loadTasks,
  removeTask,
  types,
  writeTask,
  type Draft,
  type Task,
} from "./tasks";

function Editor({
  task,
  close,
  saved,
}: {
  task?: Task;
  close: () => void;
  saved: (rows: Task[]) => void;
}) {
  const [draft, setDraft] = useState<Draft>({
    title: task?.title ?? "",
    type: task?.type ?? "task",
  });
  const title = task ? "Редактировать задачу" : "Новая задача";
  const submission = useRecordSubmission({
    draft,
    validate: (value: Draft) =>
      value.title.trim() ? null : "Введите название.",
    create: (value: Draft, { signal }: { signal: AbortSignal }) =>
      writeTask(value, signal, task?.id),
    errorMessage: () =>
      "Не удалось записать задачу. Проверьте доступ к хранилищу и повторите.",
    onSuccess: saved,
  });
  return (
    <Dialog
      open
      title={title}
      closeLabel="Закрыть"
      closeDisabled={submission.pending}
      onClose={() => {
        if (!submission.pending) close();
      }}
    >
      <CreateRecordForm
        label={title}
        onSubmit={submission.submit}
        pending={submission.pending}
        error={submission.error}
        titleField={{
          label: "Название",
          value: draft.title,
          required: true,
          autoFocus: true,
          onChange: (title) => setDraft((value) => ({ ...value, title })),
        }}
        selectors={
          <OptionPicker
            label="Тип"
            options={types}
            value={draft.type}
            onChange={(type) => setDraft((value) => ({ ...value, type }))}
          />
        }
        actions={
          <>
            <Button
              variant="secondary"
              disabled={submission.pending}
              onClick={close}
            >
              Отмена
            </Button>
            <Button type="submit" loading={submission.pending}>
              Сохранить
            </Button>
          </>
        }
      />
    </Dialog>
  );
}

function read() {
  try {
    return { rows: loadTasks(), error: false };
  } catch {
    return { rows: [] as Task[], error: true };
  }
}

function TasksScreen() {
  const [{ rows, error }, setData] = useState(read);
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState("");
  const [editor, setEditor] = useState<Task | "new" | null>(null);
  const [target, setTarget] = useState<Task | null>(null);
  const visible = rows.filter(
    (row) =>
      (!kind || row.type === kind) &&
      row.title.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()),
  );
  const paging = usePagination({ items: visible, pageSize: 12 });
  function showRows(updated: Task[]) {
    setData({ rows: updated, error: false });
  }
  return (
    <div className="queue-app">
      <a className="skip-link" href="#queue">Перейти к задачам</a>
      <aside className="queue-sidebar" aria-label="Рабочее пространство">
        <a className="queue-brand" href="#queue" aria-label="YourWorkspace SDK — к списку задач">
          <span className="queue-mark" aria-hidden="true">y.</span>
          <span>YourWorkspace<span className="brand-caption">SDK · пример приложения</span></span>
        </a>
        <nav className="queue-navigation" aria-label="Списки задач">
          <p className="section-label">ПО ТИПУ</p>
          {[{ value: "", label: "Все задачи", symbol: "▤" }, { value: "task", label: "Задачи", symbol: "□" }, { value: "bug", label: "Баги", symbol: "◇" }].map((item) => (
            <button key={item.value} type="button" className={kind === item.value ? "queue-nav is-active" : "queue-nav"} aria-current={kind === item.value ? "page" : undefined} onClick={() => { setKind(item.value); setQuery(""); }}>
              <span className="nav-symbol" aria-hidden="true">{item.symbol}</span><span>{item.label}</span><span className="nav-count">{rows.filter((row) => !item.value || row.type === item.value).length}</span>
            </button>
          ))}
        </nav>
        <p className="queue-storage"><span aria-hidden="true">◉</span> Локальное пространство<span>Задачи сохраняются в этом браузере</span></p>
      </aside>
      <main className="tasks-screen" id="queue">
        <ObjectHeader className="queue-header"
          title={kind === "bug" ? "Баги" : kind === "task" ? "Задачи" : "Все задачи"}
          actions={<Button onClick={() => setEditor("new")} disabled={error}><span aria-hidden="true">＋</span> Новая задача</Button>}
        />
      <CollectionView
        label="Задачи"
        summary={query ? `Найдено: ${visible.length}` : undefined}
        search={{
          label: "Поиск по названию",
          value: query,
          onChange: setQuery,
        }}
        state={
          error
            ? { kind: "error", title: "Не удалось открыть список" }
            : !visible.length
              ? { kind: "empty", title: "Задачи не найдены" }
              : undefined
        }
        onRetry={() => setData(read())}
        retryLabel="Попробовать снова"
      >
        <div className="queue-columns" aria-hidden="true"><span>ТИП / ID</span><span>НАЗВАНИЕ</span><span>ДЕЙСТВИЯ</span></div>
        <ul className="tasks-list">
          {paging.pageItems.map((row) => (
            <li key={row.id}>
              <div className="task-identity"><span className={row.type === "bug" ? "task-kind is-bug" : "task-kind"}><span aria-hidden="true">{row.type === "bug" ? "◇" : "□"}</span>{types.find((type) => type.value === row.type)?.label}</span><span className="task-key">{row.id}</span></div>
              <button type="button" className="task-title" aria-label={"Изменить: " + row.title} onClick={() => setEditor(row)}>{row.title}</button>
              <div className="tasks-actions">
                <Button variant="ghost" aria-label={"Удалить: " + row.title} onClick={() => setTarget(row)}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 10v7m4-7v7" /></svg></Button>
              </div>
            </li>
          ))}
        </ul>
        {paging.pageCount > 1 && (
          <Pagination
            label="Страницы задач"
            total={visible.length}
            page={paging.page}
            pageSize={paging.pageSize}
            onPageChange={paging.setPage}
            previousLabel="Назад"
            nextLabel="Дальше"
            pageLabel={(page, count) => `Страница ${page} из ${count}`}
          />
        )}
      </CollectionView>
      {editor && (
        <Editor
          task={editor === "new" ? undefined : editor}
          close={() => setEditor(null)}
          saved={(updated) => {
            showRows(updated);
            setEditor(null);
          }}
        />
      )}
      {target && (
        <ConfirmAction
          open
          title="Удалить задачу?"
          description={target.title}
          confirmLabel="Удалить"
          cancelLabel="Отмена"
          closeLabel="Закрыть"
          failureMessage="Не удалось удалить задачу."
          onClose={() => setTarget(null)}
          onConfirm={async () => {
            showRows(await removeTask(target.id));
            setTarget(null);
          }}
        />
      )}
    </main>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(<TasksScreen />);
