"use client";

import { useEffect, useMemo, useState } from "react";
import { getProducts } from "@/lib/Supabase/products";
import type { Product } from "@/lib/Supabase/types";
import { translateCategory } from "@/lib/translations/category";

export default function ProductPicker({
  open,
  onClose,
  onSelect,
}: {
  open: boolean;
  onClose: () => void;
  onSelect: (product: Product) => void;
}) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [products, setProducts] = useState<Product[]>([]);


  useEffect(() => {
    if (!open) return;

    getProducts().then(setProducts);
  }, [open]);
  const categories = [
    "all",
    ...new Set(
      products.map((product) => product.category)
    ),
  ];

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "all" ||
        product.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [products, search, category]);

  if (!open) return null;

  return (
    <div style={overlay} onClick={onClose}>
      <div
        style={dialog}
        onClick={(e) => e.stopPropagation()}
      >
        <h2>Tambah Produk</h2>

        <input
          placeholder="Cari Produk..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={input}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{
            ...input,
            marginTop: 12,
            marginBottom: 20,
          }}
        >
          {categories.map((category) => (
            <option
            key={category}
            value={category}
            >
              {category === "all"
              ? "Semua Kategori"
            : translateCategory(category)}
          </option>))}
        </select>

        <div style={list}>
          {filteredProducts.length === 0 && (
            <p
              style={{
                color: "#94A3B8",
                textAlign: "center",
              }}
            >
              Produk tidak ditemukan.
            </p>
          )}

          {filteredProducts.map((product) => (
            <div
              key={product.id}
              style={card}
            >
              <div>
                <div
                  style={{
                    fontWeight: 600,
                    color: "white",
                  }}
                >
                  {product.name}
                </div>

                <div
                  style={{
                    fontSize: 13,
                    color: "#94A3B8",
                    marginTop: 4,
                  }}
                >
                  {translateCategory(product.category)}
                </div>
              </div>

              <button
                style={button}
                onClick={() => onSelect(product)}
              >
                Pilih
              </button>
            </div>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            marginTop: 20,
          }}
        >
          <button
            style={closeButton}
            onClick={onClose}
          >
            Tutup
          </button>
        </div>
      </div>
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
  zIndex: 1000,
};

const dialog = {
  width: 600,
  maxWidth: "95%",
  maxHeight: "80vh",
  overflow: "hidden",
  background: "#1E293B",
  borderRadius: 12,
  padding: 24,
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

const list = {
  maxHeight: "45vh",
  overflowY: "auto" as const,
  display: "flex",
  flexDirection: "column" as const,
  gap: 12,
};

const card = {
  background: "#111827",
  border: "1px solid #334155",
  borderRadius: 10,
  padding: 14,
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const button = {
  padding: "8px 16px",
  border: "none",
  borderRadius: 8,
  background: "#2563EB",
  color: "white",
  cursor: "pointer",
};

const closeButton = {
  padding: "10px 18px",
  border: "none",
  borderRadius: 8,
  background: "#475569",
  color: "white",
  cursor: "pointer",
};