-- LengkaraCode Supabase schema
-- Jalankan file ini di Supabase SQL Editor.

create extension if not exists "pgcrypto";

-- Role user and app enums
-- These blocks are idempotent, so the schema can be re-run during development.
do $$ begin
  create type public.user_role as enum ('client', 'admin');
exception when duplicate_object then null;
end $$;

do $$ begin
  create type public.project_status as enum ('pending', 'approved', 'in_progress', 'waiting_review', 'revision', 'completed', 'cancelled');
exception when duplicate_object then null;
end $$;

do $$ begin
  create type public.project_type as enum ('website', 'web_admin', 'digital_assets', 'other');
exception when duplicate_object then null;
end $$;

do $$ begin
  create type public.invoice_status as enum ('draft', 'sent', 'paid', 'cancelled');
exception when duplicate_object then null;
end $$;

do $$ begin
  create type public.project_update_type as enum ('note', 'status', 'file', 'invoice', 'revision');
exception when duplicate_object then null;
end $$;

do $$ begin
  create type public.notification_type as enum ('project_update', 'status', 'invoice', 'file', 'message', 'system');
exception when duplicate_object then null;
end $$;

-- Profiles
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  email text,
  phone text,
  role public.user_role not null default 'client',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Extra profile fields for client portal and business context
alter table public.profiles add column if not exists business_name text;
alter table public.profiles add column if not exists business_type text;
alter table public.profiles add column if not exists business_address text;
alter table public.profiles add column if not exists notes text;

-- Helper untuk cek admin tanpa recursive policy
create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and role = 'admin'
  );
$$;

-- Auto-create profile setelah register
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email, phone, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    new.email,
    coalesce(new.raw_user_meta_data->>'phone', ''),
    'client'
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Auto-update updated_at column
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- Projects
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  description text not null,
  type public.project_type not null default 'website',
  status public.project_status not null default 'pending',
  budget numeric,
  deadline date,
  admin_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Project updates / progress timeline
