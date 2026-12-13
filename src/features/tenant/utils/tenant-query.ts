/**
 * Enquanto o tenant ativo não está resolvido, as queries por tenant ficam
 * desabilitadas (`enabled: isReady`). O React Query reporta `isLoading: false`
 * para queries desabilitadas, o que faria as telas mostrarem o estado vazio;
 * aqui o carregamento é sinalizado até o tenant ficar pronto.
 *
 * Quando o tenant já está pronto, o resultado original é devolvido intacto,
 * preservando o rastreamento de propriedades do React Query.
 */
export function withTenantReadiness<TResult extends { isLoading: boolean }>(
  query: TResult,
  isTenantReady: boolean,
): TResult {
  if (isTenantReady) return query;
  return { ...query, isLoading: true };
}
