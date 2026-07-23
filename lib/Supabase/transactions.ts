import { supabase } from "./client";
import type { Transaction } from "./types";

export async function getTransactions() {
  const { data, error } = await supabase
    .from("transactions")
    .select('*, transaction_items (*)')
    .order("id", { ascending: false });

  if (error) throw error;

  return data as Transaction[];
}

export async function createTransaction(
  transaction: Omit<Transaction, "id">
) {
  const { data, error } = await supabase
    .from("transactions")
    .insert(transaction)
    .select()
    .single();

  if (error) throw error;

  return data as Transaction;
}

export async function updateTransaction(
  id: number,
  transaction: Partial<Transaction>
) {
  const { error } = await supabase
    .from("transactions")
    .update(transaction)
    .eq("id", id);

  if (error) throw error;
}

export async function deleteTransaction(id: number) {
  const { error } = await supabase
    .from("transactions")
    .delete()
    .eq("id", id);

  if (error) throw error;
}