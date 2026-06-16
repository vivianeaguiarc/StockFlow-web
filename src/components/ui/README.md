# Design System — `src/components/ui`

Biblioteca de componentes **presentacionais** do StockFlow. Não contém regras de negócio nem integração com API.

## Importação

```tsx
import { Button, Input, Label, Card, Badge } from "@/components/ui";
```

## Tokens

Os valores visuais base estão em `src/styles/tokens.ts` e são expostos ao Tailwind via `app/globals.css`.

```tsx
import { tokens } from "@/styles/tokens";

const primary = tokens.colors.primary[600];
```

---

## Componentes

### Button

Botão interativo com variantes visuais, tamanhos, estado de loading e suporte a ícones.

**Variantes:** `primary` | `secondary` | `outline` | `ghost` | `destructive`  
**Tamanhos:** `sm` | `md` | `lg`

```tsx
import { Button } from "@/components/ui";

<Button variant="primary" onClick={() => {}}>
  Salvar
</Button>

<Button variant="outline" isLoading>
  Processando...
</Button>

<Button variant="destructive" size="sm">
  Excluir
</Button>
```

---

### Input

Campo de texto com tamanhos configuráveis e estado de erro acessível (`aria-invalid`).

**Tamanhos:** `sm` | `md` | `lg`

```tsx
import { Input, Label } from "@/components/ui";

<div className="flex flex-col gap-2">
  <Label htmlFor="email" required>
    E-mail
  </Label>
  <Input id="email" type="email" placeholder="voce@empresa.com" />
</div>

<Input hasError aria-describedby="email-error" />
```

---

### Label

Rótulo semântico para campos de formulário, com indicação de campo obrigatório e texto de ajuda.

```tsx
import { Label } from "@/components/ui";

<Label htmlFor="nome" required hint="Nome completo do produto">
  Nome
</Label>;
```

---

### Card

Container para agrupar conteúdo relacionado. Usa **composição** com subcomponentes.

| Subcomponente     | Responsabilidade               |
| ----------------- | ------------------------------ |
| `Card`            | Container principal            |
| `CardHeader`      | Cabeçalho do card              |
| `CardTitle`       | Título                         |
| `CardDescription` | Descrição secundária           |
| `CardContent`     | Corpo do card                  |
| `CardFooter`      | Ações ou informações no rodapé |

```tsx
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Button,
} from "@/components/ui";

<Card>
  <CardHeader>
    <CardTitle>Estoque atual</CardTitle>
    <CardDescription>Resumo dos produtos em armazém</CardDescription>
  </CardHeader>
  <CardContent>
    <p>128 itens cadastrados</p>
  </CardContent>
  <CardFooter>
    <Button variant="outline">Ver detalhes</Button>
  </CardFooter>
</Card>;
```

---

### Badge

Etiqueta compacta para status, categorias ou contadores.

**Variantes:** `default` | `secondary` | `success` | `warning` | `danger` | `info` | `outline`

```tsx
import { Badge } from "@/components/ui";

<Badge variant="success">Em estoque</Badge>
<Badge variant="warning">Estoque baixo</Badge>
<Badge variant="outline">Rascunho</Badge>
```

---

### Spinner

Indicador de carregamento com `role="status"` e label acessível.

```tsx
import { Spinner } from "@/components/ui";

<Spinner size="md" label="Carregando produtos" />;
```

---

### Skeleton

Placeholder animado para estados de carregamento de conteúdo.

**Variantes:** `text` | `circular` | `rectangular`

```tsx
import { Skeleton } from "@/components/ui";

<div className="flex flex-col gap-2">
  <Skeleton variant="text" />
  <Skeleton variant="text" width="60%" />
  <Skeleton variant="rectangular" height={120} />
</div>;
```

---

### Modal

Diálogo modal acessível com portal, trap de foco, fechamento por `Escape` e bloqueio de scroll.

Usa **composição** para montar a estrutura desejada.

| Subcomponente      | Responsabilidade                    |
| ------------------ | ----------------------------------- |
| `Modal`            | Container controlado (`open`)       |
| `ModalOverlay`     | Fundo escurecido clicável           |
| `ModalContent`     | Painel do diálogo (`role="dialog"`) |
| `ModalHeader`      | Cabeçalho                           |
| `ModalTitle`       | Título (`aria-labelledby`)          |
| `ModalDescription` | Descrição (`aria-describedby`)      |
| `ModalFooter`      | Ações do rodapé                     |

```tsx
"use client";

import { useState } from "react";
import {
  Button,
  Modal,
  ModalContent,
  ModalDescription,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  ModalTitle,
} from "@/components/ui";

function ExemploModal() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Abrir modal</Button>

      <Modal open={open} onOpenChange={setOpen}>
        <ModalOverlay onClose={() => setOpen(false)} />
        <ModalContent onClose={() => setOpen(false)}>
          <ModalHeader>
            <ModalTitle>Confirmar exclusão</ModalTitle>
            <ModalDescription>Esta ação não pode ser desfeita.</ModalDescription>
          </ModalHeader>
          <ModalFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button variant="destructive">Excluir</Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
}
```

---

### Alert

Mensagem contextual para feedback ao usuário (informação, sucesso, aviso ou erro).

**Variantes:** `info` | `success` | `warning` | `error`

```tsx
import { Alert } from "@/components/ui";

<Alert variant="success" title="Produto salvo">
  As alterações foram aplicadas com sucesso.
</Alert>

<Alert variant="error" title="Erro ao salvar" onDismiss={() => {}}>
  Verifique os campos obrigatórios e tente novamente.
</Alert>
```

---

### EmptyState

Estado vazio para listas, tabelas ou páginas sem conteúdo.

```tsx
import { Button, EmptyState } from "@/components/ui";

<EmptyState
  title="Nenhum produto encontrado"
  description="Cadastre seu primeiro produto para começar a gerenciar o estoque."
  action={<Button>Adicionar produto</Button>}
/>;
```

---

## Convenções

- Componentes são **agnósticos de domínio** — não importam services, hooks de feature ou tipos de API.
- Estilização via **Tailwind CSS** + tokens semânticos (`bg-primary`, `text-muted-foreground`, etc.).
- Utilitário `cn()` de `@/utils/cn` para composição de classes.
- Componentes interativos com estado (`Modal`) usam `"use client"`.
- Acessibilidade: roles ARIA, labels, `aria-invalid`, trap de foco no modal, estados de loading anunciados.

## Próximos passos sugeridos

- Adicionar `Select`, `Checkbox`, `Textarea`, `Tooltip`, `Dropdown`.
- Integrar Storybook ou página de playground interna.
- Extrair variantes para utilitário compartilhado (ex.: `cva`) quando o volume crescer.
- Tematização explícita light/dark com `data-theme` além de `prefers-color-scheme`.
