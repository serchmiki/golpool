-- GOLPOOL — Esquema inicial Supabase

create table pools (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,           -- usado en el link de invitación
  owner_id uuid references auth.users(id) not null,
  plan text default 'free' check (plan in ('free','grupo','empresa')),
  max_players int default 10,
  created_at timestamptz default now()
);

create table players (
  id uuid primary key default gen_random_uuid(),
  pool_id uuid references pools(id) on delete cascade,
  user_id uuid references auth.users(id),
  display_name text not null,
  joined_at timestamptz default now(),
  unique(pool_id, user_id)
);

create table matches (
  id uuid primary key default gen_random_uuid(),
  pool_id uuid references pools(id) on delete cascade,
  home_team text not null,
  away_team text not null,
  match_date timestamptz not null,
  home_score int,          -- null hasta que se juegue
  away_score int,
  locked boolean default false   -- se bloquea el pronóstico al iniciar el partido
);

create table predictions (
  id uuid primary key default gen_random_uuid(),
  match_id uuid references matches(id) on delete cascade,
  player_id uuid references players(id) on delete cascade,
  home_score_pred int not null,
  away_score_pred int not null,
  points int default 0,          -- calculado tras el resultado
  unique(match_id, player_id)
);

-- Reglas de puntaje sugeridas:
-- 3 pts: resultado exacto
-- 1 pt: acierta ganador o empate, sin marcador exacto
-- 0 pts: falla

-- Row Level Security (activar y ajustar políticas antes de producción)
alter table pools enable row level security;
alter table players enable row level security;
alter table matches enable row level security;
alter table predictions enable row level security;
