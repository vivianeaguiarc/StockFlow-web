/**
 * Escopo das notificações desta aba: de quem são (usuário), de qual empresa
 * (tenant), em que idioma e se a sessão é demo.
 *
 * Fica em memória e é sincronizado pela árvore React (`NotificationScopeSync`),
 * porque parte de quem grava notificações roda fora dela ou acima do
 * `TenantProvider` (eventos de realtime, callbacks de mutation). Sem escopo,
 * ou seja, sem sessão, nada é lido nem gravado.
 */
export type NotificationScope = {
  userId: string;
  tenantId: string | null;
  locale: string;
  isDemo: boolean;
};

let currentScope: NotificationScope | null = null;

export function getNotificationScope(): NotificationScope | null {
  return currentScope;
}

export function setNotificationScope(scope: NotificationScope | null): void {
  currentScope = scope;
}
