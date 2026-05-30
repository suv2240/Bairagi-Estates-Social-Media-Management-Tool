-- Run this in Supabase SQL Editor to set up your database

create table posts (
  id uuid primary key default gen_random_uuid(),
  caption text not null,
  platform text[] not null,
  category text,
  thumbnail_url text,
  reach integer default 0,
  likes integer default 0,
  leads integer default 0,
  is_viral boolean default false,
  posted_at timestamptz default now(),
  created_at timestamptz default now()
);

create table leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text,
  email text,
  source_post text,
  source_platform text,
  stage text default 'new_lead',
  budget text,
  property_interest text,
  notes text,
  created_at timestamptz default now()
);

create table scheduled_posts (
  id uuid primary key default gen_random_uuid(),
  caption text not null,
  platform text not null,
  media_url text,
  scheduled_at timestamptz not null,
  status text default 'scheduled',
  created_at timestamptz default now()
);

-- Row Level Security (enable after adding auth)
alter table posts enable row level security;
alter table leads enable row level security;
alter table scheduled_posts enable row level security;
