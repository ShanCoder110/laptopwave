-- LaptopWave dedicated tables (cleanly prefixed lw_ to never touch other apps)
create table if not exists public.lw_products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  brand text not null,
  category text not null check (category in ('Gaming', 'Business', 'Student', 'Creator', 'MacBook', 'Workstation')),
  condition text not null check (condition in ('Grade A+ Imported', 'Box-Pack New')),
  price_pkr integer not null check (price_pkr >= 0),
  original_price_pkr integer,
  cpu text not null,
  ram text not null,
  storage text not null,
  display text not null,
  gpu text not null,
  battery_health text not null default '90%+',
  warranty text not null default '15-Day Checking Warranty',
  charger_included boolean not null default true,
  in_stock boolean not null default true,
  featured boolean not null default false,
  is_deal boolean not null default false,
  image_url text not null,
  short_specs text not null,
  description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.lw_orders (
  id uuid primary key default gen_random_uuid(),
  order_number text unique not null,
  customer_name text not null,
  customer_phone text not null,
  customer_city text not null,
  customer_address text,
  items jsonb not null default '[]'::jsonb,
  total_pkr integer not null check (total_pkr >= 0),
  status text not null default 'Pending' check (status in ('Pending', 'Video Sent', 'Confirmed', 'Dispatched', 'Delivered', 'Cancelled')),
  channel text not null default 'Website',
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_lw_products_category on public.lw_products (category);
create index if not exists idx_lw_products_featured on public.lw_products (featured);
create index if not exists idx_lw_orders_created_at on public.lw_orders (created_at desc);

-- Public product reads. Order access and product writes use the service role.
alter table public.lw_products enable row level security;
alter table public.lw_orders enable row level security;

do $$
begin
  if not exists (select 1 from pg_policies where tablename = 'lw_products' and policyname = 'Public read lw_products') then
    create policy "Public read lw_products" on public.lw_products for select using (true);
  end if;
end $$;

-- Public checkout uses the server API so prices and order status come from the shop.
drop policy if exists "Public insert lw_orders" on public.lw_orders;
