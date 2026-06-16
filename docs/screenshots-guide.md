# Guia de Screenshots — StockFlow

Este documento define **quais telas capturar**, **como nomear os arquivos** e **o que deve aparecer** em cada imagem para manter consistência no README e no portfólio GitHub.

---

## Estrutura de pastas

```
docs/
├── screenshots/    # Capturas estáticas (PNG ou WebP)
├── gifs/           # Demonstrações animadas
└── assets/         # Logos, banners, ícones auxiliares
```

---

## Convenção de nomenclatura

| Padrão                  | Exemplo                |
| ----------------------- | ---------------------- |
| `{tela}.png`            | `login.png`            |
| `{tela}-dark.png`       | `dashboard-dark.png`   |
| `{tela}-{variante}.png` | `products-filters.png` |

Preferir **PNG** ou **WebP** para screenshots. Resolução recomendada: **1920×1080** (desktop) ou **1440×900** (laptop).

---

## Telas obrigatórias

### 1. Login — `login.png`

| Item                 | Detalhe                                                                                      |
| -------------------- | -------------------------------------------------------------------------------------------- |
| **Rota**             | `/login`                                                                                     |
| **Tema**             | Light (e opcionalmente dark em `login-dark.png`)                                             |
| **Conteúdo visível** | Formulário e-mail/senha, botão de entrar, link para modo demo (se habilitado), `ThemeToggle` |
| **Evitar**           | Credenciais reais digitadas na captura                                                       |

### 2. Dashboard — `dashboard.png`

| Item                 | Detalhe                                                                          |
| -------------------- | -------------------------------------------------------------------------------- |
| **Rota**             | `/dashboard`                                                                     |
| **Conteúdo visível** | Cards de métricas, alertas de estoque baixo, gráficos Recharts, sidebar e header |
| **Dica**             | Usar dados reais da API ou modo demo com dados representativos                   |

### 3. Produtos — `products.png`

| Item                 | Detalhe                                                                                     |
| -------------------- | ------------------------------------------------------------------------------------------- |
| **Rota**             | `/products`                                                                                 |
| **Conteúdo visível** | Tabela paginada, barra de busca, filtros (status, categoria, estoque), botão "Novo produto" |
| **Opcional**         | `products-form.png` — modal de criação/edição aberto                                        |

### 4. Categorias — `categories.png`

| Item                 | Detalhe                                                |
| -------------------- | ------------------------------------------------------ |
| **Rota**             | `/categories`                                          |
| **Conteúdo visível** | Listagem com busca, filtro por status, ações por linha |
| **Opcional**         | `categories-form.png` — dialog de CRUD                 |

### 5. Estoque — `inventory.png`

| Item                 | Detalhe                                                         |
| -------------------- | --------------------------------------------------------------- |
| **Rota**             | `/inventory`                                                    |
| **Conteúdo visível** | Histórico de movimentações, filtros, botão de nova movimentação |
| **Opcional**         | `inventory-form.png` — modal com tipo ENTRY / EXIT / ADJUSTMENT |

### 6. Auditoria — `audit.png`

| Item                 | Detalhe                                                      |
| -------------------- | ------------------------------------------------------------ |
| **Rota**             | `/audit`                                                     |
| **Conteúdo visível** | Tabela de logs, filtros (ação, entidade, período), paginação |
| **Opcional**         | `audit-details.png` — modal de detalhes com metadados        |

### 7. Perfil — `profile.png`

| Item                 | Detalhe                                                                              |
| -------------------- | ------------------------------------------------------------------------------------ |
| **Rota**             | Header → menu do usuário (e `/configuracoes` quando disponível)                      |
| **Conteúdo visível** | Nome/e-mail do usuário autenticado, avatar/iniciais, opção de logout                 |
| **Nota**             | Página completa de perfil ainda em desenvolvimento — capturar o `UserMenu` expandido |

---

## Telas complementares (opcionais)

| Arquivo              | Rota                        | Uso                           |
| -------------------- | --------------------------- | ----------------------------- |
| `dark-mode.png`      | Qualquer tela privada       | Comparar tema escuro          |
| `storybook.png`      | `localhost:6006`            | Documentação do Design System |
| `mobile-sidebar.png` | Dashboard (viewport mobile) | Responsividade                |
| `cookie-consent.png` | `/login` (primeira visita)  | LGPD / consentimento          |

---

## Checklist antes de publicar

- [ ] Sidebar e header visíveis (contexto de app autenticado)
- [ ] Dados fictícios ou anonimizados (sem e-mails/senhas reais)
- [ ] Sem barra de endereço com tokens ou query params sensíveis
- [ ] Imagem nítida, sem cursor do mouse ou menus do SO
- [ ] Tema consistente entre screenshots da mesma sessão
- [ ] Arquivo salvo em `docs/screenshots/` com nome canônico
- [ ] README atualizado — descomentar linha `![...](docs/screenshots/...)`

---

## Como capturar

### Windows

1. Abrir o app em [http://localhost:3000](http://localhost:3000) ou deploy
2. Ajustar zoom do navegador para **100%**
3. Usar **Win + Shift + S** (recorte) ou extensão **GoFullPage** para página inteira
4. Salvar em `docs/screenshots/` conforme tabela acima

### Ferramentas recomendadas

- [ShareX](https://getsharex.com/) — captura e anotação
- [CleanShot X](https://cleanshot.com/) / **Snagit** — recortes profissionais
- DevTools → **Capture screenshot** (nó específico ou full page)

---

## Referências

- Roteiro de demo: [`demo-script.md`](./demo-script.md)
- Checklist para recrutadores: [`recruiter-checklist.md`](./recruiter-checklist.md)
- README principal: [`../README.md`](../README.md)
