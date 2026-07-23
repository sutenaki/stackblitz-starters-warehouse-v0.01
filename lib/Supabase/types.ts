export type Product = {
  id: number;
  name: string;
  category: string;
  stock: number;
  created_at: string;
  last_stock_in: string;
};

export type Transaction = {
  id: number;
  customer: string;
  admin: string;
  type: "IN" | "OUT";
  notes: string;
  time: string;
  items: {
    productId: number;
    productName: string;
    quantity: number;
  }[];
};

export type TransactionItem = {
  id: number;
  transaction_id: number;
  product_id: number;
  product_name: string;
  quantity: number;
};

export type Settings = {
  id: number;
  warehouse_name: string;
  owner_name: string;
  phone: string;
  address: string;
  threshold: number;
};