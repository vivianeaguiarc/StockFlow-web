import type { Metadata } from "next";

import { PublicLegalShell } from "@/components/layout/PublicFooterLinks";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui";

export const metadata: Metadata = {
  title: "Termos de Uso | StockFlow",
  description: "Termos de uso da plataforma StockFlow.",
};

export default function TermsOfUsePage() {
  return (
    <PublicLegalShell>
      <article className="flex flex-col gap-8">
        <header className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">Termos de Uso</h1>
          <p className="text-sm text-muted-foreground">Última atualização: junho de 2026</p>
        </header>

        <Card>
          <CardHeader>
            <CardTitle>Uso da plataforma</CardTitle>
            <CardDescription>
              Ao acessar o StockFlow, você concorda com estes termos e com a Política de
              Privacidade.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-6 text-sm leading-relaxed text-muted-foreground">
            <section>
              <h2 className="font-semibold text-foreground">1. Acesso autorizado</h2>
              <p className="mt-2">
                O sistema é destinado a usuários autorizados pela organização operadora. Credenciais
                são pessoais e intransferíveis.
              </p>
            </section>

            <section>
              <h2 className="font-semibold text-foreground">2. Responsabilidades do usuário</h2>
              <p className="mt-2">
                Você deve manter sua senha em sigilo, utilizar apenas dados verdadeiros nas
                operações de estoque e notificar incidentes de segurança ao administrador.
              </p>
            </section>

            <section>
              <h2 className="font-semibold text-foreground">3. Disponibilidade</h2>
              <p className="mt-2">
                Buscamos alta disponibilidade, mas interrupções podem ocorrer por manutenção,
                atualizações ou fatores externos. Não nos responsabilizamos por perdas decorrentes
                de indisponibilidade temporária.
              </p>
            </section>

            <section>
              <h2 className="font-semibold text-foreground">4. Propriedade dos dados</h2>
              <p className="mt-2">
                Os dados operacionais inseridos pertencem à organização contratante, que define
                regras internas de governança e retenção.
              </p>
            </section>

            <section>
              <h2 className="font-semibold text-foreground">5. Alterações</h2>
              <p className="mt-2">
                Estes termos podem ser atualizados. Alterações relevantes serão refletidas nesta
                página com nova data de revisão.
              </p>
            </section>
          </CardContent>
        </Card>
      </article>
    </PublicLegalShell>
  );
}
