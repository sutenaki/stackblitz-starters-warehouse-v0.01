import { Transaction } from "@/lib/Supabase/types";
import { SortOption } from "./SortOption";

export const transactionSortOptions: SortOption[] = [
  {
    key: "customer",
    label: "Customer",
  },
  {
    key: "admin",
    label: "Admin",
  },
  {
    key: "type",
    label: "Type",
  },
  {
    key: "time",
    label: "Time",
  },
];


export type TransactionSortKey =
  | "customer"
  | "admin"
  | "type"
  | "time";


export function sortTransactions(
  transactions: Transaction[],
  key: TransactionSortKey,
  direction: "asc" | "desc"
) {
  return [...transactions].sort((a, b) => {
    const valueA = String(a[key]).toLowerCase();
    const valueB = String(b[key]).toLowerCase();

    if (valueA < valueB) {
      return direction === "asc" ? -1 : 1;
    }

    if (valueA > valueB) {
      return direction === "asc" ? 1 : -1;
    }

    return 0;
  });
}