import type { NormalizedApiError } from "@/services/api";

export function getCategoryErrorMessage(error: NormalizedApiError | null): string {
  if (!error) return "Ocorreu um erro inesperado.";

  if (error.statusCode === 409) {
    return "Já existe uma categoria com este nome.";
  }

  if (error.statusCode === 404) {
    return "Categoria não encontrada.";
  }

  if (error.statusCode === 400) {
    return error.message || "Não é possível excluir uma categoria com produtos vinculados.";
  }

  return error.message || "Não foi possível concluir a operação.";
}
