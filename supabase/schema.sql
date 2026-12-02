create extension if not exists pgcrypto;

create table if not exists public.offers (
  id text primary key,
  owner_id uuid not null references auth.users(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 120),
  subject text not null default '' check (char_length(subject) <= 100),
  category text not null,
  description text not null default '' check (char_length(description) <= 3000),
  address text not null default '',
  schedule text not null default '',
  latitude double precision check (latitude is null or latitude between 59.7 and 60),
  longitude double precision check (longitude is null or longitude between 10.7 and 11),
  image_url text,
  qr_image_url text,
  published boolean not null default true,
  updated_at timestamptz not null default now()
);

create table if not exists public.organizers (
  user_id uuid primary key references auth.users(id) on delete cascade,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.events (
  id text primary key,
  owner_id uuid not null references auth.users(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 120),
  subject text not null default '' check (char_length(subject) <= 100),
  category text not null,
  description text not null default '' check (char_length(description) <= 3000),
  address text not null default '',
  schedule text not null default '',
  latitude double precision check (latitude is null or latitude between 59.7 and 60),
  longitude double precision check (longitude is null or longitude between 10.7 and 11),
  image_url text,
  qr_image_url text,
  event_date date not null,
  event_time time,
  organizer text not null check (char_length(organizer) between 1 and 120),
  published boolean not null default true,
  updated_at timestamptz not null default now()
);

alter table public.offers enable row level security;
alter table public.events enable row level security;

grant usage on schema public to anon, authenticated;
revoke create on schema public from anon, authenticated;
revoke all privileges on public.offers, public.events, public.organizers from anon, authenticated;
revoke truncate, references, trigger on public.offers, public.events from anon, authenticated;
grant select on public.offers, public.events to anon, authenticated;
grant insert, update, delete on public.offers, public.events to authenticated;
revoke insert, update, delete, truncate, references, trigger on public.organizers from anon, authenticated;
revoke all privileges on public.organizers from anon, authenticated;
grant select on public.organizers to authenticated;
alter table public.organizers enable row level security;
drop policy if exists "Organizers can read their active status" on public.organizers;
create policy "Organizers can read their active status" on public.organizers for select to authenticated using (user_id = (select auth.uid()));
grant select on storage.objects to anon, authenticated;
revoke insert, update, delete, truncate, references, trigger on storage.objects from anon, authenticated;
grant insert, update, delete on storage.objects to authenticated;

grant usage on schema public to supabase_auth_admin;
grant select on public.organizers to supabase_auth_admin;
grant select on public.offers, public.events, public.organizers to service_role;
drop policy if exists "Auth admin can check organizer accounts" on public.organizers;
create policy "Auth admin can check organizer accounts" on public.organizers for select to supabase_auth_admin using (true);

drop policy if exists "Only active organizers can update offers" on public.offers;
drop policy if exists "Only active organizers can insert events" on public.events;
drop policy if exists "Only active organizers can update events" on public.events;


create index if not exists offers_owner_id_idx on public.offers(owner_id);
create index if not exists events_owner_id_idx on public.events(owner_id);

drop policy if exists "Public can read published offers" on public.offers;
create policy "Public can read published offers" on public.offers for select using (published or owner_id = (select auth.uid()));
drop policy if exists "Owners can insert offers" on public.offers;
create policy "Owners can insert offers" on public.offers for insert to authenticated with check (owner_id = (select auth.uid()) and exists (select 1 from public.organizers o where o.user_id = (select auth.uid())));
drop policy if exists "Owners can update offers" on public.offers;
create policy "Owners can update offers" on public.offers for update to authenticated using (owner_id = (select auth.uid()) and exists (select 1 from public.organizers o where o.user_id = (select auth.uid()))) with check (owner_id = (select auth.uid()) and exists (select 1 from public.organizers o where o.user_id = (select auth.uid())));
drop policy if exists "Owners can delete offers" on public.offers;
create policy "Owners can delete offers" on public.offers for delete to authenticated using (owner_id = (select auth.uid()) and exists (select 1 from public.organizers o where o.user_id = (select auth.uid())));

drop policy if exists "Public can read published events" on public.events;
create policy "Public can read published events" on public.events for select using (published or owner_id = (select auth.uid()));
drop policy if exists "Owners can insert events" on public.events;
create policy "Owners can insert events" on public.events for insert to authenticated with check (owner_id = (select auth.uid()) and exists (select 1 from public.organizers o where o.user_id = (select auth.uid())));
drop policy if exists "Owners can update events" on public.events;
create policy "Owners can update events" on public.events for update to authenticated using (owner_id = (select auth.uid()) and exists (select 1 from public.organizers o where o.user_id = (select auth.uid()))) with check (owner_id = (select auth.uid()) and exists (select 1 from public.organizers o where o.user_id = (select auth.uid())));
drop policy if exists "Owners can delete events" on public.events;
create policy "Owners can delete events" on public.events for delete to authenticated using (owner_id = (select auth.uid()) and exists (select 1 from public.organizers o where o.user_id = (select auth.uid())));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('uploads', 'uploads', true, 5242880, array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public = true, file_size_limit = 5242880, allowed_mime_types = array['image/jpeg','image/png','image/webp'];

drop policy if exists "Public can view uploaded images" on storage.objects;
create policy "Public can view uploaded images" on storage.objects for select using (bucket_id = 'uploads');
drop policy if exists "Staff can upload images" on storage.objects;
create policy "Staff can upload images" on storage.objects for insert to authenticated with check (bucket_id = 'uploads' and (storage.foldername(name))[1] = (select auth.uid())::text and exists (select 1 from public.organizers o where o.user_id = (select auth.uid())));
drop policy if exists "Staff can update their uploaded images" on storage.objects;
create policy "Staff can update their uploaded images" on storage.objects for update to authenticated using (bucket_id = 'uploads' and (storage.foldername(name))[1] = (select auth.uid())::text and exists (select 1 from public.organizers o where o.user_id = (select auth.uid()))) with check (bucket_id = 'uploads' and (storage.foldername(name))[1] = (select auth.uid())::text and exists (select 1 from public.organizers o where o.user_id = (select auth.uid())));
drop policy if exists "Staff can delete their uploaded images" on storage.objects;
create policy "Staff can delete their uploaded images" on storage.objects for delete to authenticated using (bucket_id = 'uploads' and (storage.foldername(name))[1] = (select auth.uid())::text and exists (select 1 from public.organizers o where o.user_id = (select auth.uid())));
