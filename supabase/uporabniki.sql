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
