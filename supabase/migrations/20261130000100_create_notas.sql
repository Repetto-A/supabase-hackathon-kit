create table public.notas (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  contenido text not null check (char_length(btrim(contenido)) between 1 and 500),
  created_at timestamptz not null default now()
);

create index notas_user_id_idx on public.notas (user_id);

alter table public.notas enable row level security;

revoke all on public.notas from anon, authenticated;
grant select, insert, update, delete on public.notas to authenticated;

create policy "Leer notas propias"
  on public.notas for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "Crear notas propias"
  on public.notas for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Editar notas propias"
  on public.notas for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "Borrar notas propias"
  on public.notas for delete to authenticated
  using ((select auth.uid()) = user_id);
