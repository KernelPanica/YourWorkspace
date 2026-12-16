import type { Meta, StoryObj } from "@storybook/react-vite";
import { ConfirmAction } from "@yourworkspace/ui";
import { ConfirmActionExample } from "../examples/confirm-action.js";
const meta = {
  title: "Patterns/Confirm action",
  component: ConfirmAction,
} satisfies Meta<typeof ConfirmAction>;
export default meta;
export const RetryAndFocus: StoryObj<typeof meta> = {
  render: () => <ConfirmActionExample />,
};
