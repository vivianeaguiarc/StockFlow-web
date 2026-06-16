import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "storybook/test";

import { Alert } from "@/components/ui/alert";

const meta = {
  title: "UI/Alert",
  component: Alert,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["info", "success", "warning", "error"],
    },
  },
} satisfies Meta<typeof Alert>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Info: Story = {
  args: {
    variant: "info",
    title: "Informação",
    children: "Os dados serão sincronizados com a API em instantes.",
  },
};

export const Success: Story = {
  args: {
    variant: "success",
    title: "Sucesso",
    children: "Produto criado com sucesso.",
  },
};

export const Warning: Story = {
  args: {
    variant: "warning",
    title: "Atenção",
    children: "Alguns produtos estão abaixo do estoque mínimo.",
  },
};

export const Error: Story = {
  args: {
    variant: "error",
    title: "Erro",
    children: "Não foi possível concluir a operação.",
    onDismiss: fn(),
  },
};
