import { redirect } from "next/navigation";
import { getSupabaseConfig } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";
import { crearNota, salir } from "./actions";

const mensajes = new Map([
  ["contenido", "Escribí una nota de entre 1 y 500 caracteres."],
  ["guardar", "No pudimos guardar la nota. Intentá de nuevo."],
  ["salida", "No pudimos cerrar la sesión. Intentá de nuevo."],
]);

export default async function Notas({
  searchParams,
}: {
  searchParams: Promise<{ estado?: string | string[] }>;
}) {
  if (!getSupabaseConfig()) redirect("/login");

  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  if (!data?.claims) redirect("/login");

  const { data: notas, error } = await supabase
    .from("notas")
    .select("id, contenido")
    .order("created_at", { ascending: false });
  const { estado } = await searchParams;
  const mensaje = typeof estado === "string" ? mensajes.get(estado) : undefined;

  return (
    <>
      <header className="encabezado">
        <h1>Tus notas</h1>
        <form action={salir}><button className="secundario">Cerrar sesión</button></form>
      </header>
      <p>Esta lista es privada: solo tu cuenta puede ver tus notas.</p>
      {mensaje && <p role="status" className="aviso">{mensaje}</p>}
      <form action={crearNota}>
        <label htmlFor="contenido">Nueva nota</label>
        <textarea id="contenido" name="contenido" rows={3} maxLength={500} required />
        <div className="acciones"><button type="submit">Guardar nota</button></div>
      </form>
      <section aria-labelledby="titulo-lista">
        <h2 id="titulo-lista">Guardadas</h2>
        {error ? (
          <p role="alert">No pudimos cargar las notas. Revisá la conexión y la migración.</p>
        ) : notas?.length ? (
          <ul className="notas">{notas.map((nota) => <li key={nota.id}>{nota.contenido}</li>)}</ul>
        ) : (
          <p>Todavía no tenés notas.</p>
        )}
      </section>
    </>
  );
}
