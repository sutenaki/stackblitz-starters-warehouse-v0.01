"use client";

import { useEffect, useState } from "react";
import type { Product } from "@/lib/Supabase/types";
import { updateProduct } from "@/lib/Supabase/products"
import { translateCategory } from "@/lib/translations/category";

export default function EditProductDialog({
  product,
  onClose,
  refresh,
  showToast
}: {
  product: Product | null;
  onClose: () => void;
  refresh: () => Promise<void>;
  showToast: (message: string) => void;
}) {

  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [stock, setStock] = useState("");


  // Load product data when opened
  useEffect(() => {
    if (product) {
      setName(product.name);
      setCategory(translateCategory(product.category));
      setStock(String(product.stock));
    }
  }, [product]);


  // Don't show if no product selected
  if (!product) return null;



  async function handleSave() {
    if (!product) return;
    if (!name || !category || !stock) {
      alert("Harap isi semua kolom.");
      return;
    }

    await updateProduct(product.id, {
      name,
      category,
      stock: Number(stock),
    });

    await refresh();
  
    showToast("Produk berhasil di edit.");
    onClose();
  }



  return (

    <div style={overlay}>

      <div style={dialog}>

        <h2>
          Edit Produk
        </h2>


        <input
          style={input}
          value={name}
          placeholder="Nama Produk"
          onChange={(e) =>
            setName(e.target.value)
          }
        />


        <select
          style={input}
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
        >

          <option value="ATK">
            ATK
          </option>

          <option value="Clothes">
            Pakaian
          </option>

          <option value="Sandals">
            Sendal
          </option>

          <option value="Shoes">
            Sepatu
          </option>

        </select>


        <input
          style={input}
          type="number"
          value={stock}
          placeholder="Stock"
          onChange={(e) =>
            setStock(e.target.value)
          }
        />


        <div style={buttons}>

          <button
            style={cancel}
            onClick={onClose}
          >
            batal
          </button>


          <button
            style={save}
            onClick={handleSave}
          >
            Simpan
          </button>

        </div>


      </div>

    </div>

  );
}



const overlay = {
  position: "fixed" as const,
  inset: 0,
  background: "rgba(0,0,0,0.6)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};



const dialog = {
  width: 400,
  background: "#1E293B",
  padding: 24,
  borderRadius: 12,
};



const input = {
  width: "100%",
  padding: 10,
  marginBottom: 12,
  borderRadius: 8,
  border: "1px solid #334155",
  background: "#0F172A",
  color: "white",
  boxSizing: "border-box" as const,
};



const buttons = {
  display: "flex",
  justifyContent: "flex-end",
  gap: 12,
};



const cancel = {
  padding: "10px 18px",
  border: "none",
  borderRadius: 8,
  background: "#475569",
  color: "white",
  cursor: "pointer",
};



const save = {
  padding: "10px 18px",
  border: "none",
  borderRadius: 8,
  background: "#2563EB",
  color: "white",
  cursor: "pointer",
};