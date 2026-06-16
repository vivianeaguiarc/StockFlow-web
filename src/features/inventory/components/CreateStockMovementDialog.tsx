"use client";

import {
  Alert,
  Button,
  Modal,
  ModalContent,
  ModalDescription,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  ModalTitle,
} from "@/components/ui";
import { StockMovementForm } from "@/features/inventory/components/StockMovementForm";
import { useCreateStockMovement } from "@/features/inventory/hooks/use-create-stock-movement";
import {
  formValuesToCreatePayload,
  type StockMovementFormValues,
} from "@/features/inventory/schemas/stock-movement-schema";
import { getStockMovementErrorMessage } from "@/features/inventory/utils/stock-movement-error";

const FORM_ID = "create-stock-movement-form";

export type CreateStockMovementDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function CreateStockMovementDialog({ open, onOpenChange }: CreateStockMovementDialogProps) {
  const { mutate, isPending, error, reset: resetMutation } = useCreateStockMovement();

  const handleClose = () => {
    if (isPending) return;
    resetMutation();
    onOpenChange(false);
  };

  const handleSubmit = (values: StockMovementFormValues) => {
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
          <ModalTitle>Nova movimentação</ModalTitle>
          <ModalDescription>
            Registre entrada, saída ou ajuste de estoque para um produto do catálogo.
          </ModalDescription>
        </ModalHeader>

        {error ? (
          <Alert variant="error" title="Não foi possível registrar a movimentação" className="mb-4">
            {getStockMovementErrorMessage(error)}
          </Alert>
        ) : null}

        <StockMovementForm formId={FORM_ID} isSubmitting={isPending} onSubmit={handleSubmit} />

        <ModalFooter>
          <Button type="button" variant="outline" onClick={handleClose} disabled={isPending}>
            Cancelar
          </Button>
          <Button type="submit" form={FORM_ID} isLoading={isPending} disabled={isPending}>
            {isPending ? "Registrando..." : "Registrar movimentação"}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
