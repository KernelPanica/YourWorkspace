import type { Meta, StoryObj } from "@storybook/react-vite";
import { SearchableList } from "../examples/searchable-list";
const meta = {
  title: "Patterns/Collection",
  component: SearchableList,
} satisfies Meta<typeof SearchableList>;
export default meta;
export const SearchAndPages: StoryObj<typeof meta> = {};
