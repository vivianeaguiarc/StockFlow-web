import { stripLocalePrefix } from "@/i18n/locale-path";

export const DEFAULT_POST_LOGIN_PATH = "/dashboard";

/**
 * Destino depois do login, a partir do parâmetro `redirect`. Devolve sempre um
 * caminho interno sem idioma, pronto para o `router.replace` do next-intl.
 *
 * Recusa (e usa o dashboard) quando o valor poderia sair do site:
 * `//host` e `/\host` são lidos pelo navegador como endereço de outro domínio.
 * Também evita voltar para o próprio login.
 */
export function resolvePostLoginPath(redirect: string | null | undefined): string {
  if (!redirect || !redirect.startsWith("/")) return DEFAULT_POST_LOGIN_PATH;
  if (redirect.startsWith("//") || redirect.startsWith("/\\")) return DEFAULT_POST_LOGIN_PATH;
  // Caracteres de controle (\t, \n...) são descartados pelo navegador ao ler a URL
  // e podem transformar "/\t/host" em "//host".
  if (/[\u0000-\u001f\u007f]/.test(redirect)) return DEFAULT_POST_LOGIN_PATH;

  const path = stripLocalePrefix(redirect);

  if (path === "/login" || path.startsWith("/login/") || path.startsWith("/login?")) {
    return DEFAULT_POST_LOGIN_PATH;
  }

  return path;
}
