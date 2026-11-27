-- Prueba de seguridad RLS / privilegios de PUNO NEXUS.
-- Crea identidades ficticias SIN contraseña, ejecuta cada comprobación con el rol
-- real de PostgREST (anon / authenticated + claims JWT) y al final lanza una
-- excepción que REVIERTE todo: no quedan usuarios ni reportes en la base.
do $$
declare
  u1 uuid := gen_random_uuid();
  u2 uuid := gen_random_uuid();
  adm uuid := gen_random_uuid();
  r1 uuid; r2 uuid; n int; ok text := ''; v text;
begin
  insert into auth.users (id, email, aud, role, raw_user_meta_data) values
    (u1, 'rls-u1@test.invalid', 'authenticated', 'authenticated', '{"display_name":"Ciudadano 1","role":"admin"}'),
    (u2, 'rls-u2@test.invalid', 'authenticated', 'authenticated', '{"display_name":"Ciudadano 2"}'),
    (adm, 'rls-admin@test.invalid', 'authenticated', 'authenticated', '{"display_name":"Admin"}');
  update public.profiles set role = 'admin' where id = adm; -- procedimiento privilegiado
  select role into v from public.profiles where id = u1;
  if v <> 'user' then raise exception 'FALLO: metadatos de registro otorgaron rol %', v; end if;
  ok := ok || E'\n✓ el rol de registro ignora metadatos del cliente (user)';

  -- Visitante
  perform set_config('role', 'anon', true);
  perform set_config('request.jwt.claims', '{"role":"anon"}', true);
  select count(*) into n from public.transport_edges;
  if n < 30 then raise exception 'FALLO: anon no lee edges'; end if;
  ok := ok || E'\n✓ visitante lee la red pública (' || n || ' conexiones)';
  begin
    insert into public.incident_reports (edge_id, incident_type, description, severity) values ('e01', 'accident', 'intento anónimo de reporte', 'low');
    raise exception 'FALLO: anon creó reporte';
  exception when insufficient_privilege or not_null_violation then ok := ok || E'\n✓ visitante no puede crear reportes';
  end;
  begin
    select count(*) into n from public.incident_reports;
    raise exception 'FALLO: anon leyó incident_reports';
  exception when insufficient_privilege then ok := ok || E'\n✓ visitante no accede a la tabla de reportes';
  end;
  begin
    select count(*) into n from public.profiles;
    raise exception 'FALLO: anon leyó perfiles';
  exception when insufficient_privilege then ok := ok || E'\n✓ visitante no accede a perfiles';
  end;

  -- Usuario 1
  perform set_config('role', 'authenticated', true);
  perform set_config('request.jwt.claims', json_build_object('sub', u1, 'role', 'authenticated')::text, true);
  insert into public.incident_reports (edge_id, incident_type, description, severity) values ('e02', 'road_block', 'Bloqueo de prueba en el acceso norte', 'high') returning id into r1;
  insert into public.incident_reports (edge_id, incident_type, description, severity) values ('e13', 'accident', 'Accidente de prueba en vía a Lampa', 'low') returning id into r2;
  select status into v from public.incident_reports where id = r1;
  if v <> 'pending' then raise exception 'FALLO: estado inicial %', v; end if;
  ok := ok || E'\n✓ usuario crea reportes propios en estado pending';
  begin
    insert into public.incident_reports (edge_id, incident_type, description, severity, status) values ('e01', 'accident', 'intento validado directo', 'low', 'validated');
    raise exception 'FALLO: usuario creó reporte validado';
  exception when insufficient_privilege then ok := ok || E'\n✓ usuario no puede crear reportes en estado validated';
  end;
  begin
    insert into public.incident_reports (reporter_id, edge_id, incident_type, description, severity) values (u2, 'e01', 'accident', 'suplantación de reportante', 'low');
    raise exception 'FALLO: usuario suplantó reporter_id';
  exception when insufficient_privilege then ok := ok || E'\n✓ usuario no puede fijar otro reporter_id';
  end;
  begin
    update public.incident_reports set status = 'validated' where id = r1;
    raise exception 'FALLO: usuario modificó estado';
  exception when insufficient_privilege then ok := ok || E'\n✓ usuario no puede modificar campos administrativos';
  end;
  begin
    update public.profiles set role = 'admin' where id = u1;
    raise exception 'FALLO: usuario se asignó admin';
  exception when insufficient_privilege then ok := ok || E'\n✓ usuario no puede asignarse el rol admin';
  end;
  update public.profiles set display_name = 'Ciudadano Uno' where id = u1;
  ok := ok || E'\n✓ usuario puede editar su nombre visible';
  begin
    update public.transport_edges set base_cost_pen = 0 where id = 'e01';
    raise exception 'FALLO: usuario modificó la red';
  exception when insufficient_privilege then ok := ok || E'\n✓ usuario no puede modificar nodos/conexiones';
  end;
  begin
    perform public.validate_incident(r1, 'blocked', null, null);
    raise exception 'FALLO: usuario validó';
  exception when insufficient_privilege then ok := ok || E'\n✓ usuario no puede moderar (RPC rechaza)';
  end;
  select count(*) into n from public.get_active_incidents();
  if n <> 0 then raise exception 'FALLO: pendiente aparece público'; end if;
  ok := ok || E'\n✓ reportes pendientes no aparecen en la proyección pública';

  -- Usuario 2
  perform set_config('request.jwt.claims', json_build_object('sub', u2, 'role', 'authenticated')::text, true);
  select count(*) into n from public.incident_reports where reporter_id = u1;
  if n <> 0 then raise exception 'FALLO: u2 ve reportes de u1'; end if;
  select count(*) into n from public.profiles where id = u1;
  if n <> 0 then raise exception 'FALLO: u2 ve perfil de u1'; end if;
  ok := ok || E'\n✓ usuario no ve reportes ni perfiles de otro usuario';

  -- Administrador
  perform set_config('request.jwt.claims', json_build_object('sub', adm, 'role', 'authenticated')::text, true);
  select count(*) into n from public.incident_reports where id in (r1, r2);
  if n <> 2 then raise exception 'FALLO: admin no ve reportes'; end if;
  perform public.validate_incident(r1, 'blocked', null, 'Verificado');
  perform public.reject_incident(r2, 'Duplicado');
  begin
    perform public.validate_incident(r1, 'blocked', null, null);
    raise exception 'FALLO: doble validación';
  exception when raise_exception then
    if sqlerrm like 'FALLO%' then raise; end if;
    ok := ok || E'\n✓ transición inválida rechazada (validated → validated)';
  end;
  ok := ok || E'\n✓ admin valida y rechaza reportes';

  perform set_config('role', 'anon', true);
  perform set_config('request.jwt.claims', '{"role":"anon"}', true);
  select count(*) into n from public.get_active_incidents() where id = r1;
  if n <> 1 then raise exception 'FALLO: validado no es público'; end if;
  select count(*) into n from public.get_active_incidents() where id = r2;
  if n <> 0 then raise exception 'FALLO: rechazado es público'; end if;
  select count(*) into n from public.network_events where incident_id = r1;
  ok := ok || E'\n✓ incidente validado visible públicamente; rechazado no (' || n || ' evento de red)';

  perform set_config('role', 'authenticated', true);
  perform set_config('request.jwt.claims', json_build_object('sub', adm, 'role', 'authenticated')::text, true);
  perform public.resolve_incident(r1, 'Vía despejada');
  select count(*) into n from public.get_active_incidents();
  if n <> 0 then raise exception 'FALLO: resuelto sigue activo'; end if;
  select count(*) into n from public.incident_reports where id = r1 and status = 'resolved' and resolved_by = adm;
  if n <> 1 then raise exception 'FALLO: historial de resolución'; end if;
  ok := ok || E'\n✓ admin resuelve; historial conservado y deja de ser activo';

  raise exception 'RESULTADO (transacción revertida):%', ok;
end;
$$;
