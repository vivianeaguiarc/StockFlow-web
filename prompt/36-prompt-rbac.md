Você é um Frontend Engineer Sênior especialista em Next.js, React, TypeScript, RBAC, autorização no frontend, UX de segurança e aplicações SaaS multiusuário.

Quero implementar RBAC visual no frontend do projeto StockFlow.

Contexto:

- O backend já possui RBAC.
- O frontend possui autenticação, AuthProvider, modo demo, rotas protegidas e páginas privadas.
- Quero que a interface respeite permissões do usuário.
- O README principal deve continuar evoluindo junto com o projeto.

Fundamentos aplicados nesta tarefa:

1. Role-Based Access Control.
2. Authorization UI.
3. Permission-Based Rendering.
4. Protected Components.
5. Security UX.
6. Separation of Concerns.
7. Documentação incremental.

Tarefas:

1. Criar tipos:

src/features/auth/types/roles.ts

Com roles:

- ADMIN
- MANAGER
- OPERATOR

2. Criar matriz de permissões:

src/features/auth/constants/permissions.ts

Permissões sugeridas:

- products:view
- products:create
- products:update
- products:delete
- categories:view
- categories:create
- categories:update
- categories:delete
- inventory:view
- inventory:create
- audit:view
- profile:view
- dashboard:view

3. Criar helper:

src/features/auth/utils/has-permission.ts

4. Criar hook:

src/features/auth/hooks/use-permissions.ts

Deve expor:

- hasPermission()
- hasAnyPermission()
- hasAllPermissions()
- role

5. Criar componente:

src/features/auth/components/Can.tsx

Exemplo de uso:

<Can permission="products:create">
  <Button>Novo produto</Button>
</Can>

6. Aplicar RBAC visual:

- Sidebar
- Produtos
- Categorias
- Estoque
- Auditoria
- Ações de editar/excluir
- Botões de criação

7. Regras sugeridas:

ADMIN:

- acesso total

MANAGER:

- dashboard
- products view/create/update
- categories view/create/update
- inventory view/create
- profile view

OPERATOR:

- dashboard
- products view
- categories view
- inventory view/create
- profile view

8. Auditoria:

- visível apenas para ADMIN.

9. Delete:

- permitido apenas para ADMIN.

10. Modo demo:

- permitir simular role.
- Criar seletor simples no header:
  ADMIN | MANAGER | OPERATOR

11. Mostrar badge do role no UserMenu/Header.

12. Importante:

- deixar comentário técnico explicando que RBAC visual melhora UX, mas a segurança real precisa continuar no backend.

13. Atualizar README principal com:

## RBAC Visual

O frontend possui renderização condicional baseada em permissões.

### Roles

- ADMIN
- MANAGER
- OPERATOR

### Recursos

- Menus condicionais
- Botões condicionais
- Ações protegidas visualmente
- Simulação de roles no modo demo

### Observação de segurança

O RBAC visual não substitui validação no backend.

14. Não alterar endpoints.
15. Não remover AuthGuard.
16. Não remover modo demo.

Ao final:

- Explique arquivos criados/alterados.
- Explique o que é RBAC.
- Explique diferença entre autenticação e autorização.
- Explique por que RBAC visual não é segurança suficiente sozinho.
- Explique como o README foi atualizado.
- Liste comandos:
  - npm run lint
  - npm run typecheck
  - npm run dev
