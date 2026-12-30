begin;
alter table public.academy_public_site
  add column if not exists about_heading text,
  add column if not exists about_body text;
grant update (about_heading, about_body) on public.academy_public_site to authenticated;
commit;
