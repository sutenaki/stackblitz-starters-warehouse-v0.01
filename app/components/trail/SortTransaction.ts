import { Transaction } from "@/lib/Supabase/types";
import { SortOption } from "./SortOption";

export const transactionSortOptions: SortOption[] = [
  {
    key: "newest",
    label: "Newest",
  },
  {
    key: "oldest",
    label: "Oldest",
  },
  {
    key: "az",
    label: "Customer A–Z",
  },
  {
    key: "za",
    label: "Customer Z–A",
  },
];

export type TransactionSortKey =
  | "newest"
  | "oldest"
  | "az"
  | "za";

export function sortTransactions(
  transactions: Transaction[],
  key: TransactionSortKey
) {
  const sorted = [...transactions];

  switch (key) {
    case "newest":
      return sorted.sort(
        (a, b) =>
          new Date(b.time).getTime() -
          new Date(a.time).getTime()
      );

    case "oldest":
      return sorted.sort(
        (a, b) =>
          new Date(a.time).getTime() -
          new Date(b.time).getTime()
      );

    case "az":
      return sorted.sort((a, b) =>
        a.customer.localeCompare(b.customer)
      );

    case "za":
      return sorted.sort((a, b) =>
        b.customer.localeCompare(a.customer)
      );

    default:
      return sorted;
  }
}