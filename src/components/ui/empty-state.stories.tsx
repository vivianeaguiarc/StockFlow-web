import type { Meta, StoryObj } from "@storybook/react";

import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";

const meta = {
  title: "UI/EmptyState",
  component: EmptyState,
  tags: ["autodocs"],
} satisfies Meta<typeof EmptyState>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Nenhum produto cadastrado",
    description: "Cadastre produtos para começar a gerenciar o estoque.",
    action: (
      <Button size="sm" variant="outline">
        Novo produto
      </Button>
    ),
  },
};

export const Compact: Story = {
  args: {
    title: "Sem resultados",
    description: "Ajuste os filtros e tente novamente.",
    compact: true,
  },
};
