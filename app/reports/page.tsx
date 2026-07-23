"use client";

import { useEffect, useState } from "react";
import { getTransactions } from "@/lib/Supabase/transactions";
import { getTransactionItems } from "@/lib/Supabase/TransactionsItems";
import { sortTransactions } from "@/app/components/trail/SortReport"

import ReportFilters from "./components/ReportFilters";
import ReportSummary from "./components/ReportSummary";
import ReportTable from "./components/ReportTable";

export default function ReportsPage() {
  const [transactions, setTransactions] = useState<any[]>([]);

  const [dateFilter, setDateFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");

  const [sortKey, setSortKey] = useState<
    "time" | "admin" | "customer" | "type"
  >("time");

  const [direction, setDirection] = useState<
    "asc" | "desc"
  >("desc");

  const filteredTransactions = transactions.filter((t) => {
    const transactionDate = new Date(t.time);
    const today = new Date();
  
    const matchesType =
      typeFilter === "all" ||
      t.type === typeFilter;
  
  
    let matchesDate = true;
  
  
    if (dateFilter === "today") {
      matchesDate =
        transactionDate.toDateString() ===
        today.toDateString();
    }
  
  
    if (dateFilter === "yesterday") {
      const yesterday = new Date(today);
      yesterday.setDate(today.getDate() - 1);
  
      matchesDate =
        transactionDate.toDateString() ===
        yesterday.toDateString();
    }
  
  
    if (dateFilter === "week") {
      const firstDay = new Date(today);
      firstDay.setDate(today.getDate() - today.getDay());
  
      matchesDate =
        transactionDate >= firstDay;
    }
  
  
    if (dateFilter === "month") {
      matchesDate =
        transactionDate.getMonth() === today.getMonth() &&
        transactionDate.getFullYear() === today.getFullYear();
    }
  
  
    return matchesDate && matchesType;
  });
  
  const refresh = async () => {
    const transactionRows = await getTransactions();
    const itemRows = await getTransactionItems();
  
    const combined = transactionRows.map((transaction) => ({
      ...transaction,
      items: itemRows
        .filter((item) => item.transaction_id === transaction.id)
        .map((item) => ({
          productId: item.product_id,
          productName: item.product_name,
          quantity: item.quantity,
        })),
    }));
  
    setTransactions(combined);
  };
  
  useEffect(() => {
    refresh();
  }, []);
  
  const sortedTransactions = sortTransactions(
    [...filteredTransactions],
    sortKey,
    direction
  );

  return (
    <div style={{ padding: 24 }}>
      <h1 style={{ marginBottom: 20 }}>Laporan</h1>

      <ReportFilters
       date={dateFilter}
       setDate={setDateFilter}
       type={typeFilter}
       setType={setTypeFilter}
      />

      <ReportSummary
        transactions={filteredTransactions}
      />

<ReportTable
  transactions={sortedTransactions}
  sortKey={sortKey}
  setSortKey={setSortKey}
  direction={direction}
  setDirection={setDirection}
/>
    </div>
  );
}