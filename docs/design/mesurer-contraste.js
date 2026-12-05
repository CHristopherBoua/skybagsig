// Usage : node docs/design/mesurer-contraste.js [chemin/vers/tokens.css]
// Lit tokens.css, résout les jetons (var(), alpha) et calcule les rapports WCAG 2.x.
const fs=require('fs');
const css=fs.readFileSync(process.argv[2]||'web/src/styles/tokens.css','utf8').replace(/\/\*[\s\S]*?\*\//g,'');
const prim={};
for(const m of css.matchAll(/(--color-[a-z0-9-]+):\s*(#[0-9a-f]{6})\s*;/gi))prim[m[1]]=m[2];
function block(sel){const i=css.indexOf(sel+' {');const j=css.indexOf('\n}',i);const body=css.slice(i,j);const o={};
 for(const x of body.matchAll(/(--[a-z-]+):\s*([^;]+);/g))o[x[1]]=x[2].trim();return o;}
const nuit=block('[data-ambiance="nuit"]'),ivoire={...nuit,...block('[data-ambiance="ivoire"]')};
function res(v,amb,d=0){let m;if(d>8)throw v;
 if(m=v.match(/^var\((--[a-z0-9-]+)\)$/)){const k=m[1];return k.startsWith('--color-')?prim[k]:res(amb[k],amb,d+1)}
 if(m=v.match(/^rgb\((\d+) (\d+) (\d+) \/ ([\d.]+)\)$/))return{r:+m[1],g:+m[2],b:+m[3],a:+m[4]};
 if(v[0]==='#')return v; throw new Error(v)}
const rgb=c=>typeof c==='string'?{r:parseInt(c.substr(1,2),16),g:parseInt(c.substr(3,2),16),b:parseInt(c.substr(5,2),16),a:1}:c;
const over=(f,b)=>{f=rgb(f);b=rgb(b);return{r:f.r*f.a+b.r*(1-f.a),g:f.g*f.a+b.g*(1-f.a),b:f.b*f.a+b.b*(1-f.a),a:1}};
const lum=({r,g,b})=>{const[R,G,B]=[r,g,b].map(v=>{v/=255;return v<=0.03928?v/12.92:((v+.055)/1.055)**2.4});return .2126*R+.7152*G+.0722*B};
const ratio=(a,b)=>{const x=lum(a),y=lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const hex=c=>'#'+[c.r,c.g,c.b].map(v=>Math.round(v).toString(16).padStart(2,'0')).join('').toUpperCase();
// [libellé, fg, bg, seuil, nature]
const pairs=[
 ['Texte courant','--text','--surface',4.5],
 ['Texte courant sur carte','--text','--surface-raised',4.5],
 ['Texte courant sur zone en creux','--text','--surface-sunken',4.5],
 ['Texte secondaire','--text-muted','--surface',4.5],
 ['Texte secondaire sur carte','--text-muted','--surface-raised',4.5],
 ['Texte secondaire sur zone en creux','--text-muted','--surface-sunken',4.5],
 ['Surtitre / texte accentué (--accent-on-surface)','--accent-on-surface','--surface',4.5],
 ['Texte accentué sur carte','--accent-on-surface','--surface-raised',4.5],
 ['Lien (--link)','--link','--surface',4.5],
 ['Lien survolé (--link-hover)','--link-hover','--surface',4.5],
 ['Texte du bouton signature (--text-on-accent sur --accent)','--text-on-accent','--accent',4.5],
 ['Texte du bouton signature survolé','--text-on-accent','--accent-hover',4.5],
 ['Texte indicatif de champ (--text-placeholder)','--text-placeholder','--surface-raised',4.5],
 ['Message d\'erreur (--danger)','--danger','--surface',4.5],
 ['Message d\'erreur sur carte','--danger','--surface-raised',4.5],
 ['Message de succès (--success)','--success','--surface',4.5],
 ['Message d\'alerte (--warning)','--warning','--surface',4.5],
 ['Bordure de champ / case (--line-strong), composant','--line-strong','--surface-raised',3],
 ['Bordure de champ sur fond de page','--line-strong','--surface',3],
 ['Anneau de focus (--focus), composant','--focus','--surface',3],
 ['Anneau de focus sur carte','--focus','--surface-raised',3],
 ['Aplat doré (--accent) contre la surface, bouton signature','--accent','--surface',3],
 ['Aplat doré contre la carte','--accent','--surface-raised',3],
];
const extra={nuit:[],ivoire:[]};
function run(name,amb){
 const out=[];
 for(const[l,f,b,t] of pairs){
  const bg=rgb(res(amb[b]||'var('+b+')',amb)),fgv=res(amb[f],amb);
  const fg=over(fgv,bg);const r=ratio(fg,bg);
  out.push({amb:name,l,f,b,fgHex:hex(fg),bgHex:hex(bg),r,t,ok:r>=t});
 }
 // Gold-500 sur ivoire (contre-exemple documenté) et dérivés
 return out}
const rows=[...run('nuit',nuit),...run('ivoire',ivoire)];
const fixed=[['Doré de marque #C7A362 sur ivoire #F7F4EF (interdit en texte)','--color-gold-500','--color-ivory-50'],
 ['Doré de marque sur carte ivoire','--color-gold-500','--color-ivory-25'],
 ['Doré foncé sur ivoire','--color-gold-700','--color-ivory-50'],
 ['Doré foncé sur carte ivoire','--color-gold-700','--color-ivory-25'],
 ['Ivoire sur bleu foncé','--color-ivory-50','--color-navy-900'],
 ['Bleu foncé sur doré','--color-navy-900','--color-gold-500']];
const sortie={rows:rows.map(x=>({...x,r:+x.r.toFixed(2)})),fixed:fixed.map(([l,f,b])=>({l,f:prim[f],b:prim[b],r:+ratio(rgb(prim[f]),rgb(prim[b])).toFixed(2)}))};
console.log(JSON.stringify(sortie,null,1));
if(rows.some(x=>!x.ok))console.error('Couples sous le seuil : voir docs/design/jetons.md pour leur traitement.');
