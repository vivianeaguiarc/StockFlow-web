"use client";

import { useMemo } from "react";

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
import { useUpdateCategory } from "@/features/categories/hooks/use-update-category";
import {
  type CategoryFormValues,
  categoryToFormValues,
  formValuesToCreatePayload,
} from "@/features/categories/schemas/category-schema";
import type { Category } from "@/features/categories/types/category";
import { getCategoryErrorMessage } from "@/features/categories/utils/category-error";

const FORM_ID = "edit-category-form";

export type EditCategoryDialogProps = {
  category: Category | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function EditCategoryDialog({ category, open, onOpenChange }: EditCategoryDialogProps) {
  const { mutate, isPending, error, reset: resetMutation } = useUpdateCategory();

  const initialData = useMemo(
    () => (category ? categoryToFormValues(category) : undefined),
    [category],
  );

  const handleClose = () => {
    if (isPending) return;
    resetMutation();
    onOpenChange(false);
  };

  const handleSubmit = (values: CategoryFormValues) => {
    if (!category) return;

    resetMutation();

    mutate(
      {
        id: category.id,
        payload: formValuesToCreatePayload(values),
      },
      {
        onSuccess: () => {
          onOpenChange(false);
        },
      },
    );
  };

  return (
    <Modal open={open} onOpenChange={onOpenChange}>
      <ModalOverlay onClose={handleClose} />
      <ModalContent onClose={handleClose}>
        <ModalHeader>
          <ModalTitle>Editar categoria</ModalTitle>
          <ModalDescription>
            {category
              ? `Atualize as informações de "${category.name}".`
              : "Selecione uma categoria para editar."}
          </ModalDescription>
        </ModalHeader>

        <SafeErrorMessage
          error={error}
          title="Não foi possível salvar a categoria"
          className="mb-4"
          resolveMessage={getCategoryErrorMessage}
        />

        {category ? (
          <CategoryForm
            key={category.id}
            formId={FORM_ID}
            initialData={initialData}
            isSubmitting={isPending}
            onSubmit={handleSubmit}
          />
        ) : null}

        <ModalFooter>
          <Button type="button" variant="outline" onClick={handleClose} disabled={isPending}>
            Cancelar
          </Button>
          <Button
            type="submit"
            form={FORM_ID}
            isLoading={isPending}
            disabled={isPending || !category}
          >
            {isPending ? "Salvando..." : "Salvar alterações"}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
