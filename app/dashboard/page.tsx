"use client";
import { useEffect, useState } from "react";

import { getProducts } from "@/lib/Supabase/products";
import { getTransactions } from "@/lib/Supabase/transactions";
import { getTransactionItems } from "@/lib/Supabase/TransactionsItems";
import { formatWarehouseDate } from "@/lib/dateFormat"

export default function DashboardPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [transactions, setTransactions] = useState<any[]>([]);
  const lowStock = products.filter(
    (p) => p.stock <= 10
  ).length;
  const totalProducts = products.length;

  const totalCategories = new Set(
    products.map((p) => p.category)
  ).size;
  
  const totalStock = products.reduce(
    (sum, p) => sum + p.stock,
    0
  );
  const recentTransactions = transactions.slice(0, 5);

  const refresh = async () => {
    const productRows = await getProducts();
    const transactionRows = await getTransactions();
    const itemRows = await getTransactionItems();
  
    const combined = transactionRows.map((transaction) => ({
      ...transaction,
      items: itemRows
        .filter(
          (item) => item.transaction_id === transaction.id
        )
        .map((item) => ({
          productId: item.product_id,
          productName: item.product_name,
          quantity: item.quantity,
        })),
    }));
  
    setProducts(productRows);
    setTransactions(combined);
  };
  
  useEffect(() => {
    refresh();
  }, []);
  return (
    <div style={{ padding: 24 }}>
      <h1 style={{ marginBottom: 24 }}>Dashboard</h1>

      <div style={grid}>
        <Card title=" Total Produk" value={totalProducts} />
        <Card title=" Kategori" value={totalCategories} />
        <Card title=" Total Stok" value={totalStock} />
        <Card title=" Stok Rendah" value={lowStock} />
      </div>
      
      

      <div style={section}>
        <h2>Transaksi Terbaru</h2>

        {recentTransactions.length === 0 ? (
          <p>Belum ada transaksi</p>
        ) : (
          <table style={table}>
            <thead>
              <tr>
                <th style={th}>Waktu</th>
                <th style={th}>Produk</th>
                <th style={th}>Jenis</th>
                <th style={th}>jumlah</th>
              </tr>
            </thead>

            <tbody>
            {recentTransactions.map((t) => {

const firstItem = t.items[0];


return (
  <tr key={t.id}>
    <td style={td}>
      {formatWarehouseDate(t.time)}
    </td>

    <td style={td}>
      {firstItem?.productName ?? "No items"}
    </td>

    <td
      style={{
        ...td,
        color:
          t.type === "IN"
            ? "#22C55E"
            : "#EF4444",
      }}
    >
      {t.type}
    </td>

    <td style={td}>
      {firstItem?.quantity ?? 0}
    </td>
  </tr>
);
})}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

function Card({
  title,
  value,
}: {
  title: string;
  value: number;
}) {
  return (
    <div style={card}>
      <h3>{title}</h3>
      <h1>{value}</h1>
    </div>
  );
}

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
  gap: 20,
  marginBottom: 30,
};

const card = {
  background: "#1E293B",
  borderRadius: 12,
  padding: 20,
};

const section = {
  background: "#1E293B",
  borderRadius: 12,
  padding: 20,
};

const table = {
  width: "100%",
  borderCollapse: "collapse" as const,
};

const th = {
  textAlign: "left" as const,
  padding: 12,
  borderBottom: "1px solid #334155",
};

const td = {
  padding: 12,
  borderBottom: "1px solid #334155",
};