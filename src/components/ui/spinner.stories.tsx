import type { Meta, StoryObj } from "@storybook/react";

import { Spinner } from "@/components/ui/spinner";

const meta = {
  title: "UI/Spinner",
  component: Spinner,
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
  },
} satisfies Meta<typeof Spinner>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Medium: Story = {
  args: {
    size: "md",
    label: "Carregando",
  },
};

export const Small: Story = {
  args: {
    size: "sm",
    label: "Atualizando",
  },
};

export const Large: Story = {
  args: {
    size: "lg",
    label: "Processando",
  },
};
