"use client";

import { useState, useEffect } from "react";
import {createProduct, getProducts, updateProduct, } from "@/lib/Supabase/products";

export default function AddProductDialog({
  open,
  onClose,
  refresh,
}: {
  open: boolean;
  onClose: () => void;
  refresh: () => Promise<void>;
}) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [stock, setStock] = useState("");


  useEffect(() => {
    if (open) {
      setName("");
      setCategory("");
      setStock("");
    }
  }, [open]);


  if (!open) return null;


  async function handleSave() {
    try {
  
      if (!name || !category || !stock) {
        alert("Harap isi semua kolom.");
        return;
      }
  
      const qty = Number(stock);
  
      const products = await getProducts();
  
      const existing = products.find(
        (p) => p.name.toLowerCase() === name.toLowerCase()
      );
  
      if (existing) {
        await updateProduct(existing.id, {
          stock: existing.stock + qty,
        });
      } else {
        await createProduct({
          name,
          category,
          stock: qty,
          created_at: new Date().toISOString(),
          last_stock_in: new Date().toISOString(),
        });
      }
  
      await refresh();
      onClose();
  
    } catch (error) {
      console.error("SAVE ERROR:", error);
      alert("Gagal menyimpan. periksa console.");
    }
  }

  return (
    <div style={overlay}>

      <div style={dialog}>

        <h2>
          Tambah Produk
        </h2>


        <input
          placeholder="Nama Produk"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
          style={input}
        />


        <select
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
          style={input}
        >

          <option value="">
            Pilih Kategori
          </option>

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
          type="number"
          placeholder="Stock"
          value={stock}
          onChange={(e) =>
            setStock(e.target.value)
          }
          style={input}
        />



        <div style={buttons}>

          <button
            style={cancel}
            onClick={onClose}
          >
            Cancel
          </button>


          <button
            style={save}
            onClick={handleSave}
          >
            Save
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