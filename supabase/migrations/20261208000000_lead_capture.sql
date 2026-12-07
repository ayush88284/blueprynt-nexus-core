-- Lead capture for the BLUEPRYNT website.
-- The public site can only INSERT rows. Read them in the Supabase dashboard
-- (Table editor), which uses the service role and bypasses RLS.

create table if not exists public.contact_submissions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 2 and 100),
  email text not null check (char_length(email) <= 255),
  company text not null check (char_length(company) <= 100),
  phone text not null check (char_length(phone) <= 20),
  service text not null check (char_length(service) <= 100),
  message text not null check (char_length(message) between 10 and 2000),
  source_page text
);

create table if not exists public.brand_enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  company_name text not null check (char_length(company_name) <= 100),
  website text check (char_length(website) <= 255),
  industry text not null,
  company_size text not null,
  full_name text not null check (char_length(full_name) <= 100),
  email text not null check (char_length(email) <= 255),
  phone text not null check (char_length(phone) <= 20),
  position text not null check (char_length(position) <= 100),
  services text[] not null default '{}',
  budget text not null,
  timeline text not null,
  challenges text not null check (char_length(challenges) <= 2000),
  goals text not null check (char_length(goals) <= 2000),
  current_marketing text not null check (char_length(current_marketing) <= 2000),
  additional_info text check (char_length(additional_info) <= 2000),
  hear_about_us text not null
);

create table if not exists public.creator_applications (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text not null check (char_length(full_name) between 2 and 100),
  email text not null check (char_length(email) <= 255),
  phone text not null check (char_length(phone) <= 20),
  city text not null check (char_length(city) <= 100),
  primary_platform text not null,
  handle text not null check (char_length(handle) <= 100),
  profile_url text check (char_length(profile_url) <= 255),
  followers text not null,
  niches text[] not null default '{}',
  languages text check (char_length(languages) <= 200),
  rate_card text check (char_length(rate_card) <= 200),
  about text check (char_length(about) <= 2000)
);

alter table public.contact_submissions enable row level security;
alter table public.brand_enquiries enable row level security;
alter table public.creator_applications enable row level security;

-- Anyone visiting the site may submit; nobody anonymous may read, update or delete.
create policy "Public can submit contact form"
  on public.contact_submissions for insert to anon, authenticated with check (true);
create policy "Public can submit brand enquiry"
  on public.brand_enquiries for insert to anon, authenticated with check (true);
create policy "Public can submit creator application"
  on public.creator_applications for insert to anon, authenticated with check (true);

-- No SELECT policies: submissions are read in the Supabase dashboard (service role bypasses RLS).
