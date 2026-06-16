"use client";

import { SafeErrorMessage } from "@/components/feedback/SafeErrorMessage";
import {
  Button,
  Modal,
  ModalContent,
  ModalDescription,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  ModalTitle,
} from "@/components/ui";
import { useDeleteCategory } from "@/features/categories/hooks/use-delete-category";
import type { Category } from "@/features/categories/types/category";
import { getCategoryErrorMessage } from "@/features/categories/utils/category-error";

export type DeleteCategoryDialogProps = {
  category: Category | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function DeleteCategoryDialog({ category, open, onOpenChange }: DeleteCategoryDialogProps) {
  const { mutate, isPending, error, reset: resetMutation } = useDeleteCategory();

  const handleClose = () => {
    if (isPending) return;
    resetMutation();
    onOpenChange(false);
  };

  const handleConfirm = () => {
    if (!category) return;

    resetMutation();

    mutate(category.id, {
      onSuccess: () => {
        onOpenChange(false);
      },
    });
  };

  return (
    <Modal open={open} onOpenChange={onOpenChange}>
      <ModalOverlay onClose={handleClose} />
      <ModalContent onClose={handleClose}>
        <ModalHeader>
          <ModalTitle>Excluir categoria</ModalTitle>
          <ModalDescription>
            {category
              ? `Tem certeza que deseja excluir "${category.name}"? Produtos vinculados podem ser afetados.`
              : "Selecione uma categoria para excluir."}
          </ModalDescription>
        </ModalHeader>

        <SafeErrorMessage
          error={error}
          title="Não foi possível excluir a categoria"
          resolveMessage={getCategoryErrorMessage}
        />

        <ModalFooter>
          <Button type="button" variant="outline" onClick={handleClose} disabled={isPending}>
            Cancelar
          </Button>
          <Button
            type="button"
            variant="destructive"
            onClick={handleConfirm}
            isLoading={isPending}
            disabled={isPending || !category}
          >
            {isPending ? "Excluindo..." : "Excluir categoria"}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
