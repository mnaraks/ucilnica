-- Zaženi PO tem, ko si v Supabase → Authentication → Users ustvaril oba uporabnika
-- (Add user → Create new user, vklopi "Auto Confirm User").
-- E-naslov je: <uporabniško ime>@example.com  (npr. mama@example.com in ana@example.com)
-- Spodaj zamenjaj UPORABNISKO_IME_STARSA, UPORABNISKO_IME_OTROKA in IME_OTROKA.

insert into public.profili (id, ime, vloga)
select id, 'Starš', 'stars' from auth.users where email = 'UPORABNISKO_IME_STARSA@example.com'
on conflict (id) do nothing;

insert into public.profili (id, ime, vloga, stars_id)
select u.id, 'IME_OTROKA', 'ucenec', s.id
from auth.users u, auth.users s
where u.email = 'UPORABNISKO_IME_OTROKA@example.com'
  and s.email = 'UPORABNISKO_IME_STARSA@example.com'
on conflict (id) do nothing;

-- Preveri:
select p.ime, p.vloga, u.email from public.profili p join auth.users u on u.id = p.id;

-- Dodaten starš za istega otroka (npr. mami) -------------------------------------
-- 1) V Supabase → Authentication → Users ustvari uporabnika (Auto Confirm User, geslo nastavi sam).
-- 2) Zamenjaj E_NASLOV_DRUGEGA_STARSA, IME_STARSA in E_NASLOV_OTROKA ter zaženi.
insert into public.profili (id, ime, vloga)
select id, 'IME_STARSA', 'stars' from auth.users where email = 'E_NASLOV_DRUGEGA_STARSA'
on conflict (id) do nothing;

insert into public.starsi_otroci (stars_id, otrok_id)
select s.id, o.id from auth.users s, auth.users o
where s.email = 'E_NASLOV_DRUGEGA_STARSA' and o.email = 'E_NASLOV_OTROKA'
on conflict do nothing;

-- Preveri povezave:
select s.ime as stars, o.ime as otrok from public.starsi_otroci so
join public.profili s on s.id = so.stars_id join public.profili o on o.id = so.otrok_id;
