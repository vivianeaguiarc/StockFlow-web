import type { NormalizedApiError } from "@/services/api";

export function getStockMovementErrorMessage(error: NormalizedApiError | null): string {
  if (!error) return "Ocorreu um erro inesperado.";

  if (error.statusCode === 400) {
    return (
      error.message || "Não foi possível registrar a movimentação. Verifique os dados informados."
    );
  }

  if (error.statusCode === 404) {
    return "Produto não encontrado.";
  }

  if (error.statusCode === 409) {
    return error.message || "Estoque insuficiente para concluir a movimentação.";
  }

  return error.message || "Não foi possível concluir a operação.";
}
