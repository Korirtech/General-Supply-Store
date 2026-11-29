create extension if not exists pgcrypto;

create type app_role as enum ('super_admin','admin','sales_officer','inventory_officer','procurement_officer','customer','business_customer');
create type quote_status as enum ('submitted','under_review','awaiting_clarification','quotation_prepared','sent','accepted','declined','expired','converted');
create type order_status as enum ('order_received','awaiting_payment','payment_confirmed','processing','preparing_dispatch','dispatched','out_for_delivery','delivered','completed','cancelled');
create type payment_status as enum ('pending','processing','successful','failed','cancelled','refunded');

create table profiles (id uuid primary key references auth.users(id) on delete cascade, full_name text not null, phone text, role app_role not null default 'customer', created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table business_accounts (id uuid primary key default gen_random_uuid(), profile_id uuid not null references profiles(id) on delete cascade, organization_name text not null, registration_details jsonb not null default '{}', credit_enabled boolean not null default false, status text not null default 'pending', created_at timestamptz not null default now());
create table addresses (id uuid primary key default gen_random_uuid(), profile_id uuid not null references profiles(id) on delete cascade, label text, county text not null, town text not null, address_line text not null, is_default boolean not null default false);
create table categories (id uuid primary key default gen_random_uuid(), name text not null unique, slug text not null unique, sort_order int not null default 0);
create table brands (id uuid primary key default gen_random_uuid(), name text not null unique, slug text not null unique);
create table products (id uuid primary key default gen_random_uuid(), category_id uuid references categories(id), brand_id uuid references brands(id), name text not null, sku text not null unique, slug text not null unique, description text, retail_price_kes bigint, wholesale_price_kes bigint, minimum_wholesale_qty int, stock_quantity int not null default 0, unit text not null default 'item', quote_required boolean not null default false, active boolean not null default true, featured boolean not null default false, created_at timestamptz not null default now(), updated_at timestamptz not null default now(), constraint valid_retail_price check (retail_price_kes is null or retail_price_kes >= 0), constraint valid_stock check (stock_quantity >= 0));
create table product_images (id uuid primary key default gen_random_uuid(), product_id uuid not null references products(id) on delete cascade, url text not null, alt_text text, sort_order int not null default 0);
create table inventory_movements (id uuid primary key default gen_random_uuid(), product_id uuid not null references products(id), quantity_change int not null, reason text not null, reference text, created_by uuid references profiles(id), created_at timestamptz not null default now());
create table orders (id uuid primary key default gen_random_uuid(), order_number text not null unique, profile_id uuid references profiles(id), customer jsonb not null, subtotal_kes bigint not null, delivery_kes bigint not null default 0, discount_kes bigint not null default 0, total_kes bigint not null, status order_status not null default 'order_received', created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table order_items (id uuid primary key default gen_random_uuid(), order_id uuid not null references orders(id) on delete cascade, product_id uuid references products(id), name text not null, sku text not null, quantity int not null, unit_price_kes bigint not null, line_total_kes bigint not null, constraint positive_quantity check (quantity > 0));
create table payments (id uuid primary key default gen_random_uuid(), order_id uuid not null references orders(id) on delete cascade, provider text not null, provider_reference text, amount_kes bigint not null, status payment_status not null default 'pending', callback_verified boolean not null default false, created_at timestamptz not null default now(), reconciled_at timestamptz);
create table quotations (id uuid primary key default gen_random_uuid(), reference text not null unique, profile_id uuid references profiles(id), customer jsonb not null, delivery_location text, status quote_status not null default 'submitted', valid_until date, subtotal_kes bigint, delivery_kes bigint, total_kes bigint, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table quotation_items (id uuid primary key default gen_random_uuid(), quotation_id uuid not null references quotations(id) on delete cascade, product_id uuid references products(id), description text not null, specifications text, quantity numeric(12,3) not null check (quantity > 0), unit_price_kes bigint, line_total_kes bigint);
create table support_tickets (id uuid primary key default gen_random_uuid(), reference text not null unique, profile_id uuid references profiles(id), name text not null, email text not null, category text not null, priority text not null default 'normal', description text not null, status text not null default 'open', created_at timestamptz not null default now());
create table audit_logs (id uuid primary key default gen_random_uuid(), actor_id uuid references profiles(id), action text not null, entity text not null, entity_id uuid, metadata jsonb not null default '{}', created_at timestamptz not null default now());

alter table profiles enable row level security;
alter table addresses enable row level security;
alter table orders enable row level security;
alter table payments enable row level security;
alter table quotations enable row level security;
alter table support_tickets enable row level security;

create policy "users read own profile" on profiles for select using (auth.uid() = id);
create policy "users update own profile" on profiles for update using (auth.uid() = id);
create policy "users manage own addresses" on addresses for all using (auth.uid() = profile_id);
create policy "customers read own orders" on orders for select using (auth.uid() = profile_id);
create policy "customers read own payments" on payments for select using (exists (select 1 from orders o where o.id = payments.order_id and o.profile_id = auth.uid()));
create policy "customers read own quotations" on quotations for select using (auth.uid() = profile_id);
create policy "customers manage own tickets" on support_tickets for all using (auth.uid() = profile_id);

create index idx_products_category on products(category_id);
create index idx_products_featured on products(featured) where featured;
create index idx_orders_profile on orders(profile_id);
create index idx_orders_status on orders(status);
create index idx_quotations_profile on quotations(profile_id);
create index idx_quotations_status on quotations(status);
create index idx_payments_order on payments(order_id);
