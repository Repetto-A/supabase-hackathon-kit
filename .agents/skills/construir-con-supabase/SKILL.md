---
name: construir-con-supabase
description: Prepará Supabase Auth, migraciones con RLS y el deploy en Vercel.
---

# Construir con supabase

Leé `AGENTS.md` y `/docs` antes de empezar.

1. Usá el scaffold de `/app` y seguí el README para conectar un proyecto nuevo y aplicar la migración. Probá crear una cuenta, ingresar y guardar una nota.
2. Modelá lo mínimo para la demo en nuevas migraciones bajo `supabase/migrations`. Activá RLS en cada tabla antes de exponerla, definí políticas para los roles necesarios y probá acceso propio y denegación entre dos usuarios.
3. En Vercel, importá el repo con Next.js y poné `app` como directorio raíz. Cargá solo la URL y la clave pública de Supabase en las variables `NEXT_PUBLIC_*`; no uses `service_role` en el navegador.
4. Configurá las URLs de Auth para el dominio final y volvé a probar el flujo en el deploy. Registrá en el tablero las tareas de Auth, RLS y deploy con qué quedó verificado o bloqueado.

Actualiza: docs/tareas.md
