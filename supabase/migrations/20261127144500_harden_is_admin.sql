-- Endurecimiento: is_admin() solo es necesario para usuarios autenticados.
revoke execute on function public.is_admin() from anon;
