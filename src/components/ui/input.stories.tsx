import type { Meta, StoryObj } from "@storybook/react";

import { Input } from "@/components/ui/input";

const meta = {
  title: "UI/Input",
  component: Input,
  tags: ["autodocs"],
  argTypes: {
    inputSize: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
  },
} satisfies Meta<typeof Input>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    placeholder: "Digite aqui...",
    "aria-label": "Campo de texto",
  },
};

export const WithError: Story = {
  args: {
    placeholder: "E-mail inválido",
    hasError: true,
    "aria-label": "E-mail",
  },
};

export const Disabled: Story = {
  args: {
    placeholder: "Campo desabilitado",
    disabled: true,
    "aria-label": "Campo desabilitado",
  },
};
