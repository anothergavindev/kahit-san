-- Tables were created by postgres; API roles need explicit grants.
-- RLS stays on with no policies, so anon/authenticated still cannot read or write.
grant select, insert, delete on table public.rooms to service_role;
grant select, insert, delete on table public.members to service_role;
