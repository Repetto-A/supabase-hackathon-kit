import { redirect } from "next/navigation";
import { getSupabaseConfig } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";
import { ingresar, registrar } from "./actions";

const mensajes = new Map([
  ["clave", "Elegí una contraseña que cumpla los requisitos del proyecto."],
  ["ingreso", "No pudimos iniciar sesión. Revisá el correo y la contraseña."],
  ["registro", "No pudimos crear la cuenta. Revisá los datos o intentá más tarde."],
  ["confirmar", "Si hay un registro pendiente para ese correo, abrí el enlace de confirmación antes de ingresar."],
  ["enlace", "El enlace de confirmación no es válido o venció."],
]);

export default async function Login({
  searchParams,
}: {
  searchParams: Promise<{ estado?: string | string[] }>;
}) {
  if (!getSupabaseConfig()) {
    return (
      <>
        <h1>Conectá Supabase</h1>
        <p>
          Copiá <code>.env.example</code> a <code>app/.env.local</code>,
          completá la URL y la clave pública, y reiniciá el servidor.
          Seguí el README para aplicar la migración y configurar el login.
        </p>
      </>
    );
  }

  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  if (data?.claims) redirect("/notas");

  const { estado } = await searchParams;
  const mensaje = typeof estado === "string" ? mensajes.get(estado) : undefined;
  const avisoCorreo = estado === "campos" || estado === "falta-correo"
    ? "Completá el correo."
    : estado === "formato-correo" ? "Ingresá un correo válido." : undefined;
  const avisoClave = estado === "campos" || estado === "falta-clave"
    ? "Completá la contraseña."
    : undefined;

  return (
    <>
      <h1>Entrá a tus notas</h1>
      <p>Ingresá con tu cuenta o creá una con tu correo y contraseña.</p>
      {mensaje && <p role="status" className="aviso">{mensaje}</p>}
      <form action={ingresar} noValidate>
        <label htmlFor="email">Correo</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          aria-invalid={avisoCorreo ? true : undefined}
          aria-describedby={avisoCorreo ? "aviso-correo" : undefined}
        />
        {avisoCorreo && <p id="aviso-correo" role="alert" className="aviso">{avisoCorreo}</p>}
        <label htmlFor="password">Contraseña</label>
        <input
          id="password"
          name="password"
          type="password"
          required
          aria-invalid={avisoClave ? true : undefined}
          aria-describedby={avisoClave ? "aviso-clave" : undefined}
        />
        {avisoClave && <p id="aviso-clave" role="alert" className="aviso">{avisoClave}</p>}
        <div className="acciones">
          <button type="submit">Ingresar</button>
          <button type="submit" className="secundario" formAction={registrar}>Crear cuenta</button>
        </div>
      </form>
    </>
  );
}
