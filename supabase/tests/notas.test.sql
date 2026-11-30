begin;

create extension if not exists pgtap with schema extensions;
set local search_path = public, extensions;
select plan(11);

insert into auth.users (id) values
  ('00000000-0000-0000-0000-000000000001'),
  ('00000000-0000-0000-0000-000000000002');

set local role authenticated;
set local request.jwt.claim.sub = '00000000-0000-0000-0000-000000000001';

select lives_ok(
  $$insert into public.notas (id, contenido) values ('00000000-0000-0000-0000-000000000003', 'Reservar libro')$$,
  'La primera cuenta puede crear una nota sin enviar user_id'
);
select is(
  (select contenido from public.notas where id = '00000000-0000-0000-0000-000000000003'),
  'Reservar libro',
  'La primera cuenta puede leer su nota'
);
select throws_ok(
  $$update public.notas set user_id = '00000000-0000-0000-0000-000000000002'
    where id = '00000000-0000-0000-0000-000000000003'$$,
  '42501', null, 'Una cuenta no puede transferir sus notas a otra'
);

set local request.jwt.claim.sub = '00000000-0000-0000-0000-000000000002';

select is_empty(
  $$select id from public.notas where id = '00000000-0000-0000-0000-000000000003'$$,
  'La segunda cuenta no puede leer la nota'
);
select is_empty(
  $$update public.notas set contenido = 'Cambio ajeno'
    where id = '00000000-0000-0000-0000-000000000003' returning id$$,
  'La segunda cuenta no puede editar la nota'
);
select is_empty(
  $$delete from public.notas where id = '00000000-0000-0000-0000-000000000003' returning id$$,
  'La segunda cuenta no puede borrar la nota'
);
select throws_ok(
  $$insert into public.notas (user_id, contenido)
    values ('00000000-0000-0000-0000-000000000001', 'Nota ajena')$$,
  '42501', null, 'La segunda cuenta no puede crear notas como la primera'
);

set local role anon;
reset request.jwt.claim.sub;

select throws_ok(
  $$select id from public.notas$$,
  '42501', null, 'Una consulta anónima no puede leer notas'
);

set local role authenticated;
set local request.jwt.claim.sub = '00000000-0000-0000-0000-000000000001';

select is(
  (select contenido from public.notas where id = '00000000-0000-0000-0000-000000000003'),
  'Reservar libro', 'Los intentos de la segunda cuenta no cambiaron la nota'
);
select results_eq(
  $$update public.notas set contenido = 'Reservar libro para el jueves'
    where id = '00000000-0000-0000-0000-000000000003' returning contenido$$,
  $$values ('Reservar libro para el jueves'::text)$$,
  'La primera cuenta puede editar su nota'
);
select results_eq(
  $$delete from public.notas where id = '00000000-0000-0000-0000-000000000003' returning contenido$$,
  $$values ('Reservar libro para el jueves'::text)$$,
  'La primera cuenta puede borrar su nota'
);

select * from finish();
rollback;
