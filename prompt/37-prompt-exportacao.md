Você é um Frontend Engineer Sênior especialista em Next.js, React, TypeScript, relatórios corporativos, exportação de dados, Excel, CSV, PDF e aplicações SaaS.

Quero implementar exportação de dados no projeto StockFlow.

Contexto:

- O projeto possui Dashboard, Produtos, Categorias, Estoque, Auditoria e Perfil.
- Possui DataTable reutilizável.
- Possui RBAC visual.
- O projeto está publicado na Vercel.
- O README deve continuar evoluindo.

Fundamentos aplicados:

1. Reporting.
2. Data Export.
3. File Generation.
4. Browser APIs.
5. Data Transformation.
6. SaaS Features.
7. Documentação incremental.

Tarefas:

1. Instalar bibliotecas:

npm install xlsx jspdf jspdf-autotable

2. Criar estrutura:

src/features/export/
├── csv
├── excel
├── pdf
└── utils

3. Criar helpers:

export-to-csv.ts
export-to-excel.ts
export-to-pdf.ts

4. Implementar exportação para:

### Produtos

- CSV
- XLSX
- PDF

### Categorias

- CSV
- XLSX
- PDF

### Estoque

- CSV
- XLSX
- PDF

### Auditoria

- CSV
- XLSX
- PDF

5. Criar componente reutilizável:

ExportMenu.tsx

Com opções:

- Exportar CSV
- Exportar Excel
- Exportar PDF

6. Integrar em:

/products
/categories
/inventory
/audit

7. Garantir:

- Dark Mode compatível
- Loading state
- Feedback com Toast

8. Aplicar RBAC:

Permissão:

reports:export

ADMIN:

- permitido

MANAGER:

- permitido

OPERATOR:

- não permitido

9. Atualizar README:

## Reporting & Export

### Supported Formats

- CSV
- Excel
- PDF

### Modules

- Products
- Categories
- Inventory
- Audit

### Concepts Applied

- Reporting
- File Generation
- Data Transformation

10. Não alterar endpoints.
11. Não remover RBAC.
12. Não remover modo demo.

Ao final:

- Explicar arquivos criados.
- Explicar funcionamento de cada formato.
- Explicar como RBAC controla exportação.
