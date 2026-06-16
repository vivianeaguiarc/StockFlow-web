"use client";

import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { fn } from "storybook/test";

import { Button } from "@/components/ui/button";
import {
  Modal,
  ModalContent,
  ModalDescription,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  ModalTitle,
} from "@/components/ui/modal";

function ModalDemo() {
  const [open, setOpen] = useState(true);

  return (
    <>
      <Button type="button" onClick={() => setOpen(true)}>
        Abrir modal
      </Button>
      <Modal open={open} onOpenChange={setOpen}>
        <ModalOverlay onClose={() => setOpen(false)} />
        <ModalContent onClose={() => setOpen(false)}>
          <ModalHeader>
            <ModalTitle>Confirmar exclusão</ModalTitle>
            <ModalDescription>
              Esta ação não pode ser desfeita. O produto será removido permanentemente.
            </ModalDescription>
          </ModalHeader>
          <ModalFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button variant="destructive" onClick={() => setOpen(false)}>
              Excluir
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
}

const meta = {
  title: "UI/Modal",
  component: ModalDemo,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof ModalDemo>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => <ModalDemo />,
};

export const Closed: Story = {
  render: () => (
    <Modal open={false} onOpenChange={fn()}>
      <ModalOverlay />
      <ModalContent>
        <ModalTitle>Modal fechado</ModalTitle>
      </ModalContent>
    </Modal>
  ),
};
