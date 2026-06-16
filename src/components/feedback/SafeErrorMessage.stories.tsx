import type { Meta, StoryObj } from "@storybook/react";

import { SafeErrorMessage } from "@/components/feedback/SafeErrorMessage";

const meta = {
  title: "Feedback/SafeErrorMessage",
  component: SafeErrorMessage,
  tags: ["autodocs"],
} satisfies Meta<typeof SafeErrorMessage>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    error: { message: "Não foi possível concluir a ação." },
    title: "Erro ao salvar",
  },
};

export const Compact: Story = {
  args: {
    error: { message: "Credenciais inválidas." },
    compact: true,
  },
};

export const WithResolver: Story = {
  args: {
    error: { message: "raw internal", statusCode: 409 },
    title: "Conflito",
    resolveMessage: () => "Já existe um produto com este SKU.",
  },
};

export const HiddenWhenEmpty: Story = {
  args: {
    error: null,
  },
};
