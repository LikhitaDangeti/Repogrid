create schema if not exists private;

create table private.organizations (
  id text primary key check (id <> '')
);
alter table private.organizations enable row level security;
revoke all on private.organizations from public, anon, authenticated;

create table public.projects (
  organization_id text not null references private.organizations (id) on delete cascade,
  id uuid not null default gen_random_uuid(),
  repository text not null,
  primary key (organization_id, id),
  unique (organization_id, repository)
);

create table public.analyses (
  organization_id text not null references private.organizations (id) on delete cascade,
  id uuid not null default gen_random_uuid(),
  project_id uuid not null,
  status text not null check (status in ('queued', 'running', 'completed', 'failed')),
  created_at timestamptz not null default now(),
  primary key (organization_id, id),
  foreign key (organization_id, project_id) references public.projects (organization_id, id) on delete cascade
);
create index analyses_recent on public.analyses (organization_id, created_at desc, id desc);
create index analyses_project on public.analyses (organization_id, project_id);

create table public.files (
  organization_id text not null references private.organizations (id) on delete cascade,
  analysis_id uuid not null,
  id uuid not null default gen_random_uuid(),
  path text not null,
  primary key (organization_id, analysis_id, id),
  unique (organization_id, analysis_id, path),
  foreign key (organization_id, analysis_id) references public.analyses (organization_id, id) on delete cascade
);

create table public.edges (
  organization_id text not null references private.organizations (id) on delete cascade,
  analysis_id uuid not null,
  source_file_id uuid not null,
  target_file_id uuid not null,
  primary key (organization_id, analysis_id, source_file_id, target_file_id),
  foreign key (organization_id, analysis_id, source_file_id) references public.files (organization_id, analysis_id, id) on delete cascade,
  foreign key (organization_id, analysis_id, target_file_id) references public.files (organization_id, analysis_id, id) on delete cascade
);
create index edges_target on public.edges (organization_id, analysis_id, target_file_id);

create table public.routes (
  organization_id text not null references private.organizations (id) on delete cascade,
  analysis_id uuid not null,
  file_id uuid not null,
  method text not null,
  path text not null,
  primary key (organization_id, analysis_id, file_id, method, path),
  foreign key (organization_id, analysis_id, file_id) references public.files (organization_id, analysis_id, id) on delete cascade
);

create table public.explanations (
  organization_id text not null references private.organizations (id) on delete cascade,
  analysis_id uuid not null,
  file_id uuid not null,
  body text not null,
  primary key (organization_id, analysis_id, file_id),
  foreign key (organization_id, analysis_id, file_id) references public.files (organization_id, analysis_id, id) on delete cascade
);

create table public.file_roles (
  organization_id text not null references private.organizations (id) on delete cascade,
  analysis_id uuid not null,
  file_id uuid not null,
  role text not null,
  primary key (organization_id, analysis_id, file_id),
  foreign key (organization_id, analysis_id, file_id) references public.files (organization_id, analysis_id, id) on delete cascade
);

create table public.insights (
  organization_id text not null references private.organizations (id) on delete cascade,
  analysis_id uuid not null,
  id uuid not null default gen_random_uuid(),
  body text not null,
  primary key (organization_id, analysis_id, id),
  foreign key (organization_id, analysis_id) references public.analyses (organization_id, id) on delete cascade
);

-- Only reads are exposed to application sessions in this phase.
do $policies$
declare
  relation text;
begin
  foreach relation in array array['projects', 'analyses', 'files', 'edges', 'routes', 'explanations', 'file_roles', 'insights'] loop
    execute format('alter table public.%I enable row level security', relation);
    execute format('revoke all on public.%I from public, anon, authenticated', relation);
    execute format('grant select on public.%I to authenticated', relation);
    execute format(
      $policy$create policy team_read on public.%I for select to authenticated
        using (organization_id = (select coalesce(auth.jwt()->'o'->>'id', auth.jwt()->>'org_id')))$policy$,
      relation
    );
  end loop;
end
$policies$;
