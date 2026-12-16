import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge, Button, Card, Checkbox, Dialog, Menu, Select, SettingsPage, Table, Tabs, TextField } from "@yourworkspace/ui";

const meta = { title: "Basic GUI/Components" } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

function Example() {
  const [dialog, setDialog] = useState(false);
  const [tab, setTab] = useState("general");
  return (
    <SettingsPage title="Компоненты">
      <Card title="Действия" actions={<Menu label="Дополнительно" items={[{ id: "history", label: "История", href: "#history" }]} />}>
        <Button onClick={() => setDialog(true)}>Открыть окно</Button>{" "}
        <Button loading>Сохранение</Button>{" "}
        <Button disabled>Недоступно</Button>{" "}
        <Badge tone="warning">Требует внимания</Badge>
        <Dialog open={dialog} onClose={() => setDialog(false)} title="Настройка фильтра" closeLabel="Закрыть окно">
          <TextField label="Название фильтра" />
        </Dialog>
      </Card>
      <Tabs value={tab} onChange={setTab} label="Настройки" items={[
        { id: "general", label: "Общие", content: (
          <Card title="Поля формы">
            <TextField label="Название доски" error="Введите название" required />
            <Select label="Пространство" defaultValue="production">
              <option value="production">Производство</option>
              <option value="core">Core</option>
            </Select>
            <Checkbox label="Скрывать архивные" defaultChecked />
          </Card>
        ) },
        { id: "history", label: "История", content: (
          <Card title="История изменений" id="history">
            <Table caption="Изменения">
              <thead><tr><th scope="col">Поле</th><th scope="col">Значение</th></tr></thead>
              <tbody><tr><td>Название</td><td>Командная доска</td></tr></tbody>
            </Table>
          </Card>
        ) },
      ]} />
    </SettingsPage>
  );
}

export const Interactive: Story = {
  render: () => <Example />,
};
