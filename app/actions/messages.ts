"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function getContactMessages() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("contact_messages")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching messages:", error);
    return { messages: [], error: error.message };
  }

  return { messages: data, error: null };
}

export async function markAsRead(id: string) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("contact_messages")
    .update({ read: true })
    .eq("id", id);

  if (error) {
    return { success: false, error: error.message };
  }

  revalidatePath("/admin/mensajes");
  return { success: true, error: null };
}

export async function deleteMessage(id: string) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("contact_messages")
    .delete()
    .eq("id", id);

  if (error) {
    return { success: false, error: error.message };
  }

  revalidatePath("/admin/mensajes");
  return { success: true, error: null };
}
