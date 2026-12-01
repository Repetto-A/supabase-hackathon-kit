# Supabase Builder Day Rosario — instrucciones para tu agente

## Reglas del evento

- Duración: un día. [COMPLETAR: horario oficial de inicio y cierre].
- Entregables: una demo que se pueda mostrar y un pitch de 3 minutos.
- Criterios del jurado: [COMPLETAR: criterios oficiales y ponderación, si corresponde].
- Premios: [COMPLETAR: confirmación y detalle oficial, si corresponde].

## La regla principal

**Antes de actuar, leé los archivos de `/docs`. Después de cada decisión, actualizá ahí mismo el documento que corresponda y registrá qué se decidió y por qué en `docs/decisiones.md`.** El repo es la única fuente de verdad: no dejes decisiones solo en el chat.

Usá las [skills](.agents/skills/) para pasar de la idea al pitch. Si falta un dato de mercado o no tiene fuente con link, poné **sin dato**. No completes reglas oficiales por tu cuenta.

## Stack recomendado

Supabase (Auth, Postgres, Storage y Edge Functions) + Next.js + Vercel. Empezá con lo mínimo necesario para demostrar la idea.

- Activá RLS en todas las tablas de la app y probá que dos cuentas no vean datos ajenos. Para Storage, definí políticas de acceso acordes.
- Usá la clave pública (`publishable` o la `anon` heredada) con RLS. Nunca expongas `service_role` ni una clave secreta en el cliente, variables `NEXT_PUBLIC_*` o el repo.
- Para patrones de sesión y acceso, seguí las guías oficiales de [Auth en Next.js](https://supabase.com/docs/guides/auth/server-side/nextjs) y [RLS](https://supabase.com/docs/guides/database/postgres/row-level-security).

Escribí en español rioplatense: claro, corto y sin humo.
