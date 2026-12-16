import type { Meta, StoryObj } from "@storybook/react-vite";
import { AppShell, Button, Card, ListPage } from "@yourworkspace/ui";

const meta = { title: "Basic GUI/Shell", component: AppShell } satisfies Meta<typeof AppShell>;
export default meta;
type Story = StoryObj<typeof meta>;

function product(productName: string, entries: string[], title: string, description: string): Story {
  return {
    args: {
      productName,
      navigation: entries.map((label, index) => ({ id: String(index), label, href: "#page", active: index === 0 })),
      navigationLabel: "Разделы продукта",
      menuLabel: "Открыть навигацию",
      skipLabel: "К содержимому",
      headerActions: <Button variant="ghost">Профиль</Button>,
      children: (
        <ListPage title={title}>
          <Card title={entries[0]}>{description}</Card>
        </ListPage>
      ),
    },
  };
}

export const yourtask = { ...product("YourTask", ["Доски", "Мои задачи", "Поиск"], "Работа команды", "Обзор задач по пространствам."), name: "YourTask" };
export const Wiki = product("YourWiki", ["Документы", "Избранное", "Корзина"], "Документы команды", "База знаний и рабочие документы.");
export const Space = product("YourSpace", ["Люди", "Продукты", "Настройки"], "Рабочее пространство", "Сотрудники и подключённые продукты.");
export const Dash = product("YourDash", ["Обзор", "Гант", "Поток"], "Обзор работы", "Планы и показатели команды.");
