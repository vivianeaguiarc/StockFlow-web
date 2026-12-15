import { formatExportTimestamp } from "@/features/export/utils/download-file";
import type { ExportSheet } from "@/features/export/utils/types";
import type { Product, ProductStatus } from "@/features/products/types/product";

const productStatusLabels: Record<ProductStatus, string> = {
  active: "Ativo",
  inactive: "Inativo",
  low_stock: "Estoque baixo",
  out_of_stock: "Sem estoque",
};

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export function buildProductsExportSheet(products: Product[]): ExportSheet {
  return {
    title: "Produtos — StockFlow",
    filename: `stockflow-produtos-${formatExportTimestamp()}`,
    columns: [
      { key: "name", header: "Nome" },
      { key: "sku", header: "SKU" },
      { key: "category", header: "Categoria" },
      { key: "quantity", header: "Quantidade" },
      { key: "minQuantity", header: "Estoque mínimo" },
      { key: "price", header: "Preço" },
      { key: "status", header: "Status" },
    ],
    rows: products.map((product) => ({
      name: product.name,
      sku: product.sku,
      category: product.category ?? "",
      quantity: product.quantity,
      minQuantity: product.minQuantity ?? 0,
      price:
        product.price !== undefined && product.price !== null
          ? currencyFormatter.format(product.price)
          : "",
      status: productStatusLabels[product.status],
    })),
  };
}
