import { redirect } from "@/i18n/routing";

/** Alias `/profile` → configurações (perfil em evolução). */
export default async function ProfilePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  redirect({ href: "/configuracoes", locale });
}
