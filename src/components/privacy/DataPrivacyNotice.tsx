import Link from "next/link";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui";
import { cn } from "@/utils/cn";

export type DataPrivacyNoticeProps = {
  className?: string;
  compact?: boolean;
};

export function DataPrivacyNotice({ className, compact = false }: DataPrivacyNoticeProps) {
  if (compact) {
    return (
      <aside
        className={cn(
          "rounded-lg border border-border/70 bg-muted/20 p-4 text-sm leading-relaxed text-muted-foreground",
          className,
        )}
      >
        <p className="font-medium text-foreground">Tratamento de dados (LGPD)</p>
        <p className="mt-2">
          Coletamos apenas os dados necessários para autenticação e operação do sistema (e-mail,
          nome quando informado e dados de estoque). Não vendemos informações pessoais. Saiba mais
          na{" "}
          <Link
            href="/privacy-policy"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            Política de Privacidade
          </Link>
          .
        </p>
      </aside>
    );
  }

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Como tratamos seus dados</CardTitle>
        <CardDescription>
          Transparência alinhada à Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018).
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-6 text-sm leading-relaxed text-muted-foreground">
        <section>
          <h3 className="font-semibold text-foreground">Dados utilizados</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>E-mail e senha para autenticação</li>
            <li>Nome do usuário, quando fornecido pelo backend</li>
            <li>Dados operacionais de produtos, categorias e movimentações de estoque</li>
            <li>Preferências locais (ex.: consentimento de cookies)</li>
          </ul>
        </section>

        <section>
          <h3 className="font-semibold text-foreground">Finalidade</h3>
          <p className="mt-2">
            Os dados são utilizados exclusivamente para permitir acesso seguro ao painel, registrar
            operações de estoque e exibir informações administrativas ao usuário autorizado.
          </p>
        </section>

        <section>
          <h3 className="font-semibold text-foreground">Segurança</h3>
          <p className="mt-2">
            A comunicação com a API utiliza HTTPS em produção. Tokens de sessão são armazenados
            localmente no navegador e removidos no logout ou quando a sessão expira. Mensagens de
            erro são sanitizadas para não expor detalhes internos do servidor.
          </p>
        </section>

        <section>
          <h3 className="font-semibold text-foreground">Seus direitos</h3>
          <p className="mt-2">
            Você pode solicitar informações, correção ou exclusão de dados pessoais conforme a LGPD,
            entrando em contato com o responsável pelo tratamento indicado na{" "}
            <Link
              href="/privacy-policy"
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              Política de Privacidade
            </Link>
            .
          </p>
        </section>
      </CardContent>
    </Card>
  );
}
