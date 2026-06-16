# Auditoria visual e funcional — StockFlow Web

Relatório pós-deploy para validação de portfólio (recrutadores).

**Data:** junho de 2026  
**Ambiente testado:** `npm run dev` (local) + build de produção  
**URL Vercel:** _substituir pela URL real do projeto no dashboard Vercel_

---

## Resumo executivo

| Área                    | Status                        |
| ----------------------- | ----------------------------- |
| Rotas principais        | ✅ OK (após correções)        |
| Modo demo + dados fake  | ✅ OK                         |
| Dark mode               | ✅ OK (login, privado, legal) |
| Tabelas e gráficos demo | ✅ OK                         |
| Logout                  | ✅ OK                         |
| README link Vercel      | ⚠️ Pendente URL real          |

---

## Checklist por rota

| Rota              | Status | Observações                                            |
| ----------------- | ------ | ------------------------------------------------------ |
| `/login`          | ✅     | Demo button, validação Zod, ThemeToggle                |
| `/register`       | ✅     | Página informativa (cadastro em breve) — **corrigido** |
| `/dashboard`      | ✅     | Métricas demo, gráficos Recharts, alertas              |
| `/products`       | ✅     | 20 produtos demo, filtros, paginação                   |
| `/categories`     | ✅     | 5 categorias demo                                      |
| `/inventory`      | ✅     | 30 movimentações demo                                  |
| `/audit`          | ✅     | 20 logs demo                                           |
| `/profile`        | ✅     | Redireciona para `/configuracoes` — **corrigido**      |
| `/configuracoes`  | ⚠️     | Perfil demo + restante “em desenvolvimento”            |
| `/privacy-policy` | ✅     | LGPD; ThemeToggle — **corrigido**                      |
| `/terms-of-use`   | ✅     | ThemeToggle — **corrigido**                            |
| `/relatorios`     | ⚠️     | Placeholder Coming Soon                                |

---

## Checklist técnico (15 itens)

| #   | Item                          | Resultado                                     |
| --- | ----------------------------- | --------------------------------------------- |
| 1   | Rotas carregam sem erro       | ✅ (exceto API real em cold start — use demo) |
| 2   | Layout responsivo             | ✅ Sidebar desktop; drawer mobile             |
| 3   | Dark Mode em todas as páginas | ✅ Após ThemeToggle em páginas legais         |
| 4   | Modo demo visível             | ✅ Badge “Demo Mode” + botão login            |
| 5   | Tabelas com dados demo        | ✅                                            |
| 6   | Gráficos com dados demo       | ✅                                            |
| 7   | Botões principais visíveis    | ✅                                            |
| 8   | Validação em formulários      | ✅ Login, produtos, categorias, estoque       |
| 9   | Estados empty/loading/error   | ✅ DataTable + EmptyState                     |
| 10  | Links do menu                 | ✅                                            |
| 11  | Logout                        | ✅ Sidebar / menu mobile                      |
| 12  | README link Vercel            | ⚠️ Placeholder — atualizar manualmente        |
| 13  | Textos e alinhamentos         | ✅ Ajustes aplicados                          |
| 14  | Regras de negócio             | ✅ Não alteradas                              |
| 15  | Integração API real           | ✅ Preservada                                 |

---

## Correções aplicadas nesta auditoria

1. **ThemeScript** — separado em Server Component (`theme-script.tsx`) para eliminar erro no overlay do Next.js dev
2. **`/register`** — página pública com orientação para modo demo
3. **`/profile`** — redirect para `/configuracoes`
4. **Perfil demo** — card em Configurações (`DemoProfileCard`)
5. **Páginas legais** — ThemeToggle em `PublicLegalShell`
6. **UserMenu sidebar** — exibe role (Admin) no rodapé
7. **Login** — copy atualizado mencionando auditoria

---

## Pendências maiores

| Prioridade | Item                                                    |
| ---------- | ------------------------------------------------------- |
| Alta       | Inserir **URL Vercel real** no README (`## Live Demo`)  |
| Alta       | Confirmar **CORS** no backend para domínio Vercel       |
| Média      | **CRUD demo in-memory** (mutations ainda chamam API)    |
| Média      | Página **Configurações** completa (senha, preferências) |
| Média      | **Relatórios** (`/relatorios`)                          |
| Baixa      | Screenshots/GIFs no README                              |
| Baixa      | Deploy Storybook hospedado                              |
| Baixa      | RBAC visual na auditoria                                |

---

## Como validar na Vercel

1. Abra `/login` → **Entrar em modo demo**
2. Confirme badge **Demo Mode** no header
3. Navegue: Dashboard → Produtos → Categorias → Estoque → Auditoria
4. Teste **Dark Mode** (toggle no header)
5. **Sair** no rodapé da sidebar
6. Abra `/privacy-policy` e `/terms-of-use`

**Variáveis obrigatórias na Vercel:**

```env
NEXT_PUBLIC_ENABLE_DEMO_AUTH=true
NEXT_PUBLIC_API_URL=https://stockflow-api-l4x4.onrender.com/api
```
