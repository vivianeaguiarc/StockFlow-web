import type { Meta, StoryObj } from "@storybook/react";

import { ThemeToggle } from "@/components/layout/ThemeToggle";

const meta = {
  title: "Layout/ThemeToggle",
  component: ThemeToggle,
  tags: ["autodocs"],
} satisfies Meta<typeof ThemeToggle>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
