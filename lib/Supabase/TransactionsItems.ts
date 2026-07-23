import { supabase } from "./client";
import type { TransactionItem } from "./types";

export async function getTransactionItems(
  transactionId?: number
) {
  let query = supabase
    .from("transaction_items")
    .select("*")
    .order("id");

  if (transactionId) {
    query = query.eq("transaction_id", transactionId);
  }

  const { data, error } = await query;

  if (error) throw error;

  return data as TransactionItem[];
}

export async function createTransactionItems(
  items: Omit<TransactionItem, "id">[]
) {
  const { error } = await supabase
    .from("transaction_items")
    .insert(items);

  if (error) throw error;
}

export async function deleteTransactionItems(
  transactionId: number
) {
  const { error } = await supabase
    .from("transaction_items")
    .delete()
    .eq("transaction_id", transactionId);

  if (error) throw error;
}