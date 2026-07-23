"use client";

import { useEffect, useState } from "react";
import AppDialog from "@/app/components/dialogs/AppDialog"
import { translateCategory } from "@/lib/translations/category";

type SelectedProduct = {
  productId: number;
  productName: string;
  quantity: number;
};

export default function QuantityDialog({
  open,
  product,
  transactionType,
  selectedProducts,
  onClose,
  onAdd,
}: {
  open: boolean;
  product: Product | null;
  transactionType: "IN" | "OUT";
  selectedProducts: SelectedProduct[];
  onClose: () => void;
  onAdd: (quantity: number) => void;
}) {
  const [quantity, setQuantity] = useState(1);
  const [alertOpen,setAlertOpen] = useState(false);
  const [alertTitle, setAlertTitle] = useState("");
  const [alertMessage, setAlertMessage] = useState("");
  const showAlert = (
    title: string,
    message: string
  ) => {
    setAlertTitle(title);
    setAlertMessage(message);
    setAlertOpen(true);
  };

  useEffect(() => {
    if (open) {
      setQuantity(1);
    }
  }, [open]);

  const alreadySelected =
  selectedProducts.find(
    (item) => item.productId === product?.id
  )?.quantity ?? 0;

const remainingStock =
  product == null
    ? 0
    : product.stock - alreadySelected;

  if (!open || !product) return null;

  return (
    <div style={overlay} onClick={onClose}>
      <div
        style={dialog}
        onClick={(e) => e.stopPropagation()}
      >
        <h2>Tambah Produk</h2>

        <div style={field}>
          <label>Produk</label>
          <div style={infoBox}>
            {product.name}
          </div>
        </div>

        <div style={field}>
          <label>Kategori</label>
          <div style={infoBox}>
            {translateCategory(product.category)}
          </div>
        </div>

        <div style={field}>
          <label>Stok Tersedia</label>
          <div style={infoBox}>
            {transactionType === "OUT"
            ? remainingStock
            : product.stock}
          </div>
        </div>

        <div style={field}>
          <label>Jumlah</label>

          <input
            type="number"
            min={1}
            max={
              transactionType === "OUT"
              ? remainingStock 
              : undefined
            }
            value={quantity}
            onChange={(e) =>
              setQuantity(Number(e.target.value))
            }
            style={input}
          />
        </div>

        <div style={buttons}>
          <button
            style={cancelButton}
            onClick={onClose}
          >
            Batal
          </button>

          <button
            style={addButton}
            onClick={() => {
              if (quantity <= 0) {
                showAlert(
                  "Invalid Quantity.",
                  "Quantity must be greater than 0");
                return;
              }

              if (
                transactionType === "OUT" && quantity > remainingStock
              ) {
                showAlert(
                  "insufficient Stock.",
                  `Only ${remainingStock} item${
                    remainingStock === 1 ? "" : "s"
                  } available.`);
                return;
              }

              onAdd(quantity);
            }}
          >
            Tambah
          </button>
        </div>
      </div>

      <AppDialog
      open={alertOpen}
      title={alertTitle}
      message={alertMessage}
      variant="warning"
      confirmText="OK"
      onConfirm={() => setAlertOpen(false)}
      onClose={() => setAlertOpen(false)}/>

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
  zIndex: 1100,
};

const dialog = {
  width: 420,
  maxWidth: "95%",
  background: "#1E293B",
  borderRadius: 12,
  padding: 24,
};

const field = {
  display: "flex",
  flexDirection: "column" as const,
  gap: 8,
  marginBottom: 18,
};

const infoBox = {
  padding: 10,
  borderRadius: 8,
  background: "#111827",
  border: "1px solid #334155",
  color: "white",
};

const input = {
  width: "100%",
  padding: 10,
  borderRadius: 8,
  border: "1px solid #334155",
  background: "#111827",
  color: "white",
  boxSizing: "border-box" as const,
};

const buttons = {
  display: "flex",
  justifyContent: "flex-end",
  gap: 12,
};

const cancelButton = {
  padding: "10px 18px",
  border: "none",
  borderRadius: 8,
  background: "#475569",
  color: "white",
  cursor: "pointer",
};

const addButton = {
  padding: "10px 18px",
  border: "none",
  borderRadius: 8,
  background: "#2563EB",
  color: "white",
  cursor: "pointer",
};