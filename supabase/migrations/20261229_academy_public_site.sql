begin;
create table public.academy_public_site (
 id int primary key check(id=1),
 booking text not null check(booking ~ '^https://[^[:space:]]+$'),
 photo text not null default '',
 items jsonb not null default '[]' check(jsonb_typeof(items)='array')
);
insert into public.academy_public_site(id,booking,items) values(1,'https://bookmehtt.com/#/b/evsdrivingacademyltd',
 '[{"title":"Book your next lesson online","body":"Use Bookings to check lesson times on BookMe.","video":""},{"title":"Before your first lesson","body":"Check your booking confirmation for your lesson time and meeting point.","video":""}]');
alter table public.academy_public_site enable row level security;
revoke all on public.academy_public_site from public, anon, authenticated;
grant select on public.academy_public_site to anon,authenticated;
grant update(booking,photo,items) on public.academy_public_site to authenticated;
create policy site_public on public.academy_public_site for select using(true);
create policy site_editor on public.academy_public_site for update to authenticated
using(public.is_admin());
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values('academy-hero','academy-hero',true,5242880,array['image/jpeg','image/png','image/webp']);
create policy hero_editor on storage.objects for insert to authenticated
with check(bucket_id='academy-hero' and public.is_admin());
commit;
