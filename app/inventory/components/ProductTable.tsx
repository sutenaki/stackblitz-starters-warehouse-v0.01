"use client";

import { useEffect, useRef, useState } from "react";
import { deleteProduct } from "@/lib/Supabase/products";
import type { Product } from "@/lib/Supabase/types";
import EditProductDialog from "./EditProductDialog";
import AppDialog from "@/app/components/dialogs/AppDialog"
import SortHeader from "@/app/components/trail/SortHeader"
import { translateCategory } from "@/lib/translations/category";

export default function ProductTable({
  products,
  refresh,
  showToast,
  sortKey,
  setSortKey,
  direction,
  setDirection,
}: {
  products: Product[];
  refresh: () => Promise<void>;
  

  showToast: (message: string) => void;

  sortKey: "name" | "category" | "stock";
  setSortKey: ( value: "name" | "category" | "stock"
  ) => void;

  direction: "asc" | "desc";

  setDirection: (
    value: "asc" | "desc" ) => void;
}) {

  const [openMenu, setOpenMenu] = useState<number | null>(null);

  const [deleteTarget, setDeleteTarget] =
    useState<Product | null>(null);

  const [editTarget, setEditTarget] =
    useState<Product | null>(null);


  const menuRef = useRef<HTMLDivElement | null>(null);



  useEffect(() => {

    function handleClickOutside(event: MouseEvent) {

      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node)
      ) {
        setOpenMenu(null);
      }

    }


    document.addEventListener(
      "mousedown",
      handleClickOutside
    );


    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };

  }, []);



  return (

    <div style={card}>

      <table style={table}>

        <thead>

          <tr>

            <th style={th}>
              <SortHeader
              title="produk"
              sortKey="name"
              currentKey={sortKey}
              direction={direction}
              onSort={(key) => {
                if (sortKey === key) {
                  setDirection(
                    direction === "asc"
                      ? "desc"
                      : "asc"
                  );
                } else {
                  setSortKey(key);
                  setDirection("asc");
                }
              }}
             />
            </th>

            <th style={th}>
            <SortHeader
              title="Kategori"
              sortKey="category"
              currentKey={sortKey}
              direction={direction}
              onSort={(key) => {
                if (sortKey === key) {
                  setDirection(
                    direction === "asc"
                      ? "desc"
                      : "asc"
                  );
                } else {
                  setSortKey(key);
                  setDirection("asc");
                }
              }}
             />
            </th>

            <th style={th}>
            <SortHeader
              title="Stok"
              sortKey="stock"
              currentKey={sortKey}
              direction={direction}
              onSort={(key) => {
                if (sortKey === key) {
                  setDirection(
                    direction === "asc"
                      ? "desc"
                      : "asc"
                  );
                } else {
                  setSortKey(key);
                  setDirection("asc");
                }
              }}
             />
            </th>

            <th style={th}>
              Ditambahkan
            </th>

            <th style={th}>
              Aksi
            </th>

          </tr>

        </thead>


        <tbody>

          {products.length === 0 ? (

            <tr>
              <td
                colSpan={5}
                style={empty}
              >
                Produk tidak ditemukan.
              </td>
            </tr>


          ) : (

            products.map((product) => (

              <tr key={product.id}>


                <td style={td}>
                  {product.name}
                </td>


                <td style={td}>
                  {translateCategory(product.category)}
                </td>


                <td style={td}>

                  <div>
                    {product.stock}
                  </div>

                  <div
                    style={
                      product.stock === 0
                        ? outStock
                        : product.stock <= 5
                        ? lowStock
                        : goodStock
                    }
                  >

                    {
                      product.stock === 0
                        ? "Stok Habis"
                        : product.stock <= 60
                        ? "Rendah"
                        : "Baik"
                    }

                  </div>

                </td>



                <td style={td}>
                  {product.created_at
                    ? new Date(product.created_at)
                        .toLocaleDateString()
                    : "-"
                  }
                </td>



                <td style={td}>


                  <button
                    style={menuButton}
                    onClick={() =>
                      setOpenMenu(
                        openMenu === product.id
                          ? null
                          : product.id
                      )
                    }
                  >
                    ⋮
                  </button>



                  {openMenu === product.id && (

                    <div
                      ref={menuRef}
                      style={menu}
                    >

                      <button
                        style={menuItem}
                        onClick={() => {
                          setEditTarget(product);
                          setOpenMenu(null);
                        }}
                      >
                        Edit
                      </button>


                      <button
                        style={deleteItem}
                        onClick={() => {
                          setDeleteTarget(product);
                          setOpenMenu(null);
                        }}
                      >
                        Hapus
                      </button>


                    </div>

                  )}


                </td>


              </tr>

            ))

          )}

        </tbody>

      </table>




      <EditProductDialog
        product={editTarget}
        onClose={() =>
          setEditTarget(null)
        }
        refresh={refresh}
        showToast={showToast}
      />

<AppDialog
  open={deleteTarget !== null}
  title="Delete Product"
  message={
    deleteTarget
      ? `Apakah anda yakin ingin menghapus? "${deleteTarget.name}"?`
      : ""
  }
  variant="danger"
  confirmText="Hapus"
  cancelText="Batal"
  showCancel
  onClose={() => setDeleteTarget(null)}
  onConfirm={async () => {
    if (deleteTarget) {
      await
      deleteProduct(deleteTarget.id);
      await refresh();
      showToast("Prduk berhasil dihapus.");
    }

    setDeleteTarget(null);
  }}
/>

    </div>

  );
}




const card = {
  background: "#1E293B",
  padding: 20,
  borderRadius: 12,
  overflowX: "auto" as const,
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
  position: "relative" as const,
};


const empty = {
  textAlign: "center" as const,
  padding: 30,
};



const menuButton = {
  background: "transparent",
  color: "white",
  border: "none",
  fontSize: 24,
  cursor: "pointer",
};



const menu = {
  position: "absolute" as const,
  right: 10,
  top: 40,
  background: "#0F172A",
  border: "1px solid #334155",
  borderRadius: 8,
  padding: 6,
  zIndex: 10,
};



const menuItem = {
  display: "block",
  width: "100%",
  padding: "8px 16px",
  background: "transparent",
  color: "white",
  border: "none",
  cursor: "pointer",
};



const deleteItem = {
  ...menuItem,
  color: "#EF4444",
};



const goodStock = {
  color: "#22C55E",
  fontSize: 12,
};


const lowStock = {
  color: "#FACC15",
  fontSize: 12,
};


const outStock = {
  color: "#EF4444",
  fontSize: 12,
};