import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge, Button, Card, Checkbox, TextField } from "@yourworkspace/ui";

const meta = { title: "Basic GUI/Palette" } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Reference: Story = {
  render: () => <div style={{ display: "grid", gap: 24 }}>
    {(["light", "dark"] as const).map(theme => <section key={theme} data-yws-theme={theme} style={{ padding: 24, color: "var(--yws-color-text)", background: "var(--yws-color-surface)", fontFamily: "var(--yws-font-sans)" }}>
      <h2>{theme === "light" ? "Light" : "Dark"} · Рабочее пространство</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 24 }}>
        {(["ink", "olive", "sand", "cream"] as const).map((name, index) => <div key={name} style={{ padding: 16, minWidth: 96, border: "1px solid var(--yws-color-border-strong)", background: `var(--yws-brand-${name})`, color: index < 2 ? "var(--yws-brand-cream)" : "var(--yws-brand-ink)" }}>{name}</div>)}
      </div>
      <Card title="Shared controls">
        <TextField label="Название · Title" defaultValue="Проект Workspace" />
        <Checkbox label="Готово · Ready" defaultChecked />
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
          <Button>Сохранить · Save</Button><Button variant="secondary">Отмена · Cancel</Button>
          <Badge tone="success">Готово</Badge><Badge tone="warning">Внимание</Badge><Badge tone="danger">Ошибка</Badge>
        </div>
      </Card>
    </section>)}
  </div>,
};