create table if not exists public.project_updates (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  client_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  body text,
  type public.project_update_type not null default 'note',
  old_status public.project_status,
  new_status public.project_status,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

-- Services
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  icon text default '✦',
  category text default 'Digital Service',
  price_label text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Extra service fields for v6 CRUD/public landing page
alter table public.services add column if not exists icon text default '✦';
alter table public.services add column if not exists category text default 'Digital Service';
alter table public.services add column if not exists sort_order integer not null default 0;

-- Keep service seed data idempotent
create unique index if not exists services_title_unique on public.services (title);

-- Pricing packages / public packages
create table if not exists public.pricing_packages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text not null,
  price_label text not null,
  features text,
  badge text,
  cta_label text default 'Mulai Project',
  sort_order integer not null default 0,
  is_highlighted boolean not null default false,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index if not exists pricing_packages_name_unique on public.pricing_packages (name);

-- Optional selected package on project request
alter table public.projects add column if not exists package_id uuid references public.pricing_packages(id) on delete set null;

-- Portfolio
create table if not exists public.portfolio_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  category text default 'Website',
  client_name text,
  image_url text,
  project_url text,
  tags text,
  sort_order integer not null default 0,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Extra portfolio fields for v6 CRUD/public showcase
alter table public.portfolio_items add column if not exists category text default 'Website';
alter table public.portfolio_items add column if not exists client_name text;
alter table public.portfolio_items add column if not exists tags text;
alter table public.portfolio_items add column if not exists sort_order integer not null default 0;

-- Invoices
create table if not exists public.invoices (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references public.projects(id) on delete cascade,
  client_id uuid not null references public.profiles(id) on delete cascade,
  invoice_number text not null unique,
  title text default 'Invoice Project',
  subtotal numeric not null default 0,
  discount numeric not null default 0,
  tax numeric not null default 0,
  amount numeric not null default 0,
  status public.invoice_status not null default 'draft',
  due_date date,
  notes text,
  payment_method text,
  payment_reference text,
  paid_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Extra invoice fields for v8 invoice management
alter table public.invoices add column if not exists title text default 'Invoice Project';
alter table public.invoices add column if not exists subtotal numeric not null default 0;
alter table public.invoices add column if not exists discount numeric not null default 0;
alter table public.invoices add column if not exists tax numeric not null default 0;
alter table public.invoices add column if not exists payment_method text;
alter table public.invoices add column if not exists payment_reference text;
alter table public.invoices add column if not exists paid_at timestamptz;
alter table public.invoices add column if not exists updated_at timestamptz not null default now();

-- Project files
-- File metadata is stored in Supabase PostgreSQL.
-- The real file object should be stored in Cloudflare R2 for cheaper large storage.
create table if not exists public.project_files (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references public.projects(id) on delete cascade,
  client_id uuid not null references public.profiles(id) on delete cascade,
  file_name text not null,
  file_type text,
  file_size bigint default 0,
  storage_provider text not null default 'cloudflare_r2',
  storage_key text not null,
  uploaded_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

-- Messages
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references public.projects(id) on delete cascade,
  sender_id uuid not null references public.profiles(id) on delete cascade,
  receiver_id uuid references public.profiles(id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now()
);

-- Notifications / update center
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  actor_id uuid references public.profiles(id) on delete set null,
  project_id uuid references public.projects(id) on delete cascade,
  title text not null,
  body text,
  type public.notification_type not null default 'system',
  action_url text,
  is_read boolean not null default false,
  read_at timestamptz,
  delivery_status jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- Site settings / brand configuration
create table if not exists public.site_settings (
  key text primary key,
  value text,
  updated_at timestamptz not null default now()
);


-- Updated_at triggers
drop trigger if exists set_profiles_updated_at on public.profiles;
create trigger set_profiles_updated_at before update on public.profiles
  for each row execute function public.set_updated_at();

drop trigger if exists set_projects_updated_at on public.projects;
create trigger set_projects_updated_at before update on public.projects
  for each row execute function public.set_updated_at();

drop trigger if exists set_services_updated_at on public.services;
create trigger set_services_updated_at before update on public.services
  for each row execute function public.set_updated_at();

drop trigger if exists set_pricing_packages_updated_at on public.pricing_packages;
create trigger set_pricing_packages_updated_at before update on public.pricing_packages
  for each row execute function public.set_updated_at();

drop trigger if exists set_portfolio_items_updated_at on public.portfolio_items;
create trigger set_portfolio_items_updated_at before update on public.portfolio_items
  for each row execute function public.set_updated_at();

drop trigger if exists set_invoices_updated_at on public.invoices;
create trigger set_invoices_updated_at before update on public.invoices
  for each row execute function public.set_updated_at();

drop trigger if exists set_site_settings_updated_at on public.site_settings;
create trigger set_site_settings_updated_at before update on public.site_settings
  for each row execute function public.set_updated_at();

-- RLS
alter table public.profiles enable row level security;
alter table public.projects enable row level security;
alter table public.project_updates enable row level security;
alter table public.services enable row level security;
alter table public.portfolio_items enable row level security;
alter table public.pricing_packages enable row level security;
alter table public.invoices enable row level security;
alter table public.project_files enable row level security;
alter table public.messages enable row level security;
alter table public.notifications enable row level security;
alter table public.site_settings enable row level security;

-- Profiles policies
drop policy if exists "Users can read own profile" on public.profiles;
create policy "Users can read own profile"
  on public.profiles for select
  using (id = auth.uid() or public.is_admin());

drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile"
  on public.profiles for update
  using (id = auth.uid())
  with check (id = auth.uid());

-- Projects policies
drop policy if exists "Clients can read own projects" on public.projects;
create policy "Clients can read own projects"
  on public.projects for select
  using (client_id = auth.uid() or public.is_admin());

drop policy if exists "Clients can create own projects" on public.projects;
create policy "Clients can create own projects"
  on public.projects for insert
  with check (client_id = auth.uid());

drop policy if exists "Admins can update projects" on public.projects;
create policy "Admins can update projects"
  on public.projects for update
  using (public.is_admin())
  with check (public.is_admin());

-- Project updates policies
drop policy if exists "Clients can read own project updates" on public.project_updates;
create policy "Clients can read own project updates"
  on public.project_updates for select
  using (client_id = auth.uid() or public.is_admin());

drop policy if exists "Admins can manage project updates" on public.project_updates;
create policy "Admins can manage project updates"
  on public.project_updates for all
  using (public.is_admin())
  with check (public.is_admin());

-- Clients can create update entries only for their own projects.
-- This is used when a client uploads brief/revision files from the portal.
drop policy if exists "Clients can create own project updates" on public.project_updates;
create policy "Clients can create own project updates"
  on public.project_updates for insert
  with check (client_id = auth.uid());

-- Services policies
drop policy if exists "Anyone can read active services" on public.services;
create policy "Anyone can read active services"
  on public.services for select
  using (is_active = true or public.is_admin());

drop policy if exists "Admins can manage services" on public.services;
create policy "Admins can manage services"
  on public.services for all
  using (public.is_admin())
  with check (public.is_admin());

-- Pricing packages policies
drop policy if exists "Anyone can read active packages" on public.pricing_packages;
create policy "Anyone can read active packages"
  on public.pricing_packages for select
  using (is_active = true or public.is_admin());

drop policy if exists "Admins can manage packages" on public.pricing_packages;
create policy "Admins can manage packages"
  on public.pricing_packages for all
  using (public.is_admin())
  with check (public.is_admin());

-- Portfolio policies
drop policy if exists "Anyone can read published portfolio" on public.portfolio_items;
create policy "Anyone can read published portfolio"
  on public.portfolio_items for select
  using (is_published = true or public.is_admin());

drop policy if exists "Admins can manage portfolio" on public.portfolio_items;
create policy "Admins can manage portfolio"
  on public.portfolio_items for all
  using (public.is_admin())
  with check (public.is_admin());

-- Invoices policies
drop policy if exists "Clients can read own invoices" on public.invoices;
create policy "Clients can read own invoices"
  on public.invoices for select
  using (client_id = auth.uid() or public.is_admin());

drop policy if exists "Admins can manage invoices" on public.invoices;
create policy "Admins can manage invoices"
  on public.invoices for all
  using (public.is_admin())
  with check (public.is_admin());

-- Files policies
drop policy if exists "Clients can read own files" on public.project_files;
create policy "Clients can read own files"
  on public.project_files for select
  using (client_id = auth.uid() or public.is_admin());

drop policy if exists "Clients can upload files to own projects" on public.project_files;
create policy "Clients can upload files to own projects"
  on public.project_files for insert
  with check (client_id = auth.uid() or public.is_admin());

drop policy if exists "Admins can manage files" on public.project_files;
create policy "Admins can manage files"
  on public.project_files for all
  using (public.is_admin())
  with check (public.is_admin());

-- Notifications policies
drop policy if exists "Users can read own notifications" on public.notifications;
create policy "Users can read own notifications"
  on public.notifications for select
  using (user_id = auth.uid() or public.is_admin());

drop policy if exists "Users can update own notifications" on public.notifications;
create policy "Users can update own notifications"
  on public.notifications for update
  using (user_id = auth.uid() or public.is_admin())
  with check (user_id = auth.uid() or public.is_admin());

drop policy if exists "Admins can create notifications" on public.notifications;
create policy "Admins can create notifications"
  on public.notifications for insert
  with check (public.is_admin());

drop policy if exists "Admins can delete notifications" on public.notifications;
create policy "Admins can delete notifications"
  on public.notifications for delete
  using (public.is_admin());

-- Site settings policies
drop policy if exists "Anyone can read site settings" on public.site_settings;
create policy "Anyone can read site settings"
  on public.site_settings for select
  using (true);

drop policy if exists "Admins can manage site settings" on public.site_settings;
create policy "Admins can manage site settings"
  on public.site_settings for all
  using (public.is_admin())
  with check (public.is_admin());

-- Helpful indexes
create index if not exists messages_project_id_created_at_idx on public.messages (project_id, created_at);
create index if not exists project_updates_project_id_created_at_idx on public.project_updates (project_id, created_at desc);
create index if not exists project_files_project_id_created_at_idx on public.project_files (project_id, created_at desc);
create index if not exists services_sort_order_idx on public.services (sort_order, created_at desc);
create index if not exists portfolio_items_sort_order_idx on public.portfolio_items (sort_order, created_at desc);
create index if not exists pricing_packages_sort_order_idx on public.pricing_packages (sort_order, created_at desc);
create index if not exists invoices_client_id_created_at_idx on public.invoices (client_id, created_at desc);
create index if not exists invoices_project_id_created_at_idx on public.invoices (project_id, created_at desc);
create index if not exists invoices_status_due_date_idx on public.invoices (status, due_date);
create index if not exists notifications_user_id_created_at_idx on public.notifications (user_id, created_at desc);
create index if not exists notifications_user_id_is_read_idx on public.notifications (user_id, is_read);
create index if not exists notifications_project_id_created_at_idx on public.notifications (project_id, created_at desc);

-- Messages policies
drop policy if exists "Users can read related messages" on public.messages;
create policy "Users can read related messages"
  on public.messages for select
  using (sender_id = auth.uid() or receiver_id = auth.uid() or public.is_admin());

drop policy if exists "Users can create messages" on public.messages;
drop policy if exists "Project members can create messages" on public.messages;
create policy "Project members can create messages"
  on public.messages for insert
  with check (
    sender_id = auth.uid()
    and (
      public.is_admin()
      or exists (
        select 1
        from public.projects
        where projects.id = messages.project_id
          and projects.client_id = auth.uid()
      )
    )
  );

-- Storage notes:
-- Supabase dipakai untuk Auth + Database.
-- Cloudflare R2 dipakai sebagai storage utama untuk file besar:
-- - file project client
-- - video
-- - ZIP/source code
-- - asset desain
-- Supabase Storage optional hanya untuk file kecil seperti avatar atau thumbnail.


-- Starter site settings
insert into public.site_settings (key, value)
values
  ('brand_name', 'LengkaraCode'),
  ('tagline', 'Web, Design & Digital Assets'),
  ('contact_email', ''),
  ('contact_whatsapp', ''),
  ('domain_name', ''),
  ('hosting_provider', 'Vercel + Supabase + Cloudflare R2'),
  ('business_description', 'LengkaraCode membantu bisnis kecil membuat website, web admin, desain promosi, video pendek, domain, hosting, dan aset digital.'),
  ('maintenance_note', 'Supabase untuk auth/database, Cloudflare R2 untuk file besar, Vercel untuk hosting web app.')
on conflict (key) do nothing;

-- Starter services
insert into public.services (title, description, icon, category, price_label, sort_order, is_active)
values
  ('Website UMKM', 'Profil usaha, katalog produk, landing page, menu digital, domain, dan hosting.', '🌐', 'Web Development', 'Mulai Rp300K', 1, true),
  ('Web Admin', 'Sistem kasir, laundry, stok barang, booking, invoice, dan laporan usaha.', '🧩', 'Custom System', 'Custom', 2, true),
  ('Digital Assets', 'Desain poster, video pendek, foto stock, template visual, dan aset promosi.', '📸', 'Creative Assets', 'Mulai Rp150K', 3, true)
on conflict (title) do update set
  description = excluded.description,
  icon = coalesce(public.services.icon, excluded.icon),
  category = coalesce(public.services.category, excluded.category),
  price_label = excluded.price_label,
  sort_order = excluded.sort_order,
  is_active = excluded.is_active;

-- Starter pricing packages
insert into public.pricing_packages (name, description, price_label, features, badge, cta_label, sort_order, is_highlighted, is_active)
values
  ('Starter Web', 'Website sederhana untuk profil usaha atau promosi layanan.', 'Mulai Rp300K', '1 halaman\nResponsive mobile & desktop\nTombol WhatsApp\nDomain & hosting optional', null, 'Mulai Project', 1, false, true),
  ('Digital UMKM', 'Paket website plus aset promosi untuk bisnis kecil.', 'Mulai Rp750K', 'Website multi-section\nDesain banner sederhana\nVideo pendek promosi\nSetup domain & hosting', 'Best Choice', 'Pilih Paket', 2, true, true),
  ('Custom Admin', 'Web admin untuk laundry, kasir, stok, booking, invoice, atau laporan.', 'Custom', 'Login admin\nDatabase Supabase\nClient portal\nFitur custom sesuai kebutuhan', null, 'Konsultasi', 3, false, true)
on conflict (name) do update set
  description = excluded.description,
  price_label = excluded.price_label,
  features = excluded.features,
  badge = excluded.badge,
  cta_label = excluded.cta_label,
  sort_order = excluded.sort_order,
  is_highlighted = excluded.is_highlighted,
  is_active = excluded.is_active;

-- Starter portfolio showcase
insert into public.portfolio_items (title, description, category, client_name, tags, sort_order, is_published)
values
  ('Laundry Admin Dashboard', 'Konsep dashboard untuk tracking order, status cucian, nota, dan laporan harian.', 'Web Admin', 'Demo Project', 'Laundry, Admin, Dashboard', 1, true),
  ('Menu Digital UMKM', 'Website katalog produk dengan tombol order WhatsApp untuk usaha makanan dan minuman.', 'Website UMKM', 'Demo Project', 'Website, UMKM, WhatsApp', 2, true),
  ('Digital Asset Pack', 'Aset visual untuk promosi online: poster, thumbnail, video pendek, dan foto produk.', 'Digital Assets', 'Demo Project', 'Design, Video, Assets', 3, true)
on conflict do nothing;
