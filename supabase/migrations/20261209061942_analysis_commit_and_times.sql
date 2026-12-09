alter table public.analyses
  add column commit_sha text check (commit_sha ~ '^([0-9a-f]{40}|[0-9a-f]{64})$'),
  add column started_at timestamptz,
  add column finished_at timestamptz,
  add constraint analyses_times_in_order check (finished_at >= started_at);
