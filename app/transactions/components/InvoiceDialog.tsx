"use client";

import { formatWarehouseDate } from "@/lib/dateFormat";

export type Invoice = {
  id: number;
  customer: string;
  admin: string;
  type: "IN" | "OUT";
  time: string;
  notes: string;
  items: {
    productName: string;
    productId: string;
    quantity: number;
  }[];
};

export default function InvoiceDialog({
  open,
  invoice,
  onClose,
  onEdit,
}: {
  open: boolean;
  invoice: Invoice | null;
  onClose: () => void;
  onEdit: () => void;
}) {
  if (!open || !invoice) return null;

  return (
    <div style={overlay} onClick={onClose}>
      <div
        style={dialog}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div style={header}>
          <h2 style={{ margin: 0 }}>
            Invoice #{String(invoice.id).padStart(5, "0")}
          </h2>

          <button style={closeButton} onClick={onClose}>
            ✕
          </button>
        </div>

        {/* Information */}
        <div style={section}>
          <InfoRow title="Customer" value={invoice.customer} />
          <InfoRow title="Admin" value={invoice.admin} />
          <InfoRow
            title="Type"
            value={invoice.type === "IN" ? "Stock In" : "Stock Out"}
          />
          <InfoRow title="Time" value={formatWarehouseDate(invoice.time)} />
        </div>

        {/* Products */}
        <div style={section}>
          <h3 style={title}>Produk</h3>

          <table style={table}>
            <thead>
              <tr>
                <th style={th}>Produk</th>
                <th style={th}>Jumlah</th>
              </tr>
            </thead>

            <tbody>
              {invoice.items.map((item, index) => (
                <tr key={index}>
                  <td style={td}>{item.productName}</td>
                  <td style={td}>{item.quantity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Notes */}
        <div style={section}>
          <h3 style={title}>Notes</h3>

          <p style={{ color: "#CBD5E1" }}>
            {invoice.notes || "Tidak ada notes"}
          </p>
        </div>

        {/* Footer */}
        <div style={footer}>
          <button style={editButton} onClick={onEdit}>
            Edit
          </button>

          <button style={closeBtn} onClick={onClose}>
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}

function InfoRow({
  title,
  value,
}: {
  title: string;
  value: string;
}) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        marginBottom: 10,
      }}
    >
      <strong>{title}</strong>

      <span style={{ color: "#CBD5E1" }}>
        {value}
      </span>
    </div>
  );
}

const overlay = {
  position: "fixed" as const,
  inset: 0,
  background: "rgba(0,0,0,.6)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 999,
};

const dialog = {
  width: 600,
  maxWidth: "95%",
  maxHeight: "90vh",
  overflowY: "auto" as const,
  background: "#1E293B",
  borderRadius: 14,
  padding: 24,
};

const header = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: 20,
};

const section = {
  marginBottom: 24,
};

const title = {
  marginBottom: 12,
};

const table = {
  width: "100%",
  borderCollapse: "collapse" as const,
};

const th = {
  textAlign: "left" as const,
  padding: 10,
  borderBottom: "1px solid #334155",
};

const td = {
  padding: 10,
  borderBottom: "1px solid #334155",
};

const footer = {
  display: "flex",
  justifyContent: "flex-end",
  gap: 12,
};

const editButton = {
  padding: "10px 18px",
  border: "none",
  borderRadius: 8,
  background: "#2563EB",
  color: "white",
  cursor: "pointer",
};

const closeBtn = {
  padding: "10px 18px",
  border: "none",
  borderRadius: 8,
  background: "#475569",
  color: "white",
  cursor: "pointer",
};

const closeButton = {
  border: "none",
  background: "transparent",
  color: "white",
  fontSize: 20,
  cursor: "pointer",
};