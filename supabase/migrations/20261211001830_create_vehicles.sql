-- Garaje: vehículos asociados a cada cuenta. Glosario y tratamiento de VIN en docs/backend/garaje.md.

create function public.normalize_vehicle_vin()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.vin := nullif(upper(regexp_replace(new.vin, '[[:space:]-]', '', 'g')), '');
  return new;
end;
$$;

revoke execute on function public.normalize_vehicle_vin() from public, anon, authenticated;

create table public.vehicles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  make text not null check (char_length(btrim(make)) between 1 and 60),
  model text not null check (char_length(btrim(model)) between 1 and 80),
  model_year smallint not null check (model_year between 1900 and 2100),
  engine text check (engine is null or char_length(btrim(engine)) between 1 and 80),
  trim_level text check (trim_level is null or char_length(btrim(trim_level)) between 1 and 80),
  vin text check (vin is null or vin ~ '^[A-Z0-9]{11,17}$'),
  alias text check (alias is null or char_length(btrim(alias)) between 1 and 60),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on column public.vehicles.vin is 'VIN opcional. Se normaliza a mayúsculas sin espacios ni guiones. Solo lo ve su dueño (RLS).';

create index vehicles_user_id_created_at_idx on public.vehicles (user_id, created_at desc);

create unique index vehicles_user_id_vin_key on public.vehicles (user_id, vin) where vin is not null;

create trigger vehicles_normalize_vin
before insert or update of vin on public.vehicles
for each row execute function public.normalize_vehicle_vin();

create trigger vehicles_set_updated_at
before update on public.vehicles
for each row execute function public.set_updated_at();

alter table public.vehicles enable row level security;

revoke all on public.vehicles from anon, authenticated;
grant select, delete on public.vehicles to authenticated;
grant insert (user_id, make, model, model_year, engine, trim_level, vin, alias) on public.vehicles to authenticated;
grant update (make, model, model_year, engine, trim_level, vin, alias) on public.vehicles to authenticated;

create policy "vehicles_select_own" on public.vehicles
  for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "vehicles_insert_own" on public.vehicles
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy "vehicles_update_own" on public.vehicles
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "vehicles_delete_own" on public.vehicles
  for delete to authenticated
  using ((select auth.uid()) = user_id);
