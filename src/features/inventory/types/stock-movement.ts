/**
 * Tipo exibido na interface. O contrato usa IN/OUT/ADJUSTMENT; a tradução fica
 * na fronteira do serviço (`stock-movement-service.ts`).
 */
export type StockMovementType = "ENTRY" | "EXIT" | "ADJUSTMENT";

export type StockMovement = {
  id: string;
  productId: string;
  productName?: string;
  /** Não vem no histórico da API; só o modo demo o preenche. */
  productSku?: string;
  movementType: StockMovementType;
  quantity: number;
  reason?: string;
  previousQuantity?: number;
  newQuantity?: number;
  createdAt?: string;
  /** Nome de quem registrou (`userName` no contrato). */
  createdBy?: string;
};

export type CreateStockMovementDTO = {
  productId: string;
  movementType: StockMovementType;
  quantity: number;
  reason?: string;
};

export type StockMovementResponse = StockMovement;

export type StockMovementListResponse = {
  data: StockMovement[];
  total?: number;
  page?: number;
  limit?: number;
  totalPages?: number;
};
