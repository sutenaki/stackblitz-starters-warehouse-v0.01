"use client";

import { useEffect, useMemo, useState } from "react";
import { sortInventory } from "@/app/components/trail/SortInventory"
import { getProducts } from "@/lib/Supabase/products"
import type { Product } from "@/lib/Supabase/types"

import ProductToolbar from "./components/ProductToolbar";
import ProductTable from "./components/ProductTable";
import AddProductDialog from "./components/AddProductDialog";
import Pagination from "@/app/components/pagination/Pagination";
import Toast from "@/app/components/toast/Toast";
import { translateCategory } from "@/lib/translations/category";

export default function InventoryPage() {
  const [products, setProducts] = useState<Product[]>([]);

  const [open, setOpen] = useState(false);

  const [toastOpen, setToastOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const [search, setSearch] = useState("");

  const [category, setCategory] = useState("all");

  const [sortKey, setSortKey] = useState<
  "name" | "category" | "stock"
  >("name");

  const [direction, setDirection] = useState<
    "asc" | "desc"
  >("asc");

  const [currentPage, setCurrentPage] = useState(1);

  const ITEMS_PER_PAGE =10;

  const showToast =(message: string) => {
    setToastMessage(message);
    setToastOpen(true);
  };

  useEffect(() => {
    async function loadProducts() {
      const data = await
      getProducts();
      setProducts(data);
    }

    loadProducts();
  }, []);

  const filteredProducts = useMemo(() => {

    let filtered = [...products];

    // Search
    if (search) {
      filtered = filtered.filter((product) =>
        product.name
          .toLowerCase()
          .includes(search.toLowerCase())
      );
    }


    // Category
    if (category !== "all") {
      filtered = filtered.filter(
        (product) =>
          product.category === category
      );
    }

    filtered = sortInventory(
      filtered,
      sortKey as "name" | "stock" | "category",
      direction
    );

    return filtered;

  }, [
    products,
    search,
    category,
    sortKey,
    direction,
    ]);

  const paginatedProducts = filteredProducts.slice((currentPage - 1) *
  ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  useEffect(()=> {
    setCurrentPage(1);
  }, [search, category, sortKey]);
  
  return (
    <div style={{ padding: 24 }}>

      <ProductToolbar

        onAdd={() => setOpen(true)}

        search={search}
        setSearch={setSearch}

        category={category}
        setCategory={setCategory}


      />


      <ProductTable
      
        products={paginatedProducts}
        
        refresh={async () => {
          const data = await getProducts ();
          setProducts(data);
        }}

        showToast={showToast}

        sortKey={sortKey}
        setSortKey={setSortKey}
        direction={direction}
        setDirection={setDirection}
      />

      <Pagination
        currentPage={currentPage}

        totalItems={filteredProducts.length}
        itemsPerPage={ITEMS_PER_PAGE}
        onPageChange={setCurrentPage}/>

      <AddProductDialog

        open={open}

        onClose={() =>
          setOpen(false)
        }

        refresh={async () => {
          const data = await getProducts();
          setProducts(data);
        
          setOpen(false);
        
          showToast("Produk berhasil ditambahkan.");
        }}

      />

      <Toast
       open={toastOpen}
       message={toastMessage}
       variant="success"
       onClose={() => 
      setToastOpen(false)}
      />

    </div>
  );
}