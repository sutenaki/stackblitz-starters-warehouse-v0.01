"use client";

export default function SelectedProductCard({
  productName,
  quantity,
  onRemove,
}: {
  productName: string;
  quantity: number;
  onRemove: () => void;
}) {
  return (
    <div style={card}>
      <div>
        <div style={name}>
          {productName}
        </div>

        <div style={qty}>
          Qty: {quantity}
        </div>
      </div>

      <button
        style={removeButton}
        onClick={onRemove}
      >
        Remove
      </button>
    </div>
  );
}

const card = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  background: "#111827",
  border: "1px solid #334155",
  borderRadius: 10,
  padding: 14,
  marginBottom: 12,
};

const name = {
  color: "white",
  fontWeight: 600,
  fontSize: 16,
};

const qty = {
  color: "#94A3B8",
  fontSize: 13,
  marginTop: 4,
};

const removeButton = {
  padding: "8px 14px",
  border: "none",
  borderRadius: 8,
  background: "#DC2626",
  color: "white",
  cursor: "pointer",
};