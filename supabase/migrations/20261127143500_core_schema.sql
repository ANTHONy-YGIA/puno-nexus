-- PUNO NEXUS · Esquema principal, integridad, RLS y operaciones administrativas protegidas.

-- ───────────────────────── Perfiles ─────────────────────────
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null check (char_length(display_name) between 1 and 60),
  role text not null default 'user' check (role in ('user', 'admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Comprobación de rol para políticas y RPC (SECURITY DEFINER evita recursión RLS).
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin');
$$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated, anon;

-- Creación automática del perfil. El rol SIEMPRE es 'user'; solo se toma el nombre visible de los metadatos.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    left(coalesce(nullif(trim(new.raw_user_meta_data ->> 'display_name'), ''), split_part(new.email, '@', 1), 'Usuario'), 60)
  );
  return new;
end;
$$;
revoke all on function public.handle_new_user() from public, anon, authenticated;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create trigger profiles_touch before update on public.profiles
  for each row execute function public.touch_updated_at();

alter table public.profiles enable row level security;

create policy "profiles: leer el propio o admin" on public.profiles
  for select to authenticated
  using (id = (select auth.uid()) or (select public.is_admin()));

create policy "profiles: actualizar el propio" on public.profiles
  for update to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

-- Privilegios de columna: el cliente solo puede modificar display_name (nunca role).
revoke all on public.profiles from anon, authenticated;
grant select on public.profiles to authenticated;
grant update (display_name) on public.profiles to authenticated;

-- ───────────────────────── Red de transporte ─────────────────────────
create table public.transport_nodes (
  id text primary key check (id ~ '^[a-z0-9_]{2,40}$'),
  name text not null,
  latitude double precision not null check (latitude between -90 and 90),
  longitude double precision not null check (longitude between -180 and 180),
  node_type text not null check (node_type in ('city', 'town', 'port', 'island', 'junction')),
  province text not null,
  source text not null default 'OpenStreetMap (coordenadas aproximadas)',
  created_at timestamptz not null default now()
);

create table public.transport_edges (
  id text primary key check (id ~ '^[a-z0-9_]{2,40}$'),
  source_node_id text not null references public.transport_nodes (id),
  target_node_id text not null references public.transport_nodes (id),
  distance_km numeric(7, 2) not null check (distance_km >= 0),
  base_duration_minutes numeric(7, 2) not null check (base_duration_minutes > 0),
  base_cost_pen numeric(8, 2) not null check (base_cost_pen >= 0),
  transport_mode text not null check (transport_mode in ('road', 'lake', 'walk')),
  base_operational boolean not null default true,
  geometry jsonb,
  source text not null default 'Estimación Puno Nexus',
  is_estimated boolean not null default true,
  created_at timestamptz not null default now(),
  check (source_node_id <> target_node_id)
);
create index transport_edges_source_idx on public.transport_edges (source_node_id);
create index transport_edges_target_idx on public.transport_edges (target_node_id);

alter table public.transport_nodes enable row level security;
alter table public.transport_edges enable row level security;
create policy "nodes: lectura pública" on public.transport_nodes for select to anon, authenticated using (true);
create policy "edges: lectura pública" on public.transport_edges for select to anon, authenticated using (true);
revoke all on public.transport_nodes, public.transport_edges from anon, authenticated;
grant select on public.transport_nodes, public.transport_edges to anon, authenticated;

-- ───────────────────────── Reportes ciudadanos ─────────────────────────
create table public.incident_reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  edge_id text not null references public.transport_edges (id),
  incident_type text not null check (incident_type in ('road_block', 'congestion', 'accident', 'roadworks', 'weather', 'lake_disruption', 'other')),
  description text not null check (char_length(trim(description)) between 10 and 500),
  severity text not null check (severity in ('low', 'medium', 'high')),
  status text not null default 'pending' check (status in ('pending', 'validated', 'rejected', 'resolved')),
  impact_type text check (impact_type in ('blocked', 'congestion', 'informational')),
  congestion_factor numeric(3, 2) check (congestion_factor between 1.0 and 3.0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  reviewed_by uuid references public.profiles (id),
  reviewed_at timestamptz,
  moderation_note text check (char_length(moderation_note) <= 500),
  resolved_by uuid references public.profiles (id),
  resolved_at timestamptz,
  check (status = 'pending' or reviewed_at is not null),
  check (status not in ('validated', 'resolved') or impact_type is not null),
  check (impact_type is distinct from 'congestion' or congestion_factor is not null),
  check (status <> 'resolved' or resolved_at is not null)
);
create index incident_reports_status_idx on public.incident_reports (status);
create index incident_reports_reporter_idx on public.incident_reports (reporter_id);
create index incident_reports_edge_idx on public.incident_reports (edge_id);
create index incident_reports_created_idx on public.incident_reports (created_at desc);

create trigger incident_reports_touch before update on public.incident_reports
  for each row execute function public.touch_updated_at();

alter table public.incident_reports enable row level security;

create policy "reports: crear propios en pendiente" on public.incident_reports
  for insert to authenticated
  with check (reporter_id = (select auth.uid()) and status = 'pending' and reviewed_by is null and impact_type is null);

create policy "reports: leer propios o admin" on public.incident_reports
  for select to authenticated
  using (reporter_id = (select auth.uid()) or (select public.is_admin()));

-- Sin política UPDATE/DELETE para clientes: las transiciones solo ocurren vía RPC protegidas.
revoke all on public.incident_reports from anon, authenticated;
grant select on public.incident_reports to authenticated;
grant insert (edge_id, incident_type, description, severity) on public.incident_reports to authenticated;

-- ───────────────────────── Eventos de red (señal pública para Realtime) ─────────────────────────
-- No contiene datos personales: solo avisa de que la red operativa cambió para que los
-- clientes vuelvan a consultar la proyección pública autorizada.
create table public.network_events (
  id bigint generated always as identity primary key,
  incident_id uuid not null references public.incident_reports (id) on delete cascade,
  action text not null check (action in ('validated', 'rejected', 'resolved')),
  created_at timestamptz not null default now()
);
create index network_events_created_idx on public.network_events (created_at desc);
create index network_events_incident_idx on public.network_events (incident_id);
alter table public.network_events enable row level security;
create policy "events: lectura pública" on public.network_events for select to anon, authenticated using (true);
revoke all on public.network_events from anon, authenticated;
grant select on public.network_events to anon, authenticated;
alter publication supabase_realtime add table public.network_events;

-- ───────────────────────── Proyección pública de incidentes activos ─────────────────────────
create or replace function public.get_active_incidents()
returns table (
  id uuid,
  edge_id text,
  incident_type text,
  impact_type text,
  congestion_factor numeric,
  severity text,
  description text,
  validated_at timestamptz
)
language sql
stable
security definer
set search_path = ''
as $$
  select r.id, r.edge_id, r.incident_type, r.impact_type, r.congestion_factor, r.severity, r.description, r.reviewed_at
  from public.incident_reports r
  where r.status = 'validated'
  order by r.reviewed_at desc;
$$;
revoke all on function public.get_active_incidents() from public;
grant execute on function public.get_active_incidents() to anon, authenticated;

-- ───────────────────────── Moderación administrativa ─────────────────────────
create or replace function public.validate_incident(p_id uuid, p_impact text, p_factor numeric default null, p_note text default null)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.is_admin() then raise exception 'No autorizado' using errcode = '42501'; end if;
  if p_impact not in ('blocked', 'congestion', 'informational') then raise exception 'Impacto no válido'; end if;
  if p_impact = 'congestion' and (p_factor is null or p_factor < 1 or p_factor > 3) then
    raise exception 'El factor de congestión debe estar entre 1.0 y 3.0';
  end if;
  update public.incident_reports
     set status = 'validated', impact_type = p_impact,
         congestion_factor = case when p_impact = 'congestion' then p_factor else null end,
         reviewed_by = auth.uid(), reviewed_at = now(), moderation_note = nullif(trim(p_note), '')
   where id = p_id and status = 'pending';
  if not found then raise exception 'El reporte no existe o ya no está pendiente'; end if;
  insert into public.network_events (incident_id, action) values (p_id, 'validated');
end;
$$;

create or replace function public.reject_incident(p_id uuid, p_note text default null)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.is_admin() then raise exception 'No autorizado' using errcode = '42501'; end if;
  update public.incident_reports
     set status = 'rejected', reviewed_by = auth.uid(), reviewed_at = now(), moderation_note = nullif(trim(p_note), '')
   where id = p_id and status = 'pending';
  if not found then raise exception 'El reporte no existe o ya no está pendiente'; end if;
  insert into public.network_events (incident_id, action) values (p_id, 'rejected');
end;
$$;

create or replace function public.resolve_incident(p_id uuid, p_note text default null)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.is_admin() then raise exception 'No autorizado' using errcode = '42501'; end if;
  update public.incident_reports
     set status = 'resolved', resolved_by = auth.uid(), resolved_at = now(),
         moderation_note = coalesce(nullif(trim(p_note), ''), moderation_note)
   where id = p_id and status = 'validated';
  if not found then raise exception 'El incidente no existe o no está activo'; end if;
  insert into public.network_events (incident_id, action) values (p_id, 'resolved');
end;
$$;

revoke all on function public.validate_incident(uuid, text, numeric, text) from public, anon;
revoke all on function public.reject_incident(uuid, text) from public, anon;
revoke all on function public.resolve_incident(uuid, text) from public, anon;
grant execute on function public.validate_incident(uuid, text, numeric, text) to authenticated;
grant execute on function public.reject_incident(uuid, text) to authenticated;
grant execute on function public.resolve_incident(uuid, text) to authenticated;
