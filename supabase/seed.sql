-- Development fixtures for the two Clerk teams used in the dashboard check.
begin;

insert into private.organizations (id) values
  ('org_3MdhlZ8uCRfEAFckOw6444NLKKe'),
  ('org_3Mg5KRpvWrngrWBAdo61fDsbjVj')
on conflict (id) do nothing;

insert into public.projects (organization_id, repository) values
  ('org_3MdhlZ8uCRfEAFckOw6444NLKKe', 'LikhitaDangeti/Repogrid'),
  ('org_3Mg5KRpvWrngrWBAdo61fDsbjVj', 'supabase/supabase-js')
on conflict (organization_id, repository) do nothing;

insert into public.analyses (organization_id, id, project_id, status, created_at)
select p.organization_id, s.id::uuid, p.id, s.status, s.created_at::timestamptz
from (values
  ('org_3MdhlZ8uCRfEAFckOw6444NLKKe', 'LikhitaDangeti/Repogrid', 'a0000000-0000-4000-8000-000000000001', 'completed', '2026-11-27 03:00:00+00'),
  ('org_3Mg5KRpvWrngrWBAdo61fDsbjVj', 'supabase/supabase-js', 'a0000000-0000-4000-8000-000000000002', 'queued', '2026-11-27 04:00:00+00')
) as s(org_id, repository, id, status, created_at)
join public.projects p on (p.organization_id, p.repository) = (s.org_id, s.repository)
on conflict (organization_id, id) do nothing;

commit;
