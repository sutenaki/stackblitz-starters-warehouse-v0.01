"use client";

import { formatWarehouseDate } from "@/lib/dateFormat";

export default function InvoiceCard({
  invoice,
  onOpen,
}: {
  invoice: {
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
  onOpen: () => void;
}) {
  const firstItem = invoice.items?.[0];
  const moreItems = 
   invoice.items?.length ?
   invoice.items.length - 1 
   : 0;

  return (
    <div style={card} 
  onClick={onOpen}>

    <div
     style={{
       height: 4,
       background:
       invoice.type === "IN"
         ? "#16A34A"
         : "#DC2626",
     }}/>
     
     <div style={content}>
      <div style={topRow}>
        <h3 style={customer}>{invoice.customer}</h3>

        <span
          style={{
            ...badge,
            background:
              invoice.type === "IN"
                ? "#16A34A"
                : "#DC2626",
          }}
        >
          {invoice.type}
        </span>
      </div>

      <p style={text}>
        Admin: {invoice.admin}
      </p>

      <p style={text}>
  {firstItem
    ? `${firstItem.productName}${moreItems > 0 ? ` +${moreItems} more` : ""}`
    : "No items"}
</p>

      <div style={bottomRow}>
        <span style={time}>
          {formatWarehouseDate(invoice.time)}
        </span>

        <span style={arrow}>›</span>
      </div>
    </div>
  </div>
  );
}

const content = {
  padding: 16,
};

const card = {
  background: "#1E293B",
  borderRadius: 12,
  overflow: "hidden" as const,
  cursor: "pointer",
  transition: "0.2s",
};

const topRow = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: 8,
};

const customer = {
  margin: 0,
  color: "white",
  fontSize: 18,
};

const badge = {
  padding: "4px 10px",
  borderRadius: 999,
  color: "white",
  fontSize: 12,
  fontWeight: "bold",
};

const text = {
  margin: "4px 0",
  color: "#CBD5E1",
  fontSize: 14,
};

const bottomRow = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginTop: 12,
};

const time = {
  color: "#94A3B8",
  fontSize: 13,
};

const arrow = {
  color: "#94A3B8",
  fontSize: 18,
};