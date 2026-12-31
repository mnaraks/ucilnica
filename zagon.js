// Zagon Učilnice: naloži skripte v pravem vrstnem redu.
// Brez vrinjenih skript v index.html, da lahko velja stroga politika CSP.
(() => {
  // Vedno najnovejše datoteke (GitHub Pages sicer do 10 minut kaže staro različico).
  const t = '?t=' + Date.now();
  window.SVEZE = t;
  const css = document.getElementById('slog'); if (css) css.href = 'style.css' + t;

  // Nastavitve branja (ozadje, velikost črk) uporabi takoj, da stran ne utripa.
  try {
    const tema = localStorage.getItem('ucilnica-tema'), vel = localStorage.getItem('ucilnica-velikost');
    if (tema) { document.documentElement.dataset.tema = tema; if (tema !== 'temno') document.documentElement.dataset.svetlo = '1'; }
    const raz = localStorage.getItem('ucilnica-razmik'); if (raz) document.documentElement.dataset.razmik = raz;
    if (vel) document.documentElement.style.setProperty('--vel', vel);
  } catch (e) {}

  const skripte = [
    // Knjižnica Supabase s preverjanjem integritete (SRI): če bi jo kdo na CDN spremenil, se ne naloži.
    { src: 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js', sri: 'sha384-0w2KAL2YHP6wKOkUDzkCDGgVvfmHnj02DHeQ6XcHOgTfFsGyonKOpShMH1x6nk9o' },
    { src: 'nastavitve.js' }, { src: 'racun.js' }, { src: 'starsi.js' }, { src: 'predmeti/seznam.js' }, { src: 'app.js' }
  ];
  addEventListener('DOMContentLoaded', () => {
    for (const f of skripte) {
      const s = document.createElement('script');
      s.src = f.sri ? f.src : f.src + t; s.async = false;
      if (f.sri) { s.integrity = f.sri; s.crossOrigin = 'anonymous'; }
      document.body.appendChild(s);
    }
    // Oznake celic tabele na telefonu.
    new MutationObserver(() => {
      for (const c of document.querySelectorAll('.stack td:not([data-l])')) {
        let i = 0, p = c; while ((p = p.previousElementSibling)) i += p.colSpan;
        c.dataset.l = c.closest('table').rows[0].cells[i]?.textContent || '';
      }
    }).observe(document.body, { childList: true, subtree: true });
  });
})();
