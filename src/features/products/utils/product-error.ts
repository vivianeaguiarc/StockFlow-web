import type { NormalizedApiError } from "@/services/api";

export function getProductErrorMessage(error: NormalizedApiError | null): string {
  if (!error) return "Ocorreu um erro inesperado.";

  if (error.statusCode === 409) {
    return "Já existe um produto com este SKU.";
  }

  if (error.statusCode === 404) {
    return "Produto não encontrado.";
  }

  return error.message || "Não foi possível concluir a operação.";
}
