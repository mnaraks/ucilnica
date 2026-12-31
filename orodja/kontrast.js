// Preveri kontrast barvnih shem (WCAG AA ≥ 4,5 : 1, priporočilo BDA). Uporaba: node orodja/kontrast.js style.css
const css=require('fs').readFileSync(process.argv[2],'utf8');
const block=sel=>{const m=css.match(new RegExp(sel.replace(/[[\]=]/g,'\\$&')+'\\{([^}]*)\\}'));const o={};if(m)m[1].replace(/--([\w-]+):([^;]+)/g,(_,k,v)=>o[k]=v.trim());return o;};
const base=block(':root'),light=block('[data-svetlo]');
const T={temno:base,kremasto:{...base,...light}};
for(const t of ['modro','zeleno','breskev'])T[t]={...base,...light,...block(`[data-tema=${t}]`)};
const hex=h=>{h=h.replace('#','');if(h.length===3)h=[...h].map(c=>c+c).join('');return[0,2,4].map(i=>parseInt(h.slice(i,i+2),16)/255)};
const L=c=>{const[r,g,b]=hex(c).map(v=>v<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b};
const CR=(a,b)=>{const x=L(a),y=L(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const P=[['ink','bg','besedilo'],['ink','card','besedilo na kartici'],['ink','surface','besedilo na podlagi'],['mute','bg','sivo besedilo'],['mute','card','sivo na kartici'],['mute','surface','sivo na podlagi'],
['ink','hero','naslov v glavi'],['hero-mute','hero','besedilo v glavi'],['panel-ink','panel','časovni trak naslov'],['panel-mute','panel','časovni trak opis'],
['blue','bg','ključne besede'],['blue','card','ključne besede na kartici'],['accent-ink','accent','številke, oznake'],['ink','ctl','gumbi, odgovori'],['ink','ok-bg','pravilen odgovor'],['ink','no-bg','napačen odgovor'],
['ok-ink','bg','odgovor Se spomniš'],['ink','player','predvajalnik'],['mute','player','predvajalnik oznake'],['ink','field','polja'],['kpi','surface','številke v pregledu'],['ink','green','Na kratko'],['ink','namig','Namig'],['star','surface','zvezdice'],['kpi','hero','poudarek v prijavi'],['red','bg','napaka pri prijavi'],['mute','bg','opomba pri prijavi'],['accent-ink','seg2','trak predmet 2'],['accent-ink','seg3','trak predmet 3'],['der','surface','der'],['die','surface','die'],['das','surface','das'],['der','ctl','der gumb'],['die','ctl','die gumb'],['das','ctl','das gumb'],['der','bg','der besedilo'],['die','bg','die besedilo'],['das','bg','das besedilo']];
let bad=0;
for(const [t,v] of Object.entries(T)){const r=P.map(([f,b,n])=>{const c=CR(v[f],v[b]);if(c<4.5)bad++;return [n,c]});console.log(t.padEnd(9),r.filter(x=>x[1]<5.2).map(x=>`${x[0]} ${x[1].toFixed(2)}`).join(' | ')||'vse ≥ 4,5 ✓','  (najnižje '+Math.min(...r.map(x=>x[1])).toFixed(2)+')');}
console.log('rumen gumb', CR('#1c1a08', T.temno.yel).toFixed(2), CR('#1c1a08', T.kremasto.yel).toFixed(2));
for(const c of ['#c8743e','#7c8a5a','#6f9b4e','#5bb04a','#c0603a','#a8761a','#5d6378','#3d7bd0','#7a3b8f','#d6475e'])console.log('bel tekst na',c,CR('#ffffff',c).toFixed(2));
process.exit(bad?1:0);
