# Checklist para Recrutadores — StockFlow

Use esta lista antes de compartilhar o repositório, enviar o portfólio ou publicar no LinkedIn.

---

## Documentação

- [ ] **README atualizado** — visão geral, stack, arquitetura e links funcionais
- [ ] **Seção Visual Tour** preenchida no README
- [ ] **Screenshots** descomentados e imagens em `docs/screenshots/`
- [ ] **GIFs** descomentados e animações em `docs/gifs/`
- [ ] **Links de demo** — frontend deploy, API Swagger e Storybook (quando disponíveis)
- [ ] **GitHub e LinkedIn** corretos na seção Autor

---

## Qualidade técnica

- [ ] **Storybook funcionando** — `npm run storybook` sobe em http://localhost:6006
- [ ] **Testes passando** — `npm run test` (38+ testes)
- [ ] **Lint sem erros** — `npm run lint`
- [ ] **Typecheck OK** — `npm run typecheck`
- [ ] **Build de produção** — `npm run build` conclui sem falhas

---

## Apresentação visual

- [ ] **Screenshots atualizados** — refletem a UI atual (light + dark, se aplicável)
- [ ] **GIFs atualizados** — fluxos principais gravados conforme [`demo-script.md`](./demo-script.md)
- [ ] **Dados anonimizados** — sem credenciais, tokens ou PII real nas imagens
- [ ] **Resolução consistente** — preferencialmente 1920×1080 ou 1440×900

---

## Deploy e acesso

- [ ] **Deploy funcionando** — frontend acessível via URL pública (Vercel)
- [ ] **Release checklist** — [`release-checklist.md`](./release-checklist.md) concluído
- [ ] **API respondendo** — [Swagger](https://stockflow-api-l4x4.onrender.com/api/docs) disponível
- [ ] **Modo demo testado** — botão "Entrar em modo demo" funcional (se usado na apresentação)
- [ ] **Variáveis de ambiente** documentadas — `.env.example` alinhado ao README

---

## Comandos rápidos de verificação

```bash
npm run lint && npm run typecheck && npm run test
npm run build
npm run storybook
npm run build-storybook
```

---

## Recursos relacionados

| Documento                                                              | Finalidade                       |
| ---------------------------------------------------------------------- | -------------------------------- |
| [`screenshots-guide.md`](./screenshots-guide.md)                       | O que capturar e como nomear     |
| [`demo-script.md`](./demo-script.md)                                   | Roteiro de apresentação ao vivo  |
| [`frontend-backend-integration.md`](./frontend-backend-integration.md) | Integração API e troubleshooting |
| [`../README.md`](../README.md)                                         | Portfólio principal              |

---

**Última revisão:** _preencher data após cada atualização visual_
