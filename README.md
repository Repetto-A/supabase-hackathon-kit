# Supabase Hackathon Kit

Starter kit del **Supabase Builder Day Rosario**. Usá este repo como única fuente de verdad: de la idea a la demo y el pitch, lo que el equipo decide queda en `/docs`.

## Empezá con tu equipo

1. En GitHub, elegí [Use this template](https://github.com/Repetto-A/supabase-hackathon-kit/generate) y creá el repo de tu equipo. Clonalo con la URL que te da GitHub.
   Para mirar el kit sin crear un repo nuevo: `git clone https://github.com/Repetto-A/supabase-hackathon-kit.git`.
2. Abrí el repo con tu agente de IA y pedile: **«leé AGENTS.md y corré la skill brainstorm»**.
3. Elegí una idea, dejala en [docs/idea.md](docs/idea.md) y usá las [skills](.agents/skills/) para organizarte, construir y preparar el pitch.

El [ejemplo de equipo](ejemplos/equipo-demo/docs/) muestra una idea ficticia pasada por las siete skills. Las plantillas de tu equipo están en [docs/](docs/) y arrancan sin completar.

## Corré la app

Necesitás Node.js 22 o superior y pnpm 10. Corré los comandos desde la raíz:

```sh
cp .env.example app/.env.local
pnpm install
pnpm dev
```

Abrí http://localhost:3000. Sin configuración de Supabase, vas a ver cómo conectarlo. Para activar el login, elegí uno de estos caminos y reiniciá el servidor después de cambiar las variables.

### Proyecto nuevo de Supabase

1. Creá el proyecto. En el SQL Editor, ejecutá la [migración de notas](supabase/migrations/20261130000100_create_notas.sql) una vez. También podés aplicarla con `supabase link --project-ref <ref>` y `supabase db push` si preferís la CLI.
2. Completá `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` en `app/.env.local` con la URL y la clave **publishable** (o la **anon** heredada) del proyecto. Nunca pegues la clave de servicio.
3. En Authentication → URL Configuration, fijá **Site URL** en `http://localhost:3000` para esta prueba. Con **Confirm email** activado, editá el template **Confirm signup** para que el link apunte a:

   ```text
   {{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=email
   ```

   Si es un proyecto de prueba descartable, podés desactivar **Confirm email** para ingresar al registrarte sin esperar el correo. No desactives la confirmación en un proyecto real solo para resolver un problema de entrega.
4. Creá una cuenta, confirmá el correo si corresponde y entrá. Guardá una nota, recargá y comprobá que sigue ahí. Salí y entrá con otra cuenta: no debería ver esa nota.

### Supabase local

Con Docker y la [CLI de Supabase](https://supabase.com/docs/guides/local-development/cli/getting-started), corré `supabase start`. La CLI aplica la migración al iniciar por primera vez. Usá la URL de API y la clave pública que informa la CLI, no la clave de servicio. El entorno local no requiere confirmar el correo. Para repetir la prueba de políticas, corré `supabase test db` con el stack local levantado.

### Deploy en Vercel

Importá el repo como proyecto Next.js con `app` como directorio raíz. Configurá las mismas dos variables públicas. Aplicá la migración al proyecto Supabase que uses para el deploy. Si confirmás el correo, cambiá **Site URL** al dominio final y conservá la plantilla del paso anterior. Probá el acceso y las notas en esa URL.

## Cómo trabajar en equipo con sesiones compartidas

- Antes de pedirle algo a tu agente, hacé `git pull` en la rama compartida y pedile que lea `/docs`.
- Después de decidir, actualizá el documento correspondiente y registrá el motivo en [decisiones.md](docs/decisiones.md).
- Cada integrante commitea sus cambios de `/docs` y los comparte en el repo. Si se pisan, resuelvan el conflicto antes de seguir: el chat no reemplaza el registro.
