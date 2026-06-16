export type StockMovementType = "ENTRY" | "EXIT" | "ADJUSTMENT";

export type StockMovement = {
  id: string;
  productId: string;
  productName?: string;
  productSku?: string;
  movementType: StockMovementType;
  quantity: number;
  reason?: string;
  notes?: string;
  previousQuantity?: number;
  newQuantity?: number;
  createdAt?: string;
  createdBy?: string;
};

export type CreateStockMovementDTO = {
  productId: string;
  movementType: StockMovementType;
  quantity: number;
  reason?: string;
  notes?: string;
};

export type StockMovementResponse = StockMovement;

export type StockMovementListResponse = {
  data: StockMovement[];
  total?: number;
  page?: number;
  limit?: number;
  totalPages?: number;
};
