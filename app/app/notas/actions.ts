"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getSupabaseConfig } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

export async function crearNota(formData: FormData) {
  if (!getSupabaseConfig()) redirect("/login");

  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  if (!data?.claims) redirect("/login");

  const valor = formData.get("contenido");
  const contenido = typeof valor === "string" ? valor.trim() : "";
  if (!contenido || contenido.length > 500) redirect("/notas?estado=contenido");

  const { error } = await supabase.from("notas").insert({ contenido });
  if (error) redirect("/notas?estado=guardar");

  revalidatePath("/notas");
  redirect("/notas");
}

export async function salir() {
  if (!getSupabaseConfig()) redirect("/login");

  const supabase = await createClient();
  const { error } = await supabase.auth.signOut({ scope: "local" });
  if (error) redirect("/notas?estado=salida");

  redirect("/login");
}
