// Povezava na Supabase. Oba podatka najdeš v Supabase → Project Settings → API.
// "anon public" ključ je namenjen spletni strani in je lahko javen (dostop ščitijo pravila v supabase/shema.sql).
// Nikoli sem ne vpisuj ključa "service_role".
// Če je URL prazen, stran deluje brez prijave (napredek samo v brskalniku).
window.NASTAVITVE = {
  supabaseUrl: 'https://ehpgvmwrhxebcffdkyxj.supabase.co',
  supabaseKljuc: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVocGd2bXdyaHhlYmNmZmRreXhqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTg3MTEyMjMsImV4cCI6MjExNDI4NzIyM30.mQNyV_4Sb4t2i3aoP2fH2BIhAPTt_NtAhdS6I2SuUao',
  domena: 'example.com'   // uporabniško ime "ana" → e-naslov "ana@example.com"
};
