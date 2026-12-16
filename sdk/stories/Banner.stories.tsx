import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Banner, Button, type BannerTone } from "@yourworkspace/ui";

const meta = { title: "Basic GUI/Banner", component: Banner } satisfies Meta<typeof Banner>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Tones: Story = {
  args: { title: "Notice" },
  render: () => <div style={{ display: "grid", gap: 16, padding: 16 }}>
    {(["light", "dark"] as const).map((theme) => <div key={theme} data-yws-theme={theme} style={{ display: "grid", gap: 16, padding: 16, background: "var(--yws-color-surface)" }}>
      {(["neutral", "info", "success", "warning", "error", "tip"] as BannerTone[]).map((tone) => <Banner key={tone} tone={tone} title={`${theme}: ${tone}`} description="Changes are saved automatically. You can review the latest activity at any time." actions={<Button variant="secondary" size="sm">View activity</Button>} />)}
    </div>)}
  </div>,
};

function DismissibleExample() {
  const [visible, setVisible] = useState(true);
  const [attempts, setAttempts] = useState(0);
  return <div style={{ padding: 16 }}>
    {visible ? <Banner tone="error" title="Could not save changes" description={`Retry attempts: ${attempts}`} onDismiss={() => setVisible(false)} dismissLabel="Dismiss error" actions={<><Button onClick={() => setAttempts((value) => value + 1)}>Retry</Button><Button variant="secondary" onClick={() => setVisible(false)}>Cancel</Button></>} /> : <Button onClick={() => setVisible(true)}>Show banner</Button>}
  </div>;
}
export const Dismissible: Story = {
  args: { title: "Could not save changes" },
  render: () => <DismissibleExample />,
};

export const CustomColor: Story = {
  args: { title: "Changes saved", description: "Your changes are available to the team.", color: "#565449", tone: "success" },
  argTypes: { color: { control: "text" } },
  render: (args) => <div style={{ display: "grid", gap: 16 }}>
    {(["light", "dark"] as const).map(theme => <div key={theme} data-yws-theme={theme}>
      <Banner {...args} onDismiss={() => {}} actions={<><Button>Open</Button><Button variant="secondary">Details</Button></>} />
    </div>)}
  </div>,
};
