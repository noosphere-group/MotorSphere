-- Pruebas pgTAP de perfiles y garaje: RLS, validaciones, VIN, triggers y cascadas.
-- Ejecutar con: supabase test db

begin;

select plan(21);

insert into auth.users (id, email) values
  ('11111111-1111-1111-1111-111111111111', 'ana@example.test'),
  ('22222222-2222-2222-2222-222222222222', 'beto@example.test');

select is(
  (select count(*)::int from public.profiles
    where id in ('11111111-1111-1111-1111-111111111111', '22222222-2222-2222-2222-222222222222')),
  2,
  'cada usuario nuevo recibe un perfil automáticamente'
);

set local role authenticated;
set local request.jwt.claims to '{"sub": "11111111-1111-1111-1111-111111111111", "role": "authenticated"}';

select lives_ok(
  $$ insert into public.vehicles (make, model, model_year, engine, vin, alias)
     values ('Toyota', 'Corolla', 2010, '1.8L', ' jtdbl40e599012345 ', 'Corolla de mamá') $$,
  'un usuario registra un vehículo propio'
);

select is(
  (select vin from public.vehicles where make = 'Toyota'),
  'JTDBL40E599012345',
  'el VIN se guarda en mayúsculas y sin espacios'
);

select throws_ok(
  $$ insert into public.vehicles (model, model_year) values ('Corolla', 2010) $$,
  '23502',
  null,
  'la marca es obligatoria'
);

select throws_ok(
  $$ insert into public.vehicles (make, model, model_year) values ('Toyota', 'Corolla', 1800) $$,
  '23514',
  null,
  'el año del modelo debe estar en un rango válido'
);

select throws_ok(
  $$ insert into public.vehicles (make, model, model_year, vin) values ('Toyota', 'Corolla', 2010, 'ABC') $$,
  '23514',
  null,
  'un VIN con longitud inválida se rechaza'
);

select throws_ok(
  $$ insert into public.vehicles (make, model, model_year, vin) values ('Toyota', 'Corolla', 2010, 'jtdbl40e599012345') $$,
  '23505',
  null,
  'una cuenta no puede repetir el mismo VIN'
);

set local request.jwt.claims to '{"sub": "22222222-2222-2222-2222-222222222222", "role": "authenticated"}';

select is(
  (select count(*)::int from public.vehicles),
  0,
  'otro usuario no ve los vehículos de Ana'
);

select throws_ok(
  $$ insert into public.vehicles (user_id, make, model, model_year)
     values ('11111111-1111-1111-1111-111111111111', 'Honda', 'Civic', 2015) $$,
  '42501',
  null,
  'no se puede registrar un vehículo a nombre de otro usuario'
);

select lives_ok(
  $$ insert into public.vehicles (make, model, model_year, vin)
     values ('Mazda', 'Mazda3', 2015, 'JTDBL40E599012345') $$,
  'el mismo VIN puede existir en cuentas distintas'
);

select is(
  (select count(*)::int from public.vehicles),
  1,
  'Beto solo ve su propio vehículo'
);

select is(
  (select count(*)::int from public.profiles),
  1,
  'cada usuario solo ve su propio perfil'
);

select lives_ok(
  $$ update public.vehicles set alias = 'Mi Mazda' where make = 'Mazda' $$,
  'un usuario puede editar su propio vehículo'
);

select is(
  (select alias from public.vehicles where make = 'Mazda'),
  'Mi Mazda',
  'el alias actualizado queda visible para su dueño'
);

select lives_ok(
  $$ delete from public.vehicles where make = 'Mazda' $$,
  'un usuario puede eliminar su propio vehículo'
);

select is(
  (select count(*)::int from public.vehicles where make = 'Mazda'),
  0,
  'el vehículo propio se elimina'
);

update public.vehicles set alias = 'hackeado' where make = 'Toyota';
delete from public.vehicles where make = 'Toyota';

reset role;

select is(
  (select alias from public.vehicles where make = 'Toyota'),
  'Corolla de mamá',
  'otro usuario no puede modificar vehículos ajenos'
);

select is(
  (select count(*)::int from public.vehicles where make = 'Toyota'),
  1,
  'otro usuario no puede eliminar vehículos ajenos'
);

set local role anon;

select throws_ok(
  'select count(*) from public.vehicles',
  '42501',
  null,
  'un usuario anónimo no tiene acceso a los vehículos'
);

reset role;

update public.vehicles set updated_at = '2000-01-01 00:00:00+00' where make = 'Toyota';

select isnt(
  (select updated_at from public.vehicles where make = 'Toyota'),
  '2000-01-01 00:00:00+00'::timestamptz,
  'el trigger actualiza updated_at en cada modificación'
);

delete from auth.users where id = '11111111-1111-1111-1111-111111111111';

select is(
  (select count(*)::int from public.vehicles where make = 'Toyota'),
  0,
  'al eliminar la cuenta se eliminan sus vehículos'
);

select * from finish();

rollback;
