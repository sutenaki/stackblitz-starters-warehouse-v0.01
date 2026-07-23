"use client";

import InvoiceCard from "./InvoiceCard";

type Invoice = {
  id: number;
  customer: string;
  admin: string;
  type: "IN" | "OUT";
  time: string;
  items: {
    productId: number;
    productName: string;
    quantity: number;
  }[];
};

export default function TransactionList({
  title,
  invoices,
  onOpen,
}: {
  title: string;
  invoices: Invoice[];
  onOpen: (invoice: Invoice) => void;
}) {
  if (invoices.length === 0) return null;

  return (
    <div style={{ marginBottom: 28 }}>
      <h3
        style={{
          color: "#CBD5E1",
          marginBottom: 12,
        }}
      >
        {title}
      </h3>

      <div style={grid}>
      {invoices.map((invoice) => (
        <InvoiceCard
          key={invoice.id}
          invoice={invoice}
          onOpen={() => onOpen(invoice)}
        />
      ))}
    </div>
  </div>
  );
}

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(2,1fr)",
  gap: 16,
};