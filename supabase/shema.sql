-- Učilnica: baza za prijavo in napredek.
-- Zaženi v Supabase → SQL Editor → New query → prilepi vse → Run.

-- Profili: kdo je učenec in kdo starš.
create table if not exists public.profili (
  id uuid primary key references auth.users on delete cascade,
  ime text not null,
  vloga text not null check (vloga in ('ucenec', 'stars')),
  stars_id uuid references public.profili(id)
);

-- Dogodki: odprto poglavje, poslušanje, vaje, preizkus.
create table if not exists public.dogodki (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  vrsta text not null check (vrsta in ('odprto', 'poslusanje', 'vaje', 'preizkus')),
  predmet text not null,
  poglavje text,
  sekunde int check (sekunde is null or sekunde between 0 and 36000),
  pravilni int,
  vseh int,
  napacni jsonb,
  created_at timestamptz not null default now()
);
create index if not exists dogodki_user_cas on public.dogodki (user_id, created_at desc);

-- Dostop prek spletne strani (samo prijavljeni; kaj vidijo, določajo pravila spodaj).
grant select on public.profili to authenticated;
grant select, insert on public.dogodki to authenticated;

alter table public.profili enable row level security;
alter table public.dogodki enable row level security;

-- Vsak vidi svoj profil, starš tudi profile svojih otrok.
drop policy if exists "profili_branje" on public.profili;
create policy "profili_branje" on public.profili for select to authenticated
  using (id = auth.uid() or stars_id = auth.uid());

-- Vsak lahko zapiše samo svoje dogodke.
drop policy if exists "dogodki_vpis" on public.dogodki;
create policy "dogodki_vpis" on public.dogodki for insert to authenticated
  with check (user_id = auth.uid());

-- Vsak bere svoje dogodke, starš tudi dogodke svojih otrok.
drop policy if exists "dogodki_branje" on public.dogodki;
create policy "dogodki_branje" on public.dogodki for select to authenticated
  using (user_id = auth.uid() or user_id in (select id from public.profili where stars_id = auth.uid()));

-- Dogodkov ni mogoče spreminjati ali brisati iz spletne strani (ni pravil za update/delete).

-- Varnostni popravki (OWASP, 2026-12-31) --------------------------------------
-- Funkcijo za samodejni RLS sme klicati samo lastnik (ne prek API).
revoke execute on function public.rls_auto_enable() from public, anon, authenticated;
-- Omejitev velikosti zapisov (preprečuje zlorabo prostora).
alter table public.dogodki drop constraint if exists dogodki_napacni_velikost;
alter table public.dogodki add constraint dogodki_napacni_velikost check (napacni is null or pg_column_size(napacni) < 20000);
alter table public.dogodki drop constraint if exists dogodki_predmet_dolzina;
alter table public.dogodki add constraint dogodki_predmet_dolzina check (length(predmet) <= 60 and (poglavje is null or length(poglavje) <= 60));
-- Neprijavljeni nimajo nobenih pravic na tabelah.
revoke all on public.profili, public.dogodki from anon;

-- Nova tipa dogodkov: kartice in odgovor z glasom (2026-12-31).
alter table public.dogodki drop constraint if exists dogodki_vrsta_check;
alter table public.dogodki add constraint dogodki_vrsta_check check (vrsta in ('odprto', 'poslusanje', 'vaje', 'preizkus', 'kartice', 'glas'));

-- Nastavitve branja v računu (2026-12-31). Prijavljeni smejo spreminjati SAMO stolpec nastavitve.
alter table public.profili add column if not exists nastavitve jsonb not null default '{}'::jsonb;
alter table public.profili drop constraint if exists profili_nastavitve_velikost;
alter table public.profili add constraint profili_nastavitve_velikost check (pg_column_size(nastavitve) < 2000);
revoke insert, update, delete, truncate, references, trigger on public.profili from authenticated;
grant update (nastavitve) on public.profili to authenticated;
revoke update, delete, truncate, references, trigger on public.dogodki from authenticated;
drop policy if exists "profili_nastavitve" on public.profili;
create policy "profili_nastavitve" on public.profili for update to authenticated
  using (id = auth.uid()) with check (id = auth.uid());

-- Več staršev za enega otroka (2026-12-31) -----------------------------------
-- Povezava starš ↔ otrok; otrok ima lahko več staršev (npr. ati in mami).
create table if not exists public.starsi_otroci (
  stars_id uuid not null references public.profili(id) on delete cascade,
  otrok_id uuid not null references public.profili(id) on delete cascade,
  primary key (stars_id, otrok_id)
);
-- Obstoječe povezave iz profili.stars_id prenesi v novo tabelo.
insert into public.starsi_otroci (stars_id, otrok_id)
  select stars_id, id from public.profili where stars_id is not null
  on conflict do nothing;
alter table public.starsi_otroci enable row level security;
revoke all on public.starsi_otroci from anon, authenticated;
grant select on public.starsi_otroci to authenticated;
-- Starš vidi samo svoje povezave; dodajanje in brisanje samo v Supabase (ni pravil za insert/update/delete).
drop policy if exists "starsi_otroci_branje" on public.starsi_otroci;
create policy "starsi_otroci_branje" on public.starsi_otroci for select to authenticated
  using (stars_id = auth.uid());
-- Profil in dogodke otroka vidijo vsi njegovi starši.
drop policy if exists "profili_branje" on public.profili;
create policy "profili_branje" on public.profili for select to authenticated
  using (id = auth.uid() or stars_id = auth.uid()
         or id in (select otrok_id from public.starsi_otroci where stars_id = auth.uid()));
drop policy if exists "dogodki_branje" on public.dogodki;
create policy "dogodki_branje" on public.dogodki for select to authenticated
  using (user_id = auth.uid()
         or user_id in (select id from public.profili where stars_id = auth.uid())
         or user_id in (select otrok_id from public.starsi_otroci where stars_id = auth.uid()));
