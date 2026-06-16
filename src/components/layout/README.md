# `src/components/layout/`

Componentes de **estrutura visual** da aplicação (shell, sidebar, header). Sem regras de negócio.

## Componentes

| Componente            | Responsabilidade                                     |
| --------------------- | ---------------------------------------------------- |
| `AppShell`            | Composição do layout autenticado (sidebar + header)  |
| `Sidebar`             | Navegação lateral fixa (desktop)                     |
| `SidebarNav`          | Lista de itens de navegação (reutilizada no mobile)  |
| `MobileSidebar`       | Menu lateral recolhível (mobile/tablet)              |
| `Header`              | Barra superior com menu mobile e área do usuário     |
| `MainContent`         | Área principal de conteúdo com padding responsivo    |
| `NavItem`             | Link de navegação com estado ativo                   |
| `UserMenu`            | Informações do usuário e botão de logout             |
| `PrivateLayoutClient` | Composição visual do layout autenticado (`AppShell`) |

## Importação

```tsx
import { AppShell, Header, Sidebar } from "@/components/layout";
```

Navegação centralizada em `src/constants/navigation.ts`.
