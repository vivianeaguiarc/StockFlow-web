import { redirect } from "next/navigation";

/** Alias `/profile` → configurações (perfil em evolução). */
export default function ProfilePage() {
  redirect("/configuracoes");
}
