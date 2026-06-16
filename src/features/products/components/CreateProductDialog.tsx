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
import { ProductForm } from "@/features/products/components/ProductForm";
import { useCreateProduct } from "@/features/products/hooks/use-create-product";
import {
  formValuesToCreatePayload,
  type ProductFormValues,
} from "@/features/products/schemas/product-schema";
import { getProductErrorMessage } from "@/features/products/utils/product-error";

const FORM_ID = "create-product-form";

export type CreateProductDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function CreateProductDialog({ open, onOpenChange }: CreateProductDialogProps) {
  const { mutate, isPending, error, reset: resetMutation } = useCreateProduct();

  const handleClose = () => {
    if (isPending) return;
    resetMutation();
    onOpenChange(false);
  };

  const handleSubmit = (values: ProductFormValues) => {
    resetMutation();

    mutate(formValuesToCreatePayload(values), {
      onSuccess: () => {
        onOpenChange(false);
      },
    });
  };

  return (
    <Modal open={open} onOpenChange={onOpenChange}>
      <ModalOverlay onClose={handleClose} />
      <ModalContent className="max-w-2xl" onClose={handleClose}>
        <ModalHeader>
          <ModalTitle>Novo produto</ModalTitle>
          <ModalDescription>
            Preencha os dados para cadastrar um novo item no catálogo.
          </ModalDescription>
        </ModalHeader>

        <SafeErrorMessage
          error={error}
          title="Não foi possível criar o produto"
          className="mb-4"
          resolveMessage={getProductErrorMessage}
        />

        <ProductForm formId={FORM_ID} isSubmitting={isPending} onSubmit={handleSubmit} />

        <ModalFooter>
          <Button type="button" variant="outline" onClick={handleClose} disabled={isPending}>
            Cancelar
          </Button>
          <Button type="submit" form={FORM_ID} isLoading={isPending} disabled={isPending}>
            {isPending ? "Salvando..." : "Criar produto"}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
