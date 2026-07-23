import { Product } from "@/lib/Supabase/types";
import { SortOption } from "./SortOption";

export const inventorySortOptions: SortOption[] = [
  {
    key: "name",
    label: "Product Name",
  },
  {
    key: "stock",
    label: "Stock",
  },
  {
    key: "category",
    label: "Category",
  },
];

export type InventorySortKey =
  | "name"
  | "stock"
  | "category";


export function sortInventory(
  products: Product[],
  key: InventorySortKey,
  direction: "asc" | "desc"
) {
  return [...products].sort((a, b) => {
    const valueA = a[key];
    const valueB = b[key];

    if (valueA < valueB) {
      return direction === "asc" ? -1 : 1;
    }

    if (valueA > valueB) {
      return direction === "asc" ? 1 : -1;
    }

    return 0;
  });
}