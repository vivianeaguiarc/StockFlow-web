/**
 * Tenant usado nas requisições HTTP desta aba.
 *
 * Fica em memória (escopo do módulo) e é atualizado apenas pelo `TenantProvider`,
 * a partir do tenant ativo renderizado na tela. Assim, o cabeçalho `X-Tenant-Id`
 * sempre corresponde ao que o usuário está vendo nesta aba.
 *
 * O `localStorage` continua guardando a preferência para o próximo carregamento,
 * mas não é lido a cada requisição: outra aba que troque de tenant não altera
 * o tenant das requisições desta.
 */
let requestTenantId: string | null = null;

export function getRequestTenantId(): string | null {
  return requestTenantId;
}

export function setRequestTenantId(tenantId: string | null): void {
  requestTenantId = tenantId;
}
