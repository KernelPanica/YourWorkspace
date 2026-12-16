import type { Meta, StoryObj } from "@storybook/react-vite";
import { Breadcrumbs } from "@yourworkspace/ui";
import { BreadcrumbsExample } from "../examples/breadcrumbs.js";
const meta = {
  title: "Patterns/Breadcrumbs",
  component: Breadcrumbs,
} satisfies Meta<typeof Breadcrumbs>;
export default meta;
export const NativeAndClientLinks: StoryObj<typeof meta> = {
  render: () => <BreadcrumbsExample />,
};
