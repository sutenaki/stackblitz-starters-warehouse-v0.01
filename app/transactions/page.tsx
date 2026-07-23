"use client";

import {useEffect, useState } from "react";
import { getTransactions, createTransaction, updateTransaction, } from "@/lib/Supabase/transactions";
import { getProducts, updateProduct, } from "@/lib/Supabase/products"
import { getTransactionItems, createTransactionItems, deleteTransactionItems, } from "@/lib/Supabase/TransactionsItems";
import { sortTransactions, transactionSortOptions, type TransactionSortKey } from "@/app/components/trail/SortTransaction";

import TransactionToolbar from "./components/TransactionToolbar";
import TransactionList from "./components/TransactionList";
import TransactionForm from "./components/TransactionForm";
import InvoiceDialog from "./components/InvoiceDialog";
import Toast from "@/app/components/toast/Toast";

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState<any[]>([]);

  const [search, setSearch] = useState("");
  const [type, setType] = useState("all");
  const [date, setDate] = useState("all");
  const [sort, setSort] = useState<TransactionSortKey>("newest");
  
  const [formOpen, setFormOpen] = useState(false);

  const [toastOpen, setToastOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState<any>(null);
  const [editingInvoice, setEditingInvoice] = useState<any>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    setToastOpen(true);
  };

  const refresh = async () => {
    const transactionRows = await getTransactions();
    const itemRows = await getTransactionItems();
  
    const combined = transactionRows.map((transaction) => ({
      ...transaction,
      items: itemRows.filter(
        (item) => item.transaction_id === transaction.id
      )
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

  const filteredInvoices = transactions.filter((invoice) => {
    const keyword = search.toLowerCase();

    const matchesSearch =
      invoice.customer.toLowerCase().includes(keyword) ||
      invoice.admin.toLowerCase().includes(keyword) ||
      invoice.items.some((item) =>
        item.productName.toLowerCase().includes(keyword)
      );

    const matchesType =
      type === "all" || invoice.type === type;

    const transactionDate = new Date(invoice.time);
    const today = new Date();

    let matchesDate = true;

    if (date === "today") {
      matchesDate =
        transactionDate.toDateString() ===
        today.toDateString();
    }

    if (date === "yesterday") {
      const yesterday = new Date(today);
      yesterday.setDate(today.getDate() - 1);

      matchesDate =
        transactionDate.toDateString() ===
        yesterday.toDateString();
    }

    if (date === "week") {
      const firstDay = new Date(today);
      firstDay.setDate(today.getDate() - today.getDay());

      matchesDate = transactionDate >= firstDay;
    }

    if (date === "month") {
      matchesDate =
        transactionDate.getMonth() === today.getMonth() &&
        transactionDate.getFullYear() ===
          today.getFullYear();
    }

    return (
      matchesSearch &&
      matchesType &&
      matchesDate
    );
  });

  const sortedInvoices =
  sortTransactions(
    filteredInvoices,
    sort,
  );
  

  return (
    <div style={{ padding: 24 }}>
      <TransactionToolbar
        onAdd={() => {
          setEditingInvoice(null);
          setFormOpen(true);
        }}
        search={search}
        setSearch={setSearch}
        type={type}
        setType={setType}
        date={date}
        setDate={setDate}
        sort={sort}
        setSort={setSort}

      sortOptions={transactionSortOptions}
      />

      <TransactionList
        title="Transaksi"
        invoices={sortedInvoices}
        onOpen={(invoice) => {
          setSelectedInvoice(invoice);
          setDialogOpen(true);
        }}
      />

      <InvoiceDialog
        open={dialogOpen}
        invoice={selectedInvoice}
        onClose={() => setDialogOpen(false)}
        onEdit={() => {
          setDialogOpen(false);
          setEditingInvoice(selectedInvoice);
          setFormOpen(true);
        }}
      />

      <TransactionForm
        open={formOpen}
        editingInvoice={editingInvoice}
        onClose={() => setFormOpen(false)}
        onSave={async (data) => {
          const transactionData = {
            customer: data.customer,
            admin: data.admin,
            type: data.type,
            notes: data.notes,
            time: editingInvoice
              ? editingInvoice.time
              : new Date().toISOString(),
          };
        
          if (editingInvoice) {
            await updateTransaction(
              editingInvoice.id,
              transactionData
            );
        
            await deleteTransactionItems(
              editingInvoice.id
            );
        
            await createTransactionItems(
              data.items.map((item: any) => ({
                transaction_id: editingInvoice.id,
                product_id: item.productId,
                product_name: item.productName,
                quantity: item.quantity,
              }))
            );

            const products = await
            getProducts();

            for (const item of data.items) {
              const product = products.find((p) => p.id === item.productId);

              if (!product) continue;

              await updateProduct(product.id,{
                stock:
                  data.type === "OUT"
                  ? product.stock - item.quantity
                  : product.stock + item.quantity
              });
            }
        
            showToast("Transaksi berhasil diperbarui.");
          } else {
            const transaction =
              await createTransaction(transactionData);

              const products = await
              getProducts();
  
              for (const item of data.items) {
                const product = products.find((p) => p.id === item.productId);
  
                if (!product) continue;
  
                await updateProduct(product.id,{
                  stock:
                    data.type === "OUT"
                    ? product.stock - item.quantity
                    : product.stock + item.quantity
                });
              }
        
            await createTransactionItems(
              data.items.map((item: any) => ({
                transaction_id: transaction.id,
                product_id: item.productId,
                product_name: item.productName,
                quantity: item.quantity,
              }))
            );
        
            showToast("Transaaksi berhasil disimpan.");
          }
        
          await refresh();
        
          setEditingInvoice(null);
          setFormOpen(false);
        }}      />

      <Toast
        open={toastOpen}
        message={toastMessage}
        variant="success"
        onClose={() => setToastOpen(false)}
        />
    </div>
  );
}