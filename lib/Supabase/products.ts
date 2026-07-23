import { supabase } from "./client";
import type { Product } from "./types";

export async function getProducts() {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .order("id");

  console.log("DATA:", data);
  console.log("ERROR:", error);

  if (error) throw error;

  return data as Product[];
}
export async function createProduct(
  product: Omit<Product, "id">
) {
  const { error } = await supabase
    .from("products")
    .insert(product);

  if (error) throw error;
}

export async function updateProduct(
  id: number,
  product: Partial<Product>
) {
  const { error } = await supabase
    .from("products")
    .update(product)
    .eq("id", id);

  if (error) throw error;
}

export async function deleteProduct(id: number) {
  const { error } = await supabase
    .from("products")
    .delete()
    .eq("id", id);

  if (error) throw error;
}