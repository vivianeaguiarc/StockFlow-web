import { describe, expect, it } from "vitest";

import { createDemoRepositories } from "@/demo/demo-repositories";
import { createDemoStore } from "@/demo/demo-store";
import { DEMO_TENANT_IDS } from "@/demo/tenants";
import type { CreateProductDTO } from "@/features/products/types/product";

const TENANT = DEMO_TENANT_IDS.stockflow;

const NEW_PRODUCT: CreateProductDTO = {
  name: "Monitor Ultrawide",
  sku: "MN-UW-34",
  categoryId: "cat-eletronicos",
  quantity: 10,
  minQuantity: 3,
  price: 2499.9,
  status: "active",
};

function setup(tenantId: string | null = TENANT, locale = "pt-BR") {
  const store = createDemoStore();
  return { store, repos: createDemoRepositories({ store, locale, tenantId }) };
}

async function listAllProducts(repos: ReturnType<typeof setup>["repos"]) {
  return (await repos.products.findAll({ page: 1, limit: 100 })).data;
}

describe("repositórios do modo demo", () => {
  it("cria produto e ele aparece na listagem e no dashboard", async () => {
    const { repos } = setup();
    const before = await repos.dashboard.getMetrics();

    const created = await repos.products.create(NEW_PRODUCT);

    expect(created).toMatchObject({ name: "Monitor Ultrawide", category: "Eletrônicos" });
    // A listagem segue a ordenação padrão (nome A→Z), como a API.
    expect((await listAllProducts(repos)).map((product) => product.id)).toContain(created.id);
    expect((await repos.dashboard.getMetrics()).metrics.totalProducts).toBe(
      before.metrics.totalProducts + 1,
    );
  });

  it("recusa SKU repetido com 409, como o backend", async () => {
    const { repos } = setup();
    const [existing] = await listAllProducts(repos);

    await expect(
      repos.products.create({ ...NEW_PRODUCT, sku: existing!.sku.toLowerCase() }),
    ).rejects.toMatchObject({ statusCode: 409 });
  });

  it("edita e exclui produto", async () => {
    const { repos } = setup();
    const [first] = await listAllProducts(repos);

    const updated = await repos.products.update(first!.id, {
      name: "Nome editado",
      status: "inactive",
    });
    expect(updated).toMatchObject({ name: "Nome editado", status: "inactive" });

    await repos.products.delete(first!.id);
    expect((await listAllProducts(repos)).some((p) => p.id === first!.id)).toBe(false);
    await expect(repos.products.delete(first!.id)).rejects.toMatchObject({ statusCode: 404 });
  });

  it("movimentação altera o estoque e o status derivado do produto", async () => {
    const { repos } = setup();
    const product = await repos.products.create(NEW_PRODUCT);

    const movement = await repos.stockMovements.create({
      productId: product.id,
      movementType: "EXIT",
      quantity: 8,
      reason: "Venda",
    });

    expect(movement).toMatchObject({
      previousQuantity: 10,
      newQuantity: 2,
      productName: "Monitor Ultrawide",
    });
    const after = (await listAllProducts(repos)).find((p) => p.id === product.id);
    expect(after).toMatchObject({ quantity: 2, status: "low_stock" });
    expect((await repos.stockMovements.findAll({ page: 1, limit: 10 })).data[0]?.id).toBe(
      movement.id,
    );
  });

  it("recusa saída maior que o estoque com 409", async () => {
    const { repos } = setup();
    const product = await repos.products.create(NEW_PRODUCT);

    await expect(
      repos.stockMovements.create({
        productId: product.id,
        movementType: "EXIT",
        quantity: 11,
        reason: "Venda",
      }),
    ).rejects.toMatchObject({ statusCode: 409 });
  });

  it("cria categoria e recusa nome repetido", async () => {
    const { repos } = setup();

    const category = await repos.categories.create({ name: "Games" });
    expect(category).toMatchObject({ name: "Games", status: "active" });
    await expect(repos.categories.create({ name: " games " })).rejects.toMatchObject({
      statusCode: 409,
    });
  });

  it("mantém as alterações ao trocar de idioma e isola por empresa", async () => {
    const { store, repos } = setup();
    const created = await repos.products.create(NEW_PRODUCT);

    const english = createDemoRepositories({ store, locale: "en-US", tenantId: TENANT });
    expect((await listAllProducts(english)).some((p) => p.id === created.id)).toBe(true);

    const otherTenant = createDemoRepositories({
      store,
      locale: "pt-BR",
      tenantId: DEMO_TENANT_IDS.globalWarehouse,
    });
    expect((await listAllProducts(otherTenant)).some((p) => p.id === created.id)).toBe(false);
  });

  it("uma sessão nova começa dos dados iniciais", async () => {
    const first = setup();
    await first.repos.products.create(NEW_PRODUCT);

    const second = setup();
    expect((await listAllProducts(second.repos)).some((p) => p.sku === NEW_PRODUCT.sku)).toBe(
      false,
    );
  });
});
