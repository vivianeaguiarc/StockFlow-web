import { ComingSoonPage } from "@/components/layout/ComingSoonPage";
import { DemoProfileCard } from "@/features/settings/components/DemoProfileCard";

export default function ConfiguracoesPage() {
  return (
    <div className="flex flex-col gap-6">
      <DemoProfileCard />
      <ComingSoonPage
        eyebrow="Administração"
        title="Configurações"
        description="Gerencie preferências da conta, alteração de senha e parâmetros do sistema."
      />
    </div>
  );
}
