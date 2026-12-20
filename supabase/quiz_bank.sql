-- ---------------------------------------------------------------------
-- 10. Question bank for the stage quizzes and the ECDIS test
--     One JSON document per bank (id 'quizzes' or 'test').
--     Anyone can read (the quiz and test pages are public);
--     only KJ Engineering / EDUROS members can add or change questions.
--     Every save raises "rev" by one, so two editors cannot overwrite each other.
-- ---------------------------------------------------------------------
create table if not exists public.quiz_bank (
  id          text primary key check (id in ('quizzes','test')),
  data        jsonb not null,
  rev         integer not null default 1,
  updated_by  text,
  updated_at  timestamptz not null default now()
);

create or replace function public.stamp_quiz_bank()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'UPDATE' and new.rev <> old.rev + 1 then
    raise exception 'Out-of-date revision' using errcode = '40001';
  end if;
  new.updated_by := coalesce(auth.jwt() ->> 'email', new.updated_by);
  new.updated_at := now();
  return new;
end $$;
drop trigger if exists quiz_bank_stamp on public.quiz_bank;
create trigger quiz_bank_stamp before insert or update on public.quiz_bank
  for each row execute function public.stamp_quiz_bank();

alter table public.quiz_bank enable row level security;
drop policy if exists quiz_bank_read on public.quiz_bank;
create policy quiz_bank_read on public.quiz_bank for select to anon, authenticated using (true);
drop policy if exists quiz_bank_insert on public.quiz_bank;
create policy quiz_bank_insert on public.quiz_bank for insert to authenticated with check (public.my_org() = 'kj');
drop policy if exists quiz_bank_update on public.quiz_bank;
create policy quiz_bank_update on public.quiz_bank for update to authenticated using (public.my_org() = 'kj') with check (public.my_org() = 'kj');
grant select on public.quiz_bank to anon;
grant select, insert, update on public.quiz_bank to authenticated;

do $$ begin
  if not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'quiz_bank') then
    alter publication supabase_realtime add table public.quiz_bank;
  end if;
end $$;
