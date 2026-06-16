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
import { useDeleteProduct } from "@/features/products/hooks/use-delete-product";
import type { Product } from "@/features/products/types/product";
import { getProductErrorMessage } from "@/features/products/utils/product-error";

export type DeleteProductDialogProps = {
  product: Product | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function DeleteProductDialog({ product, open, onOpenChange }: DeleteProductDialogProps) {
  const { mutate, isPending, error, reset: resetMutation } = useDeleteProduct();

  const handleClose = () => {
    if (isPending) return;
    resetMutation();
    onOpenChange(false);
  };

  const handleConfirm = () => {
    if (!product) return;

    resetMutation();

    mutate(product.id, {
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
          <ModalTitle>Excluir produto</ModalTitle>
          <ModalDescription>
            {product
              ? `Tem certeza que deseja excluir "${product.name}"? Esta ação não pode ser desfeita.`
              : "Selecione um produto para excluir."}
          </ModalDescription>
        </ModalHeader>

        <SafeErrorMessage
          error={error}
          title="Não foi possível excluir o produto"
          resolveMessage={getProductErrorMessage}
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
            disabled={isPending || !product}
          >
            {isPending ? "Excluindo..." : "Excluir produto"}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
