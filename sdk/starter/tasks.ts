import { isRecord } from "@yourworkspace/core";

export const types = [
  { value: "task", label: "Задача" },
  { value: "bug", label: "Баг" },
];
export interface Draft {
  title: string;
  type: string;
}
export interface Task extends Draft {
  id: string;
}

const key = "yourworkspace-sdk.starter.tasks.v1";
const initial: Task[] = [
  { id: "YT-104", title: "Сохранять фильтры при возвращении к списку", type: "task" },
  { id: "YT-103", title: "Не терять черновик при ошибке сохранения", type: "bug" },
  { id: "YT-102", title: "Добавить переход к задаче по её ключу", type: "task" },
  { id: "YT-101", title: "Исправить обрезку длинных названий на мобильном", type: "bug" },
  { id: "YT-100", title: "Уточнить подсказки для первого запуска", type: "task" },
  { id: "YT-99", title: "Проверить навигацию с клавиатуры", type: "task" },
];

export function loadTasks(): Task[] {
  const saved = localStorage.getItem(key);
  if (saved === null) return initial;
  const rows: unknown = JSON.parse(saved);
  if (
    !Array.isArray(rows) ||
    !rows.every(
      (row) =>
        isRecord(row) &&
        typeof row.id === "string" &&
        typeof row.title === "string" &&
        types.some((type) => type.value === row.type),
    )
  ) {
    throw new Error("Сохранённый список имеет неизвестный формат.");
  }
  return rows as Task[];
}

// Реальный продукт передаёт сюда вызовы своего API. Пример работает локально.
export async function writeTask(
  draft: Draft,
  signal: AbortSignal,
  id?: string,
): Promise<Task[]> {
  signal.throwIfAborted();
  const rows = loadTasks();
  if (id && !rows.some((row) => row.id === id))
    throw new Error("Задача уже удалена.");
  const task = {
    ...draft,
    title: draft.title.trim(),
    id: id ?? crypto.randomUUID(),
  };
  const next = id
    ? rows.map((row) => (row.id === id ? task : row))
    : [...rows, task];
  localStorage.setItem(key, JSON.stringify(next));
  return next;
}

export async function removeTask(id: string): Promise<Task[]> {
  const next = loadTasks().filter((row) => row.id !== id);
  localStorage.setItem(key, JSON.stringify(next));
  return next;
}
