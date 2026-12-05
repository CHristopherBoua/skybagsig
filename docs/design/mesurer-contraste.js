// Mesure des contrastes WCAG 2.x des jetons Signature.
//
// Usage : node docs/design/mesurer-contraste.js [chemin/vers/tokens.css] [--markdown]
//
// Lit tokens.css, résout les jetons (var(), alpha) pour chaque ambiance et
// calcule le rapport de chaque couple prévu. Code de sortie 1 si un couple
// prévu est sous son seuil : le script sert de garde-fou.
// --markdown : tableaux prêts à coller dans docs/design/jetons.md.
const fs = require('fs');

const args = process.argv.slice(2);
const markdown = args.includes('--markdown');
const file = args.find((a) => !a.startsWith('--')) || 'web/src/styles/tokens.css';
const css = fs.readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');

// Primitives de couleur : --color-xxx: #rrggbb
const prim = {};
for (const m of css.matchAll(/(--color-[a-z0-9-]+):\s*(#[0-9a-f]{6})\s*;/gi)) prim[m[1]] = m[2];

// Variables déclarées dans le bloc qui suit le sélecteur donné.
function block(sel) {
  const i = css.indexOf(sel + ' {');
  if (i < 0) throw new Error('Bloc introuvable : ' + sel);
  const j = css.indexOf('\n}', i);
  const o = {};
  for (const x of css.slice(i, j).matchAll(/(--[a-z0-9-]+):\s*([^;]+);/g)) o[x[1]] = x[2].trim();
  return o;
}
const nuit = block('[data-ambiance="nuit"]');
const ivoire = { ...nuit, ...block('[data-ambiance="ivoire"]') };

const hexToRgb = (h) => ({
  r: parseInt(h.substr(1, 2), 16),
  g: parseInt(h.substr(3, 2), 16),
  b: parseInt(h.substr(5, 2), 16),
  a: 1,
});
// Résout une valeur de jeton en {r,g,b,a}.
function res(v, amb, d = 0) {
  if (d > 8) throw new Error('Boucle de références : ' + v);
  let m;
  if ((m = v.match(/^var\((--[a-z0-9-]+)\)$/))) {
    const k = m[1];
    if (k.startsWith('--color-')) return hexToRgb(prim[k]);
    if (!(k in amb)) throw new Error('Jeton absent : ' + k);
    return res(amb[k], amb, d + 1);
  }
  if ((m = v.match(/^rgb\((\d+) (\d+) (\d+) \/ ([\d.]+)\)$/))) return { r: +m[1], g: +m[2], b: +m[3], a: +m[4] };
  if (v[0] === '#') return hexToRgb(v);
  throw new Error('Valeur non gérée : ' + v);
}
const token = (amb, name) => {
  if (!(name in amb)) throw new Error('Jeton absent : ' + name);
  return res(amb[name], amb);
};
const over = (f, b) => ({
  r: f.r * f.a + b.r * (1 - f.a),
  g: f.g * f.a + b.g * (1 - f.a),
  b: f.b * f.a + b.b * (1 - f.a),
  a: 1,
});
const lum = ({ r, g, b }) => {
  const [R, G, B] = [r, g, b].map((v) => {
    v /= 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * R + 0.7152 * G + 0.0722 * B;
};
const ratio = (a, b) => {
  const x = lum(a);
  const y = lum(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};
const hex = (c) => '#' + [c.r, c.g, c.b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('').toUpperCase();
const fr = (n, d = 2) => n.toFixed(d).replace('.', ',');

const T = 4.5; // texte (WCAG 1.4.3)
const C = 3; // composant d'interface ou graphique (WCAG 1.4.11)
const SURF = ['--surface', '--surface-raised', '--surface-sunken'];
const nom = { '--surface': 'surface', '--surface-raised': 'carte', '--surface-sunken': 'zone en creux', '--surface-hover': 'carte survolée' };

// Couples prévus : [libellé, premier plan, fond, seuil]. Valables pour les deux ambiances.
const pairs = [];
const sur = (label, fg, bgs, seuil) => bgs.forEach((bg) => pairs.push([`${label} sur ${nom[bg]}`, fg, bg, seuil]));
sur('Texte courant', '--text', [...SURF, '--surface-hover'], T);
sur('Texte secondaire', '--text-muted', [...SURF, '--surface-hover'], T);
sur('Texte, surtitre ou icône dorés (--accent-on-surface)', '--accent-on-surface', [...SURF, '--surface-hover'], T);
sur('Lien (--link)', '--link', [...SURF, '--surface-hover'], T);
sur('Lien survolé (--link-hover)', '--link-hover', [...SURF, '--surface-hover'], T);
sur('Texte indicatif de champ (--text-placeholder)', '--text-placeholder', SURF, T);
sur('Message d\'erreur (--danger)', '--danger', [...SURF, '--surface-hover'], T);
sur('Message de succès (--success)', '--success', [...SURF, '--surface-hover'], T);
sur('Message d\'alerte (--warning)', '--warning', [...SURF, '--surface-hover'], T);
pairs.push(
  ['Libellé du bouton signature (--signature-text)', '--signature-text', '--signature-bg', T],
  ['Libellé du bouton signature survolé', '--signature-text', '--signature-bg-hover', T],
  ['Avion et filet du bouton signature (--signature-icon), graphique', '--signature-icon', '--signature-bg', C],
  ['Avion et filet du bouton signature survolé', '--signature-icon', '--signature-bg-hover', C],
  ['Texte sur aplat doré décoratif (--text-on-accent)', '--text-on-accent', '--accent', T],
  ['Texte sur aplat doré décoratif survolé', '--text-on-accent', '--accent-hover', T],
  ['Libellé sur indicateur d\'état (--text-on-accent-strong)', '--text-on-accent-strong', '--accent-strong', T],
);
sur('Aplat du bouton signature (--signature-bg)', '--signature-bg', [...SURF, '--surface-hover'], C);
sur('Aplat du bouton signature survolé (--signature-bg-hover)', '--signature-bg-hover', SURF, C);
sur('Indicateur d\'état (--accent-strong) contre', '--accent-strong', [...SURF, '--surface-hover'], C);
sur('Bordure de champ ou de case (--line-strong)', '--line-strong', SURF, C);
sur('Anneau de focus (--focus)', '--focus', [...SURF, '--surface-hover'], C);

// Usages interdits, mesurés pour mémoire : ils n'entrent pas dans le code de sortie.
const interdits = [
  ['Aplat doré #C7A362 en ivoire comme limite ou indicateur', 'ivoire', '--accent', '--surface', C],
  ['Aplat doré #C7A362 en ivoire sur carte', 'ivoire', '--accent', '--surface-raised', C],
  ['Bordure de champ sur carte survolée', 'nuit', '--line-strong', '--surface-hover', C],
  ['Texte indicatif sur carte survolée', 'nuit', '--text-placeholder', '--surface-hover', T],
];

function mesure(amb, fg, bg) {
  const b = token(amb, bg);
  const f = over(token(amb, fg), b);
  return { fgHex: hex(f), bgHex: hex(b), r: ratio(f, b) };
}
const ambiances = { nuit, ivoire };
const rows = [];
for (const [name, amb] of Object.entries(ambiances))
  for (const [l, f, b, t] of pairs) rows.push({ amb: name, l, t, ...mesure(amb, f, b) });

// Couples sur fond composite (composants de structure, #14) : un fond translucide
// posé sur un fond variable, ou une forme décorative sous du texte. Valeurs
// pires cas : [libellé, ambiance, premier plan, fond, opacité du fond, fond
// derrière (jeton) ou primitive, seuil].
// Pilule d'en-tête : toujours nuit, posée sur n'importe quelle page, y compris
// ivoire ou une photo claire (ivory-25 est le plus clair des jetons).
const composites = [];
const pill = (label, fg, alpha, backdrop, t) => composites.push([`${label}, pilule à ${Math.round(alpha * 100)} % sur ${backdrop}`, 'nuit', fg, '--surface-sunken', alpha, backdrop, t]);
for (const [alpha, backdrop] of [[0.9, '--color-ivory-25'], [0.9, '--color-ivory-50'], [0.95, '--color-ivory-25']]) {
  pill('Texte courant (--text)', '--text', alpha, backdrop, T);
  pill('Texte secondaire (--text-muted)', '--text-muted', alpha, backdrop, T);
  pill('Texte doré (--accent-on-surface)', '--accent-on-surface', alpha, backdrop, T);
  pill('Texte indicatif (--text-placeholder)', '--text-placeholder', alpha, backdrop, T);
  pill('Bordure du bouton Connexion (--line-strong)', '--line-strong', alpha, backdrop, C);
  pill('Souligné de l’entrée active et barre de progression (--accent-strong)', '--accent-strong', alpha, backdrop, C);
  pill('Anneau de focus (--focus)', '--focus', alpha, backdrop, C);
}
// Forme dorée en coin de l'en-tête de page : aplat --accent à 14 % sous le texte.
for (const amb of ['nuit', 'ivoire'])
  for (const s of ['--surface', '--surface-sunken'])
    for (const [l, fg] of [['Texte courant', '--text'], ['Texte secondaire', '--text-muted'], ['Surtitre ou accent de titre doré', '--accent-on-surface'], ['Lien', '--link']])
      if (!(amb === 'ivoire' && s === '--surface-sunken' && (fg === '--accent-on-surface' || fg === '--link'))) // 4,33:1 : interdit, voir composants-structure.md
        composites.push([`${l} sur forme dorée à 14 % posée sur ${nom[s]}`, amb, fg, '--accent', 0.14, s, T]);
const compoRows = composites.map(([l, amb, fg, bg, alpha, back, t]) => {
  const ambObj = amb === 'nuit' ? nuit : ivoire;
  const behind = back.startsWith('--color-') ? hexToRgb(prim[back]) : token(ambObj, back);
  const b = over({ ...token(ambObj, bg), a: alpha }, behind);
  const f = over(token(ambObj, fg), b);
  return { amb, l, t, fgHex: hex(f), bgHex: hex(b), r: ratio(f, b) };
});
rows.push(...compoRows);
for (const row of rows) row.ok = row.r >= row.t;
const refus = interdits.map(([l, name, f, b, t]) => ({ amb: name, l, t, ...mesure(ambiances[name], f, b) }));

// Références de marque (primitives)
const fixed = [
  ['Doré de marque #C7A362 sur ivoire #F7F4EF (interdit en texte)', '--color-gold-500', '--color-ivory-50'],
  ['Doré de marque sur carte ivoire', '--color-gold-500', '--color-ivory-25'],
  ['Doré foncé sur ivoire', '--color-gold-700', '--color-ivory-50'],
  ['Doré foncé sur carte ivoire', '--color-gold-700', '--color-ivory-25'],
  ['Ivoire sur bleu nuit', '--color-ivory-50', '--color-navy-900'],
  ['Bleu nuit sur doré', '--color-navy-900', '--color-gold-500'],
  ['Doré sur bleu nuit', '--color-gold-500', '--color-navy-900'],
];
const refs = fixed.map(([l, f, b]) => ({ l, f: prim[f], b: prim[b], r: ratio(hexToRgb(prim[f]), hexToRgb(prim[b])) }));

if (markdown) {
  for (const name of Object.keys(ambiances)) {
    console.log(`### Ambiance ${name}\n`);
    console.log('| Couple | Premier plan | Fond | Rapport | Seuil | Résultat |\n|---|---|---|---|---|---|');
    for (const x of rows.filter((y) => y.amb === name))
      console.log(`| ${x.l} | \`${x.fgHex}\` | \`${x.bgHex}\` | ${fr(x.r)}:1 | ${fr(x.t)}:1 | ${x.ok ? 'AA' : '**Échec**'} |`);
    console.log();
  }
  console.log('### Usages interdits\n');
  console.log('| Couple | Ambiance | Premier plan | Fond | Rapport | Seuil |\n|---|---|---|---|---|---|');
  for (const x of refus) console.log(`| ${x.l} | ${x.amb} | \`${x.fgHex}\` | \`${x.bgHex}\` | ${fr(x.r)}:1 | ${fr(x.t)}:1 |`);
  console.log('\n### Références de marque\n');
  console.log('| Couple | Premier plan | Fond | Rapport |\n|---|---|---|---|');
  for (const x of refs) console.log(`| ${x.l} | \`${x.f.toUpperCase()}\` | \`${x.b.toUpperCase()}\` | ${fr(x.r)}:1 |`);
} else {
  const line = (a, l, f, b, r, t, s) => console.log(`${a.padEnd(6)} ${l.padEnd(72)} ${f} ${b} ${fr(r).padStart(5)} (seuil ${fr(t, 1)}) ${s}`);
  for (const x of rows) line(x.amb, x.l, x.fgHex, x.bgHex, x.r, x.t, x.ok ? 'AA' : 'ECHEC');
  console.log('\nUsages interdits (pour mémoire, hors code de sortie) :');
  for (const x of refus) line(x.amb, x.l, x.fgHex, x.bgHex, x.r, x.t, x.r >= x.t ? 'atteint' : 'sous le seuil');
  console.log('\nRéférences de marque :');
  for (const x of refs) console.log(`${x.l.padEnd(66)} ${x.f.toUpperCase()} ${x.b.toUpperCase()} ${fr(x.r)}`);
}

const echecs = rows.filter((x) => !x.ok);
console.error(`\n${rows.length} couples prévus, ${echecs.length} sous le seuil.`);
for (const x of echecs) console.error(`ECHEC ${x.amb} : ${x.l} ${fr(x.r)}:1 < ${fr(x.t, 1)}:1`);
if (echecs.length) process.exitCode = 1;
