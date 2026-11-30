"use server";

import { redirect } from "next/navigation";
import { getSupabaseConfig } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

function leerCredenciales(formData: FormData) {
  if (!getSupabaseConfig()) redirect("/login");

  const email = formData.get("email");
  const password = formData.get("password");

  if (typeof email !== "string" || !email.trim() || typeof password !== "string" || !password) {
    redirect("/login?estado=campos");
  }

  return { email: email.trim(), password };
}

export async function ingresar(formData: FormData) {
  const credenciales = leerCredenciales(formData);
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(credenciales);

  if (error) {
    if (error.code === "email_not_confirmed") redirect("/login?estado=confirmar");
    redirect("/login?estado=ingreso");
  }

  redirect("/notas");
}

export async function registrar(formData: FormData) {
  const credenciales = leerCredenciales(formData);
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp(credenciales);

  if (error) {
    if (error.code === "weak_password") redirect("/login?estado=clave");
    redirect("/login?estado=registro");
  }

  if (!data.session) redirect("/login?estado=confirmar");
  redirect("/notas");
}
