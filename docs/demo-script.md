# Roteiro de Demonstração — StockFlow

Roteiro passo a passo para gravar GIFs, capturar screenshots ou apresentar o sistema ao vivo (entrevistas, portfólio, LinkedIn).

**Duração estimada:** 8–12 minutos (completo) · 3–5 minutos (versão resumida)

**Pré-requisitos:**

```bash
npm run dev          # Frontend em http://localhost:3000
npm run storybook    # Opcional — Design System em http://localhost:6006
```

Configure `.env.local` com `NEXT_PUBLIC_API_URL` apontando para a API Render ou local. Para apresentação sem backend, use `NEXT_PUBLIC_ENABLE_DEMO_AUTH=true`.

---

## 1. Login

**Objetivo:** Mostrar autenticação e primeira impressão da UI.

1. Acesse `/login`
2. Destaque o layout limpo, `ThemeToggle` e banner de cookies (se aparecer)
3. **Opção A — API real:** informe e-mail/senha válidos e clique em **Entrar**
4. **Opção B — Demo:** clique em **Entrar em modo demo**
5. Confirme redirecionamento para `/dashboard`

**Frase sugerida:** _"O StockFlow utiliza JWT com rotas protegidas e oferece modo demo para explorar a interface sem backend."_

---

## 2. Dashboard

**Objetivo:** Demonstrar visão operacional e analytics.

1. Apresente os **cards de métricas** (produtos, categorias, movimentações)
2. Role até **alertas de estoque baixo**
3. Mostre os **gráficos Recharts** (estoque por categoria, movimentações, produtos críticos)
4. Aponte a **sidebar** com navegação principal

**Frase sugerida:** _"O dashboard agrega dados da API com React Query e exibe alertas operacionais em tempo real."_

---

## 3. Produtos

**Objetivo:** CRUD completo e filtros avançados.

1. Navegue para `/products`
2. Use a **busca** e aplique um **filtro** (status ou categoria)
3. Clique em **Novo produto**, preencha o formulário (Zod) e salve
4. Edite um produto existente
5. Mostre toast de sucesso e linha atualizada na tabela
6. _(Opcional)_ Exclua um produto de teste

**Frase sugerida:** _"Produtos suportam paginação server-side, filtros sincronizados com URL e validação com React Hook Form + Zod."_

---

## 4. Categorias

**Objetivo:** Gestão de taxonomia do catálogo.

1. Acesse `/categories`
2. Crie uma categoria (nome, descrição, status)
3. Edite o registro recém-criado
4. Filtre por status **ativa/inativa**

**Frase sugerida:** _"Categorias alimentam o select de produtos e mantêm o catálogo organizado."_

---

## 5. Estoque

**Objetivo:** Movimentações e impacto no saldo.

1. Vá para `/inventory`
2. Abra **Nova movimentação**
3. Registre uma **entrada** (`ENTRY`) e confirme toast + histórico
4. Registre uma **saída** (`EXIT`) — mostre validação de saldo insuficiente se aplicável
5. Registre um **ajuste** (`ADJUSTMENT`)
6. Volte a `/products` e mostre quantidade atualizada

**Frase sugerida:** _"Cada movimentação invalida o cache de produtos — o estoque reflete a operação imediatamente na UI."_

---

## 6. Auditoria

**Objetivo:** Rastreabilidade e compliance.

1. Acesse `/audit`
2. Aplique filtros (ação, entidade ou período)
3. Abra o **modal de detalhes** de um log
4. Destaque metadados, IP, user agent e entidade afetada

**Frase sugerida:** _"Logs de auditoria oferecem transparência para operações sensíveis — preparado para RBAC visual."_

---

## 7. Perfil

**Objetivo:** Sessão do usuário autenticado.

1. Clique no **menu do usuário** no header
2. Mostre nome, e-mail e iniciais (dados de `GET /v1/me`)
3. _(Quando disponível)_ Acesse `/configuracoes` para perfil e alteração de senha

**Frase sugerida:** _"A sessão é gerenciada via JWT com limpeza automática em logout e respostas 401."_

---

## 8. Dark Mode

**Objetivo:** Design System e acessibilidade visual.

1. Clique no **ThemeToggle** no header
2. Alterne entre tema claro e escuro
3. Navegue rapidamente por Dashboard e Produtos no tema escuro
4. _(Opcional)_ Mostre o mesmo no Storybook (toolbar de temas)

**Frase sugerida:** _"Tokens CSS e ThemeProvider garantem consistência visual em light e dark mode."_

---

## 9. Logout

**Objetivo:** Encerrar sessão com segurança.

1. Abra o menu do usuário
2. Clique em **Sair**
3. Confirme redirecionamento para `/login`
4. Tente acessar `/dashboard` diretamente — mostre bloqueio pelo `AuthGuard`

**Frase sugerida:** _"Logout limpa tokens e impede acesso às rotas privadas."_

---

## Versão resumida (3–5 min)

| Ordem | Etapa                            | Tempo |
| ----- | -------------------------------- | ----- |
| 1     | Login (demo ou real)             | 30 s  |
| 2     | Dashboard — métricas + 1 gráfico | 45 s  |
| 3     | Produtos — criar + filtrar       | 60 s  |
| 4     | Estoque — uma entrada            | 45 s  |
| 5     | Dark Mode + Logout               | 30 s  |

---

## Após a demo

- [ ] Exportar GIFs para `docs/gifs/` (ver [`screenshots-guide.md`](./screenshots-guide.md))
- [ ] Atualizar screenshots em `docs/screenshots/`
- [ ] Revisar [`recruiter-checklist.md`](./recruiter-checklist.md)
