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
import { CategoryForm } from "@/features/categories/components/CategoryForm";
import { useCreateCategory } from "@/features/categories/hooks/use-create-category";
import {
  type CategoryFormValues,
  formValuesToCreatePayload,
} from "@/features/categories/schemas/category-schema";
import { getCategoryErrorMessage } from "@/features/categories/utils/category-error";

const FORM_ID = "create-category-form";

export type CreateCategoryDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function CreateCategoryDialog({ open, onOpenChange }: CreateCategoryDialogProps) {
  const { mutate, isPending, error, reset: resetMutation } = useCreateCategory();

  const handleClose = () => {
    if (isPending) return;
    resetMutation();
    onOpenChange(false);
  };

  const handleSubmit = (values: CategoryFormValues) => {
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
      <ModalContent onClose={handleClose}>
        <ModalHeader>
          <ModalTitle>Nova categoria</ModalTitle>
          <ModalDescription>
            Cadastre uma categoria para organizar os produtos do catálogo.
          </ModalDescription>
        </ModalHeader>

        <SafeErrorMessage
          error={error}
          title="Não foi possível criar a categoria"
          className="mb-4"
          resolveMessage={getCategoryErrorMessage}
        />

        <CategoryForm
          formId={FORM_ID}
          isSubmitting={isPending}
          showStatus={false}
          onSubmit={handleSubmit}
        />

        <ModalFooter>
          <Button type="button" variant="outline" onClick={handleClose} disabled={isPending}>
            Cancelar
          </Button>
          <Button type="submit" form={FORM_ID} isLoading={isPending} disabled={isPending}>
            {isPending ? "Salvando..." : "Criar categoria"}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
