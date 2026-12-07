-- Lucro dos Relógios: configuração do Supabase
-- Cole tudo no SQL Editor do Supabase e clique em "Run". Pode rodar de novo sem problema.

-- 1. Tabela dos relógios (cada linha é um relógio; a venda fica dentro de "data")
create table if not exists public.relogios (
  id text primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

-- 2. Tabela das taxas (uma linha por usuário)
create table if not exists public.config (
  user_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

-- 3. Segurança: cada usuário só vê e altera os próprios dados
alter table public.relogios enable row level security;
alter table public.config enable row level security;

drop policy if exists "dono relogios" on public.relogios;
create policy "dono relogios" on public.relogios
  for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

drop policy if exists "dono config" on public.config;
create policy "dono config" on public.config
  for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- 4. Pasta de fotos (bucket "fotos")
insert into storage.buckets (id, name, public)
values ('fotos', 'fotos', false)
on conflict (id) do nothing;

drop policy if exists "fotos enviar" on storage.objects;
create policy "fotos enviar" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'fotos' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "fotos alterar" on storage.objects;
create policy "fotos alterar" on storage.objects
  for update to authenticated
  using (bucket_id = 'fotos' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "fotos apagar" on storage.objects;
create policy "fotos apagar" on storage.objects
  for delete to authenticated
  using (bucket_id = 'fotos' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "fotos ver" on storage.objects;
create policy "fotos ver" on storage.objects
  for select to authenticated
  using (bucket_id = 'fotos' and (storage.foldername(name))[1] = auth.uid()::text);
