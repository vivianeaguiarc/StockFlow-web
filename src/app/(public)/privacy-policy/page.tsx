import type { Metadata } from "next";

import { PublicLegalShell } from "@/components/layout/PublicFooterLinks";
import { DataPrivacyNotice } from "@/components/privacy/DataPrivacyNotice";

export const metadata: Metadata = {
  title: "Política de Privacidade | StockFlow",
  description: "Como o StockFlow trata dados pessoais em conformidade com a LGPD.",
};

export default function PrivacyPolicyPage() {
  return (
    <PublicLegalShell>
      <article className="flex flex-col gap-8">
        <header className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">
            Política de Privacidade
          </h1>
          <p className="text-sm text-muted-foreground">Última atualização: junho de 2026</p>
        </header>

        <DataPrivacyNotice />

        <section className="prose prose-sm max-w-none text-muted-foreground">
          <h2 className="text-lg font-semibold text-foreground">1. Controlador</h2>
          <p>
            O StockFlow é uma aplicação administrativa de gestão de estoque. O controlador dos dados
            é a organização que opera a instância do sistema e define quem pode acessá-lo.
          </p>

          <h2 className="mt-6 text-lg font-semibold text-foreground">2. Dados coletados</h2>
          <p>Coletamos somente o necessário para operação do serviço:</p>
          <ul className="list-disc pl-5">
            <li>Dados de autenticação (e-mail e senha)</li>
            <li>Identificação do usuário (nome, quando disponível)</li>
            <li>Dados operacionais inseridos no sistema (produtos, categorias, movimentações)</li>
            <li>Preferências locais de consentimento de cookies</li>
          </ul>

          <h2 className="mt-6 text-lg font-semibold text-foreground">3. Bases legais (LGPD)</h2>
          <p>
            O tratamento ocorre com base na execução de contrato ou procedimentos preliminares (art.
            7º, V), legítimo interesse para segurança da aplicação (art. 7º, IX) e consentimento
            quando aplicável a cookies opcionais futuros (art. 7º, I).
          </p>

          <h2 className="mt-6 text-lg font-semibold text-foreground">4. Compartilhamento</h2>
          <p>
            Não comercializamos dados pessoais. Informações podem ser processadas pelo backend/API
            contratado para operação do sistema, sempre com medidas de segurança compatíveis.
          </p>

          <h2 className="mt-6 text-lg font-semibold text-foreground">5. Retenção e segurança</h2>
          <p>
            Tokens de sessão são armazenados localmente no navegador e removidos no logout ou
            expiração. Mensagens de erro são sanitizadas para não expor detalhes internos. Dados
            operacionais seguem a política de retenção definida pela organização operadora.
          </p>

          <h2 className="mt-6 text-lg font-semibold text-foreground">6. Direitos do titular</h2>
          <p>
            Você pode solicitar confirmação de tratamento, acesso, correção, anonimização,
            portabilidade, eliminação e informações sobre compartilhamento, conforme art. 18 da
            LGPD.
          </p>

          <h2 className="mt-6 text-lg font-semibold text-foreground">7. Contato</h2>
          <p>
            Para exercer seus direitos, entre em contato com o administrador responsável pela
            instância do StockFlow utilizada pela sua organização.
          </p>
        </section>
      </article>
    </PublicLegalShell>
  );
}
