import { supabase } from "./client";
import type { Settings } from "./types";

export async function getSettings() {
  const { data, error } = await supabase
    .from("settings")
    .select("*")
    .single();

  if (error) throw error;

  return data as Settings;
}

export async function saveSettings(
  settings: Partial<Settings>
) {
  const { error } = await supabase
    .from("settings")
    .upsert({
      id: 1,
      ...settings,
    });

  if (error) throw error;
}