Você é um Staff Frontend Engineer especialista em Next.js, React, TypeScript, PWA, Web App Manifest, Service Workers, Mobile UX e aplicações SaaS modernas.

Quero transformar o frontend do StockFlow em uma PWA básica.

Contexto:

- O projeto já está publicado na Vercel.
- Possui Dashboard, Produtos, Categorias, Estoque, Auditoria, Perfil, Notificações, Dark Mode e modo demo.
- O objetivo é permitir que o StockFlow seja instalável e tenha melhor experiência mobile.
- O README principal deve continuar evoluindo.

Fundamentos aplicados:

1. Progressive Web App.
2. Web App Manifest.
3. Service Worker.
4. Offline Fallback.
5. Mobile-first UX.
6. Installable Web App.

Tarefas:

1. Criar manifesto:

public/manifest.webmanifest

Com:

- name: StockFlow
- short_name: StockFlow
- description
- start_url: /
- display: standalone
- background_color
- theme_color
- icons

2. Criar ícones PWA em public/icons:

- icon-192x192.png
- icon-512x512.png
- maskable-icon-512x512.png

Se não houver ícones reais, criar placeholders simples com identidade StockFlow.

3. Atualizar metadata do Next.js:

src/app/layout.tsx

Adicionar:

- manifest
- themeColor
- appleWebApp
- icons
- viewport adequado

4. Criar página offline:

src/app/offline/page.tsx

Com:

- mensagem amigável
- botão para tentar novamente
- visual compatível com o Design System

5. Configurar service worker.

Se o projeto estiver usando Next moderno, avaliar a melhor abordagem:

- next-pwa, se compatível
- ou service worker manual simples

6. Cachear apenas assets estáticos básicos.
   Não cachear dados sensíveis.
   Não cachear respostas autenticadas da API.

7. Garantir que:

- login continue funcionando
- modo demo continue funcionando
- rotas protegidas continuem funcionando
- dark mode não quebre
- build passe na Vercel

8. Criar componente opcional:

src/components/pwa/InstallPrompt.tsx

Responsável por:

- detectar beforeinstallprompt
- exibir botão "Instalar app"
- funcionar apenas quando suportado pelo navegador

9. Adicionar InstallPrompt no Header ou Profile.

10. Atualizar README:

## Progressive Web App

### Recursos

- Web App Manifest
- Ícones de instalação
- Modo standalone
- Página offline
- Preparação para instalação mobile

### Cuidados de segurança

- Dados autenticados não são cacheados
- Apenas assets estáticos são cacheados

11. Atualizar docs/deployment.md com observações sobre PWA na Vercel.

12. Não alterar regras de negócio.
13. Não quebrar integração real com backend.
14. Não remover modo demo.

Ao final:

- Explique arquivos criados/alterados.
- Explique o que é PWA.
- Explique o que é manifest.
- Explique por que não cachear dados sensíveis.
- Explique como validar no Chrome DevTools > Application.
- Liste comandos:
  - npm run lint
  - npm run typecheck
  - npm run build
