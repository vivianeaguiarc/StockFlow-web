import type { Meta, StoryObj } from "@storybook/react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const meta = {
  title: "UI/Card",
  component: Card,
  tags: ["autodocs"],
} satisfies Meta<typeof Card>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Card padding="md" className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Resumo do estoque</CardTitle>
        <CardDescription>Visão consolidada dos produtos cadastrados.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">128 produtos ativos no catálogo.</p>
      </CardContent>
      <CardFooter>
        <Button size="sm">Ver produtos</Button>
      </CardFooter>
    </Card>
  ),
};

export const Elevated: Story = {
  render: () => (
    <Card padding="lg" elevated className="w-full max-w-md">
      <CardTitle>Card elevado</CardTitle>
      <CardDescription className="mt-2">Usado em destaques e modais.</CardDescription>
    </Card>
  ),
};
