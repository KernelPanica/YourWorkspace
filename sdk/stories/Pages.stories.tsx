import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button, Card, ListPage, SettingsPage } from "@yourworkspace/ui";

const meta = { title: "Basic GUI/Pages" } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const List: Story = {
  render: () => (
    <ListPage title="Пространства" description="Доступные рабочие пространства" actions={<Button>Создать</Button>}>
      <Card title="Производство">Задачи продуктовых команд.</Card>
    </ListPage>
  ),
};
export const Settings: Story = {
  render: () => (
    <SettingsPage title="Настройки доски" description="Изменения вступают в силу после сохранения">
      <Card title="Фильтр">Редактирование фильтра TQL.</Card>
    </SettingsPage>
  ),
};
export const Loading: Story = {
  render: () => <ListPage title="Пространства" state={{ kind: "loading", title: "Загружаем пространства" }} />,
};
export const Empty: Story = {
  render: () => (
    <ListPage title="Пространства" state={{ kind: "empty", title: "Пространств пока нет", action: <Button>Создать</Button> }} />
  ),
};
export const Error: Story = {
  render: () => (
    <ListPage title="Пространства" state={{ kind: "error", title: "Не удалось загрузить пространства", action: <Button>Повторить</Button> }} />
  ),
};
export const Forbidden: Story = {
  render: () => <SettingsPage title="Настройки доски" state={{ kind: "forbidden", title: "Нет доступа к настройкам" }} />,
};
