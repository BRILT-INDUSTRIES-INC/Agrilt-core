-- Agrilt Core Database Schema
-- Run this in the Supabase SQL Editor

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Custom types
create type user_role as enum ('buyer', 'seller', 'service_provider', 'admin');
create type escrow_status as enum ('pending', 'held', 'released', 'disputed');
create type order_status as enum ('pending', 'confirmed', 'shipped', 'delivered', 'cancelled');
create type kyc_status as enum ('pending', 'approved', 'rejected');
create type currency as enum ('UGX', 'USDT');

-- Profiles table
create table profiles (
  id uuid references auth.users on delete cascade primary key,
  email text not null,
  full_name text,
  role user_role not null default 'buyer',
  avatar_url text,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- Wallets table (multi-currency)
create table wallets (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references profiles(id) on delete cascade not null,
  currency currency not null,
  balance numeric(20,2) default 0 not null check (balance >= 0),
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null,
  unique(user_id, currency)
);

-- Listings table
create table listings (
  id uuid default uuid_generate_v4() primary key,
  seller_id uuid references profiles(id) on delete cascade not null,
  title text not null,
  description text not null,
  price numeric(20,2) not null check (price > 0),
  currency currency not null default 'UGX',
  category text not null,
  image_url text,
  quantity integer not null default 1 check (quantity >= 0),
  unit text not null default 'kg',
  is_active boolean default true not null,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- Orders table
create table orders (
  id uuid default uuid_generate_v4() primary key,
  buyer_id uuid references profiles(id) on delete cascade not null,
  seller_id uuid references profiles(id) on delete cascade not null,
  listing_id uuid references listings(id) on delete cascade not null,
  quantity integer not null check (quantity > 0),
  total_amount numeric(20,2) not null check (total_amount > 0),
  currency currency not null,
  status order_status not null default 'pending',
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- Escrow table
create table escrow (
  id uuid default uuid_generate_v4() primary key,
  order_id uuid references orders(id) on delete cascade not null unique,
  amount numeric(20,2) not null check (amount > 0),
  currency currency not null,
  status escrow_status not null default 'pending',
  released_at timestamptz,
  created_at timestamptz default now() not null
);

-- KYC Submissions table
create table kyc_submissions (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references profiles(id) on delete cascade not null,
  id_document_url text not null,
  selfie_url text not null,
  status kyc_status not null default 'pending',
  reviewed_by uuid references profiles(id),
  reviewed_at timestamptz,
  created_at timestamptz default now() not null
);

-- Trigger: auto-assign admin role to brilthint@gmail.com
create or replace function assign_admin_role()
returns trigger as $$
begin
  if new.email = 'brilthint@gmail.com' then
    new.role := 'admin';
  end if;
  return new;
end;
$$ language plpgsql security definer;

create trigger enforce_admin_role
  before insert or update on profiles
  for each row
  execute function assign_admin_role();

-- Trigger: auto-create profile on signup
create or replace function handle_new_user()
returns trigger as $$
begin
  insert into profiles (id, email, full_name, role)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    case
      when new.email = 'brilthint@gmail.com' then 'admin'::user_role
      else coalesce((new.raw_user_meta_data->>'role')::user_role, 'buyer'::user_role)
    end
  );
  -- Create wallets for the user
  insert into wallets (user_id, currency, balance) values (new.id, 'UGX', 0);
  insert into wallets (user_id, currency, balance) values (new.id, 'USDT', 0);
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();

-- Trigger: update updated_at timestamp
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger profiles_updated_at before update on profiles for each row execute function update_updated_at();
create trigger wallets_updated_at before update on wallets for each row execute function update_updated_at();
create trigger listings_updated_at before update on listings for each row execute function update_updated_at();
create trigger orders_updated_at before update on orders for each row execute function update_updated_at();

-- Row Level Security
alter table profiles enable row level security;
alter table wallets enable row level security;
alter table listings enable row level security;
alter table orders enable row level security;
alter table escrow enable row level security;
alter table kyc_submissions enable row level security;

-- Profiles: users can read all profiles, update their own
create policy "Profiles are viewable by everyone" on profiles for select using (true);
create policy "Users can update own profile" on profiles for update using (auth.uid() = id);

-- Wallets: users can only see and update their own wallets
create policy "Users can view own wallets" on wallets for select using (auth.uid() = user_id);
create policy "Users can update own wallets" on wallets for update using (auth.uid() = user_id);

-- Listings: anyone can view active listings, sellers manage their own
create policy "Active listings are viewable by everyone" on listings for select using (is_active = true or auth.uid() = seller_id);
create policy "Sellers can insert listings" on listings for insert with check (auth.uid() = seller_id);
create policy "Sellers can update own listings" on listings for update using (auth.uid() = seller_id);

-- Orders: buyers and sellers can see their orders
create policy "Users can view own orders" on orders for select using (auth.uid() = buyer_id or auth.uid() = seller_id);
create policy "Buyers can create orders" on orders for insert with check (auth.uid() = buyer_id);
create policy "Order participants can update" on orders for update using (auth.uid() = buyer_id or auth.uid() = seller_id);

-- Escrow: viewable by order participants
create policy "Escrow viewable by order participants" on escrow for select using (
  exists (select 1 from orders where orders.id = escrow.order_id and (orders.buyer_id = auth.uid() or orders.seller_id = auth.uid()))
);
create policy "Escrow insertable by system" on escrow for insert with check (true);

-- KYC: users can see own, admins can see all
create policy "Users can view own KYC" on kyc_submissions for select using (auth.uid() = user_id);
create policy "Users can submit KYC" on kyc_submissions for insert with check (auth.uid() = user_id);

-- Admin policies (use service role key for admin operations, or add admin checks)
-- Admin can view all wallets
create policy "Admin can view all wallets" on wallets for select using (
  exists (select 1 from profiles where profiles.id = auth.uid() and profiles.role = 'admin')
);
-- Admin can view all KYC submissions
create policy "Admin can view all KYC" on kyc_submissions for select using (
  exists (select 1 from profiles where profiles.id = auth.uid() and profiles.role = 'admin')
);
-- Admin can update KYC submissions
create policy "Admin can update KYC" on kyc_submissions for update using (
  exists (select 1 from profiles where profiles.id = auth.uid() and profiles.role = 'admin')
);
-- Admin can update escrow
create policy "Admin can update escrow" on escrow for update using (
  exists (select 1 from profiles where profiles.id = auth.uid() and profiles.role = 'admin')
);
-- Admin can view all orders
create policy "Admin can view all orders" on orders for select using (
  exists (select 1 from profiles where profiles.id = auth.uid() and profiles.role = 'admin')
);
-- Admin can update all orders
create policy "Admin can update all orders" on orders for update using (
  exists (select 1 from profiles where profiles.id = auth.uid() and profiles.role = 'admin')
);

-- Storage bucket for KYC documents
insert into storage.buckets (id, name, public) values ('kyc-documents', 'kyc-documents', false);

-- Storage policies
create policy "Users can upload KYC docs" on storage.objects for insert with check (
  bucket_id = 'kyc-documents' and auth.role() = 'authenticated'
);
create policy "Users can view own KYC docs" on storage.objects for select using (
  bucket_id = 'kyc-documents' and auth.uid()::text = (storage.foldername(name))[1]
);
create policy "Admin can view all KYC docs" on storage.objects for select using (
  bucket_id = 'kyc-documents' and exists (select 1 from profiles where profiles.id = auth.uid() and profiles.role = 'admin')
);
