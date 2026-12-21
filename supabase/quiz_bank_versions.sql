-- ---------------------------------------------------------------------
-- 11. Question bank versions
--     The editors work on a draft (table quiz_bank). "Publish" saves a
--     numbered snapshot here; the quiz and test pages show only the live
--     version. Older versions are kept for comparison and rollback.
-- ---------------------------------------------------------------------
create table if not exists public.quiz_bank_versions (
  id          bigint generated always as identity primary key,
  bank        text not null check (bank in ('quizzes','test')),
  label       text not null check (length(trim(label)) between 1 and 30),
  note        text not null default '',
  data        jsonb not null,
  nq          integer not null default 0,
  live        boolean not null default false,
  created_by  text,
  created_at  timestamptz not null default now(),
  live_since  timestamptz,
  unique (bank, label)
);
create unique index if not exists quiz_bank_versions_one_live on public.quiz_bank_versions (bank) where live;

create or replace function public.stamp_quiz_bank_version()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  new.created_by := coalesce(auth.jwt() ->> 'email', new.created_by);
  new.created_at := now();
  new.live := false;            -- a version goes live only through publish_quiz_version()
  return new;
end $$;
drop trigger if exists quiz_bank_versions_stamp on public.quiz_bank_versions;
create trigger quiz_bank_versions_stamp before insert on public.quiz_bank_versions
  for each row execute function public.stamp_quiz_bank_version();

-- Make one version live (publish or roll back). KJ members only.
create or replace function public.publish_quiz_version(vid bigint)
returns void language plpgsql security definer set search_path = public as $$
declare b text;
begin
  if public.my_org() is distinct from 'kj' then raise exception 'Not allowed'; end if;
  select bank into b from public.quiz_bank_versions where id = vid;
  if b is null then raise exception 'Version not found'; end if;
  update public.quiz_bank_versions set live = false where bank = b and live and id <> vid;
  update public.quiz_bank_versions set live = true, live_since = now() where id = vid;
end $$;
revoke all on function public.publish_quiz_version(bigint) from public, anon;
grant execute on function public.publish_quiz_version(bigint) to authenticated;

alter table public.quiz_bank_versions enable row level security;
drop policy if exists qbv_read_live on public.quiz_bank_versions;
create policy qbv_read_live on public.quiz_bank_versions for select to anon, authenticated using (live or public.my_org() = 'kj');
drop policy if exists qbv_insert on public.quiz_bank_versions;
create policy qbv_insert on public.quiz_bank_versions for insert to authenticated with check (public.my_org() = 'kj');
grant select on public.quiz_bank_versions to anon;
grant select, insert on public.quiz_bank_versions to authenticated;

do $$ begin
  if not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'quiz_bank_versions') then
    alter publication supabase_realtime add table public.quiz_bank_versions;
  end if;
end $$;
