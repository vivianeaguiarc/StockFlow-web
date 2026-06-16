import type { Meta, StoryObj } from "@storybook/react";

import { Badge } from "@/components/ui/badge";

const meta = {
  title: "UI/Badge",
  component: Badge,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "secondary", "success", "warning", "danger", "info", "outline"],
    },
  },
} satisfies Meta<typeof Badge>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: "Ativo",
    variant: "default",
    dot: true,
  },
};

export const Success: Story = {
  args: {
    children: "Em estoque",
    variant: "success",
    dot: true,
  },
};

export const Warning: Story = {
  args: {
    children: "Estoque baixo",
    variant: "warning",
    dot: true,
  },
};

export const Danger: Story = {
  args: {
    children: "Sem estoque",
    variant: "danger",
    dot: true,
  },
};
