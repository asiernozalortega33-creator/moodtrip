-- MoodTrip · tabla de datos por usuario (ejecutar en Supabase → SQL Editor)
create table if not exists public.user_data (
  user_id uuid primary key references auth.users(id) on delete cascade,
  trips jsonb not null default '[]',
  favs jsonb not null default '[]',
  updated_at timestamptz not null default now()
);

alter table public.user_data enable row level security;

create policy "leer lo propio" on public.user_data
  for select using (auth.uid() = user_id);
create policy "crear lo propio" on public.user_data
  for insert with check (auth.uid() = user_id);
create policy "editar lo propio" on public.user_data
  for update using (auth.uid() = user_id);

-- ============ Avisos de la gente («Algo está mal» en la ficha de cada parada) ============
-- Solo se puede insertar (desde la web, sin cuenta); leer y cerrar avisos se hace desde el panel de Supabase.
-- No se guarda quién avisa.
create table if not exists public.avisos (
  id bigint generated always as identity primary key,
  creado timestamptz not null default now(),
  ciudad text not null check (char_length(ciudad) <= 60),
  sitio text not null check (char_length(sitio) between 1 and 160),
  motivo text not null check (motivo in ('cerrado','horario','precio','ubicacion','no_existe','otro')),
  nota text not null default '' check (char_length(nota) <= 300),
  estado text not null default 'nuevo' check (estado in ('nuevo','comprobado','corregido','descartado'))
);
alter table public.avisos enable row level security;
create policy "cualquiera puede avisar" on public.avisos
  for insert to anon, authenticated with check (estado = 'nuevo');

-- ============ Uso anónimo (medida «Utilidad» de la hoja de ruta) ============
-- Eventos sin cookies ni identificadores: plan creado (n = paradas), ediciones (ed_del, ed_swap…), viaje guardado.
create table if not exists public.uso (
  id bigint generated always as identity primary key,
  creado timestamptz not null default now(),
  evento text not null check (evento ~ '^[a-z_]{2,20}$'),
  ciudad text not null default '' check (char_length(ciudad) <= 60),
  n integer check (n between 0 and 1000)
);
alter table public.uso enable row level security;
create policy "cualquiera puede contar" on public.uso
  for insert to anon, authenticated with check (true);

-- Paradas que la gente conserva (aprox.): 1 − (quitadas + cambiadas) / paradas de los planes creados, por mes
create or replace view public.utilidad_mes as
select date_trunc('month', creado) as mes,
       sum(n) filter (where evento = 'plan') as paradas,
       count(*) filter (where evento in ('ed_del','ed_swap','ed_repl')) as cambiadas,
       round(1 - count(*) filter (where evento in ('ed_del','ed_swap','ed_repl'))::numeric
                 / nullif(sum(n) filter (where evento = 'plan'), 0), 3) as conservadas,
       count(*) filter (where evento = 'guardar') as guardados
from public.uso group by 1 order by 1 desc;
revoke all on public.utilidad_mes from anon, authenticated;
