// regTracker : le graphe des documents liés à un article, et le lecteur qui les ouvre.
// Chaque page reste lisible sans JavaScript : l'article et la liste de ses documents sont dans le HTML.
import { langue, L, types, sources } from "@params";

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const M = L.mots, dis = (cle, v = {}) => M[cle].replace(/\{(\w+)\}/g, (_, k) => v[k]);
const jour = (d) => d ? new Date(d + "T12:00").toLocaleDateString(langue === "fr" ? "fr-BE" : "en-GB", { day: "numeric", month: "long", year: "numeric" }).replace(/^1 (?=[a-zéû]+ )/, "1er ") : "";
const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
const etroit = matchMedia("(max-width:900px)");

const pages = new Map();
async function page(url) {
  if (!pages.has(url)) pages.set(url, fetch(url).then((r) => { if (!r.ok) throw new Error(r.status); return r.text(); }).then((t) => new DOMParser().parseFromString(t, "text/html")));
  try { return await pages.get(url); } catch (e) { pages.delete(url); throw e; }
}

const el = (tag, attrs = {}, ...enfants) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") n.className = v;
    else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
    else if (v !== false && v != null) n.setAttribute(k, v === true ? "" : v);
  }
  for (const e of enfants.flat()) if (e != null) n.append(e);
  return n;
};

function demarrerGraphe() {
const G = JSON.parse($("donnees").textContent);
const graphe = $("graphe"), monde = $("monde"), svg = monde.querySelector("svg");

/* ---------- Arbre des points ---------- */
const FAMILLES = L.familles;
const POLES = [["3", "soft"], ["avroy", "avroy"], ["prep", "prep"], ["modif", "loi"], ["considerants", "cons"], ["liens", "loi"], ["2", "exec"], ["4", "dec"], ["cjeu", "dec"]];
const FIXES = ["avroy", "prep", "considerants", "liens", "4", "cjeu"];   // pôles au nom fixe ; les autres se nomment d'après leur contenu
const cleDoc = (d) => d.niveau === "histoire" ? (d.type === "amending" ? "modif" : "prep") : d.niveau;
function nommer(lot) {
  const nb = new Map(); for (const n of lot) nb.set(n.d.type, (nb.get(n.d.type) || 0) + 1);
  const o = ["guidelines", "code"], cles = [...nb.keys()].sort((a, b) => (o.indexOf(a) + 9) % 9 - (o.indexOf(b) + 9) % 9);
  const mots = cles.map((t, i) => { const m = nb.get(t) > 1 ? L.pluriel[t] || types[t] : types[t] || t; return i && !/^[A-Z]&/.test(m) ? m[0].toLowerCase() + m.slice(1) : m; });
  return mots.length > 1 ? mots.slice(0, -1).join(", ") + M.et + mots[mots.length - 1] : mots[0];
}
const mandat = (m) => { const x = /^Art\. (\d+[a-z]*)(?:\((\d+)\))?/.exec(m || ""); return x ? { art: x[1], par: x[2] } : null; };
const grp = (id, nom, enfants) => ({ id, genre: "groupe", r: 7.5, nom, nb: enfants.length, titre: nom, enfants });
const lien = (x, sens) => ({ id: x.ref, genre: "article", r: 5, x: x.ref.startsWith("annex-") ? x : null, n: x.num, url: x.url, titre: `${x.nom}${x.intitule ? ", " + x.intitule : ""} (${sens})` });

function arbre() {
  const rac = { id: "racine", genre: "racine", fam: "loi", r: 23, titre: `${G.titre}${G.intitule ? ", " + G.intitule : ""}`, enfants: [] };
  const docs = G.docs.map((d, i) => ({ id: `doc${i}`, genre: "doc", r: 6.5, d, titre: d.titre, m: mandat(d.mandat) }));
  for (const [cle, fam] of POLES) {
    let f = [], [nom, aide] = FIXES.includes(cle) ? L.poles[cle] : ["", ""];
    if (cle === "considerants") f = G.considerants.map((n) => ({ id: `c${n}`, genre: "considerant", r: 4.5, n: String(n), titre: `${M.considerant} ${n}` }));
    else if (cle === "avroy") f = G.blog.map((b, i) => ({ id: `b${i}`, genre: "doc", r: 6.5, b, titre: b.titre }));
    else if (cle === "liens") {
      const cites = G.cites.map((x) => lien(x, M.cite)), citants = G.citants.map((x) => lien(x, M.citant));
      f = cites.length + citants.length > 10 && cites.length > 1 && citants.length > 1 ? [grp("liens/ici", M.cites, cites), grp("liens/la", M.citants, citants)] : [...cites, ...citants];
    } else {
      const lot = docs.filter((n) => cleDoc(n.d) === cle), par = new Map(); if (!lot.length) continue;
      nom = nom || nommer(lot); aide = aide || `${nom}. ${FAMILLES[fam][1]}`;
      for (const n of lot) { if (!par.has(n.d.type)) par.set(n.d.type, []); par.get(n.d.type).push(n); }
      f = par.size === 1 ? lot : [...par].flatMap(([t, l]) => l.length > 1 ? [grp(`${cle}/${t}`, L.pluriel[t] || types[t], l)] : l);
    }
    if (!f.length) continue;
    const nb = f.reduce((s, x) => s + (x.enfants ? x.enfants.length : 1), 0);
    rac.enfants.push({ id: `p/${cle}`, cle, genre: "pole", fam, r: 7 + Math.min(6, Math.sqrt(nb) * 1.3), nom, nb, titre: aide, enfants: f });
  }
  (function lie(n) { for (const e of n.enfants || []) { e.parent = n; e.fam = e.fam || n.fam; lie(e); } })(rac);
  return rac;
}

/* ---------- État ---------- */
let racine, ouverts = new Set(), tout = false, focusPar = null;
const noeuds = new Map();             // id -> {n, el, trait, x, y, s, cible, part}
const cam = { x: 0, y: 0, k: 1 };
const estOuvert = (n) => n.genre === "racine" || tout || ouverts.has(n.id);
const visibles = () => { const l = []; (function v(n) { l.push(n); if (n.enfants && estOuvert(n)) n.enfants.forEach(v); })(racine); return l; };

/* ---------- Étiquettes : mesurées avant la disposition, pour que rien ne se recouvre ---------- */
const crayon = document.createElement("canvas").getContext("2d");
const STYLE = { pole: [13, 500, 128, 3], groupe: [12, 500, 120, 2], doc: [12, 400, 146, 3], article: [11.5, 400, 90, 1], considerant: [11, 400, 60, 1] };
function mesurer(n) {
  if (n.boite) return n.boite;
  if (n.genre === "racine") return n.boite = { w: 2 * n.r, h: 2 * n.r, lignes: [] };
  const [px, gras, max, nbMax] = STYLE[n.genre], [texte, sous] = libelle(n), larg = (t, g = gras, p = px) => { crayon.font = `${g} ${p}px Poppins, sans-serif`; return crayon.measureText(t).width; };
  let lignes = [""]; for (const m of texte.split(" ")) { const t = (lignes[lignes.length - 1] + " " + m).trim(); if (larg(t) <= max || !lignes[lignes.length - 1]) lignes[lignes.length - 1] = t; else lignes.push(m); }
  if (lignes.length > nbMax) { lignes.length = nbMax; let d = lignes[nbMax - 1]; while (larg(d + "…") > max) d = d.slice(0, -1); lignes[nbMax - 1] = d.trimEnd() + "…"; }
  const lh = Math.round(px * 1.28), w = Math.max(24, 2 * n.r, ...lignes.map((l) => larg(l)), sous ? larg(sous, 300, 11) : 0) + 4;
  return n.boite = { w, h: 2 * n.r + 4 + lh * (lignes.length + (sous ? 1 : 0)), lh, px, gras, lignes, sous };
}
/* ---------- Disposition : ressorts et collisions, calculés d'un trait puis animés ---------- */
const MASSE = { doc: 1.15, groupe: .8, article: .5, considerant: .42 };
function disposer(liste) {
  const P = new Map(), poles = racine.enfants;
  const poids = poles.map((p) => { let q = 1; if (estOuvert(p)) q += Math.min(3, p.enfants.reduce((s, e) => s + MASSE[e.genre] * (e.enfants && estOuvert(e) ? 1 + e.enfants.length * .5 : 1), 0) * .5); return q; });
  const total = poids.reduce((a, b) => a + b, 0); let t = -.25 - Math.PI * (poids[0] || 0) / total;
  const poser = (n, x, y, ang, plus) => { const b = mesurer(n), haut = n.genre !== "racine" && Math.sin(ang) < -.08, v = { x, y, ang, haut, dy: (b.h / 2 - n.r) * (haut ? -1 : 1), w: b.w / 2, h: b.h / 2, ...plus }; P.set(n.id, v); return v; };
  poser(racine, 0, 0, 0, { fixe: 1, w: 32, h: 32 });
  poles.forEach((p, i) => {
    const angle = t + Math.PI * poids[i] / total; t += 2 * Math.PI * poids[i] / total;
    (function pose(n, ang, dist, ouv) {
      const base = P.get(n.parent.id), v = poser(n, base.x + Math.cos(ang) * dist, base.y + Math.sin(ang) * dist, ang, { parent: base, L: dist, pole: n.genre === "pole" });
      if (!n.enfants || !estOuvert(n)) return;
      const k = n.enfants.length, eventail = Math.min(ouv, k * .62), petits = MASSE[n.enfants[0].genre] <= .5, rangs = petits ? Math.ceil(k / 9) : k > 6 ? 2 : 1;
      n.enfants.forEach((e, j) => { const a = ang + (k > 1 ? (j / (k - 1) - .5) * eventail : 0), b = mesurer(e);
        pose(e, a, 34 + n.r + v.w * .75 * Math.abs(Math.cos(a)) + 2 * v.h * Math.abs(Math.sin(a)) + b.w / 2 * Math.abs(Math.cos(a)) + (j % rangs) * (petits ? 40 : 76), 2.4); });
    })(p, angle, 78 + mesurer(p).w / 2 * Math.abs(Math.cos(angle)) + (estOuvert(p) ? Math.min(90, p.enfants.length * 14) * (tout ? 1 : .4) : 0), tout ? Math.max(1.5, Math.min(3.2, 2 * Math.PI * poids[i] / total * 1.5)) : 3.2);
  });
  const L = liste.map((n) => P.get(n.id));
  for (let it = 0; it < 420; it++) {
    const f = 1 - it / 420;
    for (const v of L) if (v.parent) {
      const dx = v.x - v.parent.x, dy = v.y - v.parent.y, d = Math.hypot(dx, dy) || 1, e = (v.L - d) / d * .14 * f;
      v.x += dx * e; v.y += dy * e;
      const tx = v.parent.x + Math.cos(v.ang) * v.L, ty = v.parent.y + Math.sin(v.ang) * v.L, a = (v.pole ? .06 : .03) * f;
      v.x += (tx - v.x) * a; v.y += (ty - v.y) * a;
    }
    for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) {
      const a = L[i], b = L[j], dx = b.x - a.x, dy = b.y + b.dy - a.y - a.dy, px = a.w + b.w + 12 - Math.abs(dx), py = a.h + b.h + 10 - Math.abs(dy);
      if (px <= 0 || py <= 0) continue;
      const mx = px < py ? px * (dx < 0 ? -.5 : .5) : 0, my = px < py ? 0 : py * (dy < 0 ? -.5 : .5);
      if (a.fixe) { b.x += 2 * mx; b.y += 2 * my; } else if (b.fixe) { a.x -= 2 * mx; a.y -= 2 * my; } else { a.x -= mx; a.y -= my; b.x += mx; b.y += my; }
    }
  }
  return P;
}

/* ---------- Étiquette d'un point : [titre, ligne discrète] ---------- */
function libelle(n) {
  if (n.enfants) return [n.nom, String(n.nb)];
  if (n.genre === "considerant") return [n.n];
  if (n.genre === "article") return [`${n.x ? M.annexe : M.art} ${n.n}`];
  if (n.b) return [n.b.titre, n.b.date.slice(0, 4)];
  const d = n.d, an = (d.statut === "draft" ? M.projet + ", " : "") + d.date.slice(0, 4);
  const x = /(COM|SWD|C)\(\d{4}\) \d+/.exec(d.titre) || /^(Règlement|Directive|Regulation)[^\d]{0,12}(\((UE|EU)\) )?\d+\/\d+/.exec(d.titre);
  if (["proposal", "amending"].includes(d.type) && x) return [`${types[d.type]} ${x[0].replace(/ /g, "\u00a0")}`, an];
  return [d.titre.replace(/^.* - (?:(chapitre .*)|(.*) chapter)$/i, (_, f, e) => "Code, " + (f || e))
    .replace(/ (de la Commission|du Parlement européen et du Conseil|of the European Parliament and of the Council|by the Commission)(?= (du|of|sur|on) )/, "")
    .replace(/ (du \d+(er)? [a-zéû]+ \d{4}|of \d+ [A-Z][a-z]+ \d{4})/, ""), an];
}
function dire(n) {
  $("survol").classList.toggle("vide", !n);
  $("survol").textContent = !n ? M.aide : n.titre + (n.d ? ". " + (n.d.texte ? M.a_lire : n.d.pdf ? M.a_telecharger : M.a_la_source) : "");
}
/* La bande de lecture réserve d'avance la place du plus long titre de l'article : le graphe ne bouge pas au survol */
function reserver() {
  const s = $("survol"); s.style.minHeight = ""; let m = 0; (function f(n) { dire(n); m = Math.max(m, Math.ceil(s.getBoundingClientRect().height)); (n.enfants || []).forEach(f); })(racine); dire(null); s.style.minHeight = m + "px";
}
/* Au survol : le point, son chemin jusqu'à l'article et ses enfants restent nets, le reste s'efface */
function eclairer(n) {
  const chemin = new Set(); for (let p = n; p; p = p.parent) chemin.add(p);
  for (const v of noeuds.values()) {
    const lie = n && (chemin.has(v.n) || v.n.parent === n), hors = n ? !lie : !!focusPar && !concerne(v.n);
    v.el.classList.toggle("estompe", hors); v.el.classList.toggle("voisin", !!lie);
    if (v.trait) { v.trait.classList.toggle("vif", !!lie); v.trait.classList.toggle("estompe", hors); }
  }
}
function creer(n) {
  const el = document.createElement("button"), b = mesurer(n);
  el.type = "button"; el.dataset.c = n.fam; el.className = "bulle " + n.genre + (n.d && n.d.statut === "draft" ? " projet" : "");
  el.style.width = b.w + "px"; el.style.height = b.h + "px"; el.setAttribute("aria-label", n.enfants && n.genre !== "racine" ? `${n.nom}, ${n.nb}` : n.titre);
  el.innerHTML = `<i style="width:${2 * n.r}px;height:${2 * n.r}px">${n.genre === "racine" ? esc(G.num) : ""}</i>` + (b.lignes.length ? `<span style="font:${b.gras} ${b.px}px/${b.lh}px Poppins,sans-serif">${b.lignes.map(esc).join("<br>")}${b.sous ? `<br><small style="font-size:11px">${esc(b.sous)}</small>` : ""}</span>` : "");
  el.onclick = () => { if (!glisse) agir(n); };
  el.onmouseenter = el.onfocus = () => { if (prise) return; dire(n); eclairer(n); lierPara(n); };
  el.onmouseleave = el.onblur = () => { if (prise) return; dire(null); eclairer(null); lierPara(fiche.n); };
  monde.append(el);
  let trait = null;
  if (n.parent) { trait = document.createElementNS("http://www.w3.org/2000/svg", "line"); trait.dataset.c = n.fam; svg.append(trait); }
  return { n, el, trait };
}
/* L'étiquette se place du côté opposé au centre : au-dessus du point en haut du graphe, au-dessous en bas */
function orienter(v, haut) {
  if (v.haut === haut) return; v.haut = haut; const b = mesurer(v.n), i = v.el.firstChild, t = v.el.children[1];
  i.style.top = haut ? "auto" : 0; i.style.bottom = haut ? 0 : "auto"; if (t) { t.style.top = haut ? 0 : "auto"; t.style.bottom = haut ? "auto" : 0; }
  v.oy = haut ? b.h - v.n.r : v.n.r; v.el.style.transformOrigin = `${b.w / 2}px ${v.oy}px`;
}

/* ---------- Rendu et animation ---------- */
let anim = 0;
function rendre(cadre = true) {
  const liste = visibles(), P = disposer(liste), ids = new Set(liste.map((n) => n.id));
  for (const n of liste) {
    let v = noeuds.get(n.id);
    if (!v) { const o = n.parent && noeuds.get(n.parent.id); v = Object.assign(creer(n), { x: o ? o.x : 0, y: o ? o.y : 0, s: 0 }); noeuds.set(n.id, v); }
    const p = P.get(n.id); v.part = false; v.de = { x: v.x, y: v.y, s: v.s }; v.a = { x: p.x, y: p.y, s: 1 }; v.boite = p; orienter(v, p.haut);
    if (n.enfants && n.genre !== "racine") v.el.setAttribute("aria-expanded", estOuvert(n));
  }
  eclairer(null);
  for (const [id, v] of noeuds) if (!ids.has(id)) {
    let p = v.n.parent; while (p && !ids.has(p.id)) p = p.parent; const c = p ? P.get(p.id) : { x: 0, y: 0 };
    v.part = true; v.de = { x: v.x, y: v.y, s: v.s }; v.a = { x: c.x, y: c.y, s: 0 };
  }
  const c0 = { ...cam }, c1 = cadre ? cadrage(liste, P) : c0;
  jouer(c0, c1);
}
function cadrage(liste, P) {
  const W = graphe.clientWidth, H = graphe.clientHeight, hl = $("pied").offsetHeight; let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const n of liste) { const p = P.get(n.id), y = p.y + p.dy; x0 = Math.min(x0, p.x - p.w); y0 = Math.min(y0, y - p.h); x1 = Math.max(x1, p.x + p.w); y1 = Math.max(y1, y + p.h); }
  const k = Math.min(1.15, (W - 48) / (x1 - x0), (H - hl - 96) / (y1 - y0));
  return { k, x: W / 2 - k * (x0 + x1) / 2, y: (H - hl + 48) / 2 - k * (y0 + y1) / 2 };
}
function jouer(c0, c1) {
  cancelAnimationFrame(anim); const t0 = performance.now(), T = calme ? 1 : 620;
  const pas = (t) => {
    const q = Math.min(1, (t - t0) / T), e = calme ? 1 : 1 - Math.pow(1 - q, 4);
    for (const v of noeuds.values()) for (const k of ["x", "y", "s"]) v[k] = v.de[k] + (v.a[k] - v.de[k]) * e;
    for (const k of ["x", "y", "k"]) cam[k] = c0[k] + (c1[k] - c0[k]) * e;
    if (q >= 1) for (const [id, v] of noeuds) if (v.part) { v.el.remove(); v.trait && v.trait.remove(); noeuds.delete(id); }
    peindre(); if (q < 1) anim = requestAnimationFrame(pas);
  };
  if (document.hidden || calme) pas(t0 + T); else anim = requestAnimationFrame(pas);
}
function peindre() {
  monde.style.transform = `translate(${cam.x}px,${cam.y}px) scale(${cam.k})`; monde.style.setProperty("--et", Math.max(0, Math.min(1, (cam.k - .4) / .2)));
  for (const v of noeuds.values()) {
    v.el.style.transform = `translate(${v.x - mesurer(v.n).w / 2}px,${v.y - v.oy}px) scale(${Math.max(v.s, .001)})`;
    if (v.trait) {
      const p = noeuds.get(v.n.parent.id); if (!p) { v.trait.style.display = "none"; continue; }
      const dx = v.x - p.x, dy = v.y - p.y, d = Math.hypot(dx, dy) || 1, i = Math.min(1, p.n.r * p.s / d), j = Math.max(0, 1 - v.n.r * v.s / d);
      v.trait.style.display = i < j ? "" : "none";
      v.trait.setAttribute("x1", p.x + dx * i); v.trait.setAttribute("y1", p.y + dy * i); v.trait.setAttribute("x2", p.x + dx * j); v.trait.setAttribute("y2", p.y + dy * j);
    }
  }
}

/* ---------- Actions ---------- */
function agir(n) {
  if (n.genre === "racine") { ouverts.clear(); tout = false; focusPar = null; majOutils(); return rendre(); }
  if (n.enfants) return basculer(n);
  if (n.genre === "article" && !n.x) { location.href = n.url; return; }
  ouvrirFiche(n);
}
function basculer(n) {
  const o = estOuvert(n);
  if (tout) { tout = false; ouverts = new Set(); (function t(m) { for (const e of m.enfants || []) if (e.enfants) { ouverts.add(e.id); t(e); } })(racine); }
  focusPar = null;
  if (o) ouverts.delete(n.id);
  else { if (n.genre === "pole") ouverts.clear(); ouverts.add(n.id); }
  majOutils(); rendre();
}
function majOutils() { $("tout").textContent = tout ? M.replier : M.deplier; $("tout").setAttribute("aria-pressed", tout); document.querySelectorAll(".puce[data-par]").forEach((p) => p.setAttribute("aria-pressed", !!focusPar && p.dataset.par === focusPar)); }
const duPar = (n, par) => !!n.m && n.m.art === G.num && n.m.par === par;
const concerne = (n) => n.genre === "racine" || duPar(n, focusPar) || (n.enfants || []).some(concerne);
function montrerPar(par) {
  fermerFiche(); tout = false; ouverts.clear();
  if (focusPar === par) focusPar = null;
  else { focusPar = par; (function t(n) { for (const e of n.enfants || []) if (e.enfants && concerne(e)) { ouverts.add(e.id); t(e); } })(racine); }
  majOutils(); rendre();
  if (enListe() && focusPar) { const d = docsRacine().find((n) => duPar(n, par)), a = d && $("liste").querySelector(`[data-noeud="${d.id}"]`); if (a) { a.closest("details").open = true; a.scrollIntoView({ block: "center", behavior: calme ? "auto" : "smooth" }); a.focus({ preventScroll: true }); } }
}
const enListe = () => etroit.matches || document.body.classList.contains("en-liste");
function lierPara(n) { document.querySelectorAll(".para").forEach((p) => p.classList.toggle("lie", fiche.par ? p.dataset.par === fiche.par : !!n && duPar(n, p.dataset.par))); }
const feuillesDe = (n) => n.enfants ? n.enfants.flatMap(feuillesDe) : [n];
const docsRacine = () => feuillesDe(racine).filter((n) => n.d);

/* Paragraphes de l'article : boutons vers le commentaire et vers les documents pris sur cette base */
function annoterTexte() {
  for (const p of document.querySelectorAll(".texte .corps > .rb-pt")) {
    const m = /^(\d+)\.$/.exec(p.querySelector(".rb-n").textContent.trim()); if (!m) continue;
    p.classList.add("para"); p.dataset.par = m[1]; const boutons = [];
    for (const n of docsRacine()) for (const [art, par, sec, titre] of n.d.par || []) if (art === G.num && par === m[1]) {
      const b = document.createElement("button"); b.type = "button"; b.className = "puce soft"; b.textContent = M.commentaire; b.title = titre; b.onclick = () => ouvrirFiche(n, sec); boutons.push(b);
    }
    const nb = docsRacine().filter((n) => duPar(n, m[1])).length;
    if (nb) { const b = document.createElement("button"); b.type = "button"; b.className = "puce"; b.dataset.par = m[1]; b.setAttribute("aria-pressed", "false"); b.textContent = nb > 1 ? dis("base", { n: nb }) : M.base1; b.onclick = () => montrerPar(m[1]); boutons.push(b); }
    if (boutons.length) { const d = document.createElement("div"); d.className = "puces"; d.append(...boutons); p.querySelector(".rb-c").append(d); }
  }
}
function afficherLegende() {
  const l = $("legende"), la = new Set(["loi", ...racine.enfants.map((p) => p.fam)]);
  for (const [f, [nom, aide]] of Object.entries(FAMILLES)) {
    if (!la.has(f)) continue; const b = document.createElement("button"); b.type = "button"; b.dataset.c = f; b.innerHTML = `<b>${esc(nom)}</b>${esc(aide)}`;
    b.onmouseenter = b.onfocus = () => { for (const v of noeuds.values()) { v.el.classList.toggle("phare", v.n.fam === f); v.el.classList.toggle("estompe", v.n.fam !== f); } };
    b.onmouseleave = b.onblur = () => { for (const v of noeuds.values()) v.el.classList.remove("phare"); eclairer(null); };
    b.onclick = () => { tout = false; focusPar = null; ouverts.clear(); racine.enfants.filter((p) => p.fam === f).forEach((p) => ouverts.add(p.id)); majOutils(); rendre(); };
    l.append(b);
  }
}

/* ---------- Fiche : le point s'agrandit pour montrer son contenu ---------- */
const fiche = { n: null, par: null };
function ouvrirFiche(n, section) {
  const f = $("fiche"), deja = !!fiche.n, v = noeuds.get(n.id); if (!deja) { f.getAnimations().forEach((x) => x.cancel()); fiche.retour = document.activeElement; } fiche.n = n;
  let pole = n; while (pole.genre !== "pole") pole = pole.parent;
  const feuilles = feuillesDe(pole).filter((m) => m.genre !== "article" || m.x), i = feuilles.indexOf(n);
  f.innerHTML = `<div class="fiche-tete"><span class="ou" data-c="${n.fam}">${esc(n.parent.nom)}${feuilles.length > 1 ? ` (${dis("rang", { i: i + 1, n: feuilles.length })})` : ""}</span>${feuilles.length > 1 ? `<button type="button" data-pas="-1" aria-label="${M.precedent}">‹</button><button type="button" data-pas="1" aria-label="${M.suivant}">›</button>` : ""}${document.querySelector(".texte") ? `<button type="button" class="agrandir">${document.body.classList.contains("large") ? M.reduire : M.agrandir}</button>` : ""}<button type="button" data-fermer>${M.fermer}</button></div><div class="fiche-corps">${corpsFiche(n)}</div>`;
  fiche.par = null; remplir(n, section);
  f.querySelectorAll("[data-pas]").forEach((b) => b.onclick = () => { ouvrirFiche(feuilles[(i + +b.dataset.pas + feuilles.length) % feuilles.length]); $("fiche").querySelector(`[data-pas="${b.dataset.pas}"]`).focus(); });
  f.querySelector("[data-fermer]").onclick = fermerFiche;
  const g = f.querySelector(".agrandir"); if (g) g.onclick = () => { g.textContent = document.body.classList.toggle("large") ? M.reduire : M.agrandir; };
  f.querySelectorAll("button[data-par]").forEach((b) => b.onclick = () => { const p = document.querySelector(`.para[data-par="${b.dataset.par}"]`); if (p) { if (etroit.matches) fermerFiche(); p.scrollIntoView({ behavior: calme ? "auto" : "smooth", block: "center" }); } });
  f.hidden = false; document.body.classList.add("fiche-ouverte"); lierPara(n);
  const p = document.querySelector(".para.lie"); if (p && !etroit.matches) montrerPara(p);
  if (!deja) {
    if (!calme && !enListe() && v) f.animate([{ clipPath: rond(v) }, { clipPath: `circle(150% at ${pos(v)})` }], { duration: 480, easing: "cubic-bezier(.3,.7,.2,1)" });
    f.querySelector("[data-fermer]").focus({ preventScroll: true });
  }
}
/* Fait défiler la colonne du texte, jamais la page */
function montrerPara(p) {
  const t = document.querySelector(".texte"), a = p.getBoundingClientRect(), b = t.getBoundingClientRect();
  if (a.top < b.top || a.bottom > b.bottom) t.scrollTo({ top: t.scrollTop + a.top - b.top - 20, behavior: calme ? "auto" : "smooth" });
}
const pos = (v) => `${cam.x + v.x * cam.k - 16}px ${cam.y + v.y * cam.k - 16}px`;
const rond = (v) => `circle(${v.n.r * cam.k}px at ${pos(v)})`;
function fermerFiche() {
  const f = $("fiche"); if (f.hidden || !fiche.n) return; const v = noeuds.get(fiche.n.id), retour = fiche.retour;
  fiche.n = null; fiche.par = null; document.body.classList.remove("large", "fiche-ouverte"); lierPara(null);
  const fin = () => { if (!fiche.n) { f.hidden = true; f.innerHTML = ""; if (retour && retour.isConnected) retour.focus({ preventScroll: true }); } };
  if (calme || enListe() || !v) return fin();
  f.animate([{ clipPath: `circle(120% at ${pos(v)})` }, { clipPath: rond(v) }], { duration: 300, easing: "ease-in" }).onfinish = fin;
}
const attente = `<div class="officiel"><p class="note">${M.chargement}</p></div>`;
function corpsFiche(n) {
  if (n.genre === "considerant") return `<h2 id="fiche-titre">${esc(n.titre)}</h2>${attente}`;
  if (n.x) return `<h2 id="fiche-titre">${esc(n.titre.replace(/ \([^()]*\)$/, ""))}</h2><p class="meta"><a href="${esc(n.url)}">${M.ouvrir_annexe}</a></p>${attente}`;
  if (n.b) return `<h2 id="fiche-titre">${esc(n.titre)}</h2><p class="meta">Avroy Tech, ${jour(n.b.date)}. <a href="${esc(n.b.url)}">${M.ouvrir}</a></p>${attente}`;
  const d = n.d, m = n.m, hote = new URL(d.url).hostname.replace(/^www\./, "");
  const base = !d.mandat ? "" : m && m.art === G.num && m.par && document.querySelector(`.para[data-par="${m.par}"]`) ? `<button type="button" data-par="${m.par}">Article ${m.art}, § ${m.par}</button>` : m && m.art !== G.num ? `<a href="${esc(G.base + "article-" + m.art + "/")}">Article ${m.art}${m.par ? ", § " + m.par : ""}</a>` : esc(d.mandat.replace(/^Art\./, "Article"));
  const etat = { draft: M.projet_long, repealed: M.abroge }[d.statut] || "", libre = d.libre ? `<p class="note">${M.libre}</p>` : "", ext = 'target="_blank" rel="noopener"';
  if (d.texte) return `<h2 id="fiche-titre">${esc(d.titre)}</h2><p class="meta">${[esc(sources[d.source] || d.source), jour(d.date), esc(d.reference), esc(etat), base && M.prevu_par + " " + base].filter(Boolean).join(", ")}. <a href="${esc(d.url)}" ${ext}>${M.source}</a></p>${libre}${d.langue !== langue ? `<p class="note">${M["seul_" + d.langue]}</p>` : ""}${attente.replace("<div", `<div lang="${d.langue}"`)}`;
  const li = [[M.nature, esc(types[d.type] || d.type)], [M.auteur, esc(sources[d.source] || d.source)], [M.date, jour(d.date)], [M.reference, esc(d.reference)], [M.statut, esc(etat)], [M.prevu, base]].filter((x) => x[1]);
  const pdf = (d.pdf || []).map(([fr, en, l, no]) => { const x = langue === "fr" ? fr : en; return `<p><a class="lire" href="https://ec.europa.eu/newsroom/dae/redirection/document/${no}" ${ext}>${M.pdf}${x ? `${langue === "fr" ? " " : ""}: ${esc(x)}` : ""} (${M["en_" + l]})</a></p>`; }).join("");
  return `<h2 id="fiche-titre">${esc(d.titre)}</h2><dl>${li.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join("")}</dl>${pdf}<p>${d.pdf ? `<a href="${esc(d.url)}" ${ext}>${M.page_commission}</a>` : `<a class="lire" href="${esc(d.url)}" ${ext}>${esc(dis("lire_sur", { hote }))}</a>`}</p>${libre}`;
}
/* Contenu chargé à la demande : page du site (considérant, annexe, billet) ou texte officiel */
async function remplir(n, section) {
  const zone = $("fiche").querySelector(".officiel"); if (!zone) return;
  try {
    if (n.d) return await lire(n, section, zone);
    const doc = await page(n.genre === "considerant" ? G.recitals : n.x ? n.url : n.b.url), adresse = n.x ? n.url : n.b ? n.b.url : G.recitals;
    const trouve = doc.querySelector(n.genre === "considerant" ? `#recital-${CSS.escape(n.n)} .rb-c` : n.x ? ".corps" : ".post-body"); if (!trouve) throw 0;
    if (fiche.n !== n || !zone.isConnected) return;
    const src = trouve.cloneNode(true);
    src.querySelectorAll("script,style").forEach((x) => x.remove());
    src.querySelectorAll("a[href]").forEach((a) => a.setAttribute("href", new URL(a.getAttribute("href"), new URL(adresse, location.href)).href));
    zone.replaceChildren(...src.childNodes);
  } catch { if (zone.isConnected) zone.innerHTML = `<p class="note">${M.erreur}</p>`; }
}

/* ---------- Lecteur : texte officiel, sommaire, mentions de l'article, suivi du paragraphe commenté ---------- */
const textes = new Map();
async function lire(n, section, zone) {
  const d = n.d, corps = $("fiche").querySelector(".fiche-corps");
  if (!textes.has(d.texte)) { const x = await fetch(d.texte); if (!x.ok) throw 0; textes.set(d.texte, await x.json()); }
  if (fiche.n !== n || !zone.isConnected) return; const t = textes.get(d.texte), notes = new Map(t.notes);
  zone.innerHTML = (t.images ? `<p class="note" lang="${langue}">${M.images}</p>` : "") + t.corps + (t.notes.length ? `<div class="notes">${t.notes.map(([k, x]) => `<p id="n${k}">${k > 1000 ? k % 1000 : k}. ${esc(x)}</p>`).join("")}</div>` : "");
  zone.querySelectorAll(".appel").forEach((a) => { const k = a.dataset.note; a.title = notes.get(k) || ""; if (k > 1000) a.textContent = k % 1000; a.onclick = (e) => { e.preventDefault(); const c = zone.querySelector("#" + CSS.escape("n" + k)); if (c) viser(c, "center"); }; });
  const barre = document.createElement("div"); barre.className = "outils-lecture";
  const viser = (el, bloc) => { const h = el.getBoundingClientRect().top - corps.getBoundingClientRect().top; corps.scrollTop += h - (bloc === "center" ? corps.clientHeight / 3 : 14); };
  if (t.sommaire.length > 2) { const s = document.createElement("select"); s.setAttribute("aria-label", M.sommaire); s.innerHTML = `<option value="">${M.sommaire}</option>` + t.sommaire.map(([i, k, x]) => `<option value="${i}">${"\u2003".repeat(k - 2)}${esc(x)}</option>`).join(""); s.onchange = () => s.value ? viser(zone.querySelector("#" + s.value)) : corps.scrollTop = 0; barre.append(s); }
  const commente = (d.par || []).some((p) => p[0] === G.num);
  if (d.autre) { const x = document.createElement("span"); x.className = "note"; x.textContent = M.numerotation; barre.append(x); }
  else if (!commente && G.type === "article") {
    const L2 = marquer(zone, G.num); let i = -1;
    if (L2.length) {
      const b = document.createElement("div"), c = document.createElement("span"); b.className = "passages";
      const voir = () => { L2.forEach((m, j) => m.classList.toggle("ici", j === i)); c.textContent = i < 0 ? (L2.length > 1 ? dis("mentions", { n: L2.length, a: G.num }) : dis("mention", { a: G.num })) : dis("mention_rang", { a: G.num, i: i + 1, n: L2.length }); if (i >= 0) viser(L2[i], "center"); };
      for (const [x, p, a] of [["‹", -1, M.precedent], ["›", 1, M.suivant]]) { const y = document.createElement("button"); y.type = "button"; y.textContent = x; y.setAttribute("aria-label", a); y.onclick = () => { i = i < 0 ? (p > 0 ? 0 : L2.length - 1) : (i + p + L2.length) % L2.length; voir(); }; b.append(y); }
      b.append(c); barre.append(b); voir();
    }
  }
  if (barre.childNodes.length) corps.before(barre);
  if (section) { const c = zone.querySelector("#" + section); if (c) viser(c); }
  if (commente) {
    const reperes = t.sommaire.filter((x) => x[1] === 2).map((x) => [zone.querySelector("#" + x[0]), (d.par.find((p) => p[0] === G.num && p[2] === x[0]) || [])[1] || null]);
    const suivre = () => { const h = corps.getBoundingClientRect().top + 60; let p = null; for (const [el, par] of reperes) if (el.getBoundingClientRect().top <= h) p = par; if (p === fiche.par) return; fiche.par = p; lierPara(n); const c = p && document.querySelector(`.para[data-par="${p}"]`); if (c && !etroit.matches && !document.body.classList.contains("large")) montrerPara(c); };
    corps.onscroll = suivre; suivre();
  }
}
function marquer(zone, num) {
  const re = new RegExp(`articles? ${num}(?![\\dA-Za-z])`, "gi"), w = document.createTreeWalker(zone, NodeFilter.SHOW_TEXT), l = [], R = []; while (w.nextNode()) if (!w.currentNode.parentElement.closest(".notes")) l.push(w.currentNode);
  for (let t of l) { let m; re.lastIndex = 0; while ((m = re.exec(t.data))) { const r = t.splitText(m.index), s = r.splitText(m[0].length), k = document.createElement("mark"); r.replaceWith(k); k.append(r); R.push(k); t = s; re.lastIndex = 0; } }
  return R;
}


/* ---------- Souris, molette, clavier ---------- */
let glisse = false, prise = null;
graphe.addEventListener("pointerdown", (e) => { if (etroit.matches || e.target.closest(".fiche,.outils,.pied") || e.button) return; glisse = false; prise = { x: e.clientX, y: e.clientY, cx: cam.x, cy: cam.y };
  const b = e.target.closest(".bulle"), v = b && [...noeuds.values()].find((x) => x.el === b); if (v && v.n.parent) prise.v = v; });
addEventListener("pointermove", (e) => {
  if (!prise) return; const dx = e.clientX - prise.x, dy = e.clientY - prise.y;
  if (!glisse && Math.hypot(dx, dy) < 5) return;
  if (!glisse) { glisse = true; graphe.classList.add("tire"); finir();
    if (prise.v) { const l = []; (function f(n) { const v = noeuds.get(n.id); if (v) l.push([v, v.x, v.y]); (n.enfants || []).forEach(f); })(prise.v.n); prise.lot = l; } }
  if (prise.lot) { for (const [v, x, y] of prise.lot) { v.x = v.a.x = x + dx / cam.k; v.y = v.a.y = y + dy / cam.k; } return peindre(); }
  cam.x = prise.cx + dx; cam.y = prise.cy + dy; peindre();
});
addEventListener("pointerup", () => { prise = null; graphe.classList.remove("tire"); setTimeout(() => glisse = false); });
addEventListener("pointercancel", () => { prise = null; glisse = false; graphe.classList.remove("tire"); });
function finir() { cancelAnimationFrame(anim); for (const [id, v] of noeuds) { if (v.part) { v.el.remove(); v.trait && v.trait.remove(); noeuds.delete(id); } else Object.assign(v, v.a); } }
function zoomer(f, x = graphe.clientWidth / 2, y = graphe.clientHeight / 2) { finir(); const k = Math.max(.3, Math.min(2, cam.k * f)); cam.x = x - (x - cam.x) * k / cam.k; cam.y = y - (y - cam.y) * k / cam.k; cam.k = k; peindre(); }
graphe.addEventListener("wheel", (e) => { if (etroit.matches || e.target.closest(".fiche,.pied")) return; e.preventDefault(); const r = graphe.getBoundingClientRect(); zoomer(Math.exp(-e.deltaY * .0012), e.clientX - r.left, e.clientY - r.top); }, { passive: false });
$("plus").onclick = () => zoomer(1.25); $("moins").onclick = () => zoomer(.8); $("cadrer").onclick = () => rendre();
$("tout").onclick = () => { tout = !tout; focusPar = null; ouverts.clear(); majOutils(); rendre(); };
addEventListener("keydown", (e) => { if (e.key === "Escape") fermerFiche(); });
/* Un considérant, une annexe ou un document cité dans le texte ou dans la liste s'ouvre sur place */
document.addEventListener("click", (e) => {
  if (e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
  const a = e.target.closest("a[data-noeud], a.rb-ref[data-ref]"); if (!a || a.closest(".fiche")) return;
  const id = a.dataset.noeud || a.dataset.ref.split("#")[0], n = feuillesDe(racine).find((x) => x.id === id);
  if (n && (n.genre !== "article" || n.x)) { e.preventDefault(); ouvrirFiche(n); }
});
const mode = $("mode"), basculerMode = (l) => { document.body.classList.toggle("en-liste", l); mode.textContent = l ? M.graphe : M.liste; };
mode.onclick = () => { const l = !document.body.classList.contains("en-liste"); fermerFiche(); basculerMode(l); if (!l) rendre(); };

racine = arbre();
for (const p of racine.enfants.slice(0, 1)) ouverts.add(p.id);
$("moins").setAttribute("aria-label", M.reduire); $("plus").setAttribute("aria-label", M.agrandir); $("cadrer").textContent = M.recadrer;
annoterTexte(); afficherLegende(); majOutils(); graphe.classList.add("pret");
if (!racine.enfants.length) graphe.classList.add("seul");
let rt; new ResizeObserver(() => { clearTimeout(rt); rt = setTimeout(() => { if (!graphe.clientHeight || enListe()) return; reserver(); rendre(); }, 60); }).observe(graphe);
document.fonts.load("500 13px Poppins").then(() => document.fonts.load("400 12px Poppins")).then(() => { (function f(n) { n.boite = null; (n.enfants || []).forEach(f); })(racine); for (const v of noeuds.values()) { v.el.remove(); if (v.trait) v.trait.remove(); } noeuds.clear(); reserver(); rendre(); });
window.regtracker = { G, racine: () => racine, noeuds, ouvrirFiche, fermerFiche, docsRacine, feuillesDe, disposer, visibles, cadrage, etat(o, t) { ouverts = new Set(o); tout = t; } };
}

/* ---------- Barre : choix du texte et de l'article, articles consultés ---------- */
async function initBarre() {
  const b = document.querySelector(".barre"); if (!b) return;
  const acte = $("choix-acte"), art = $("choix-article"), P = $("parcours");
  if (acte) acte.onchange = () => { if (acte.value) location.href = acte.value; };
  // retour vers l'article d'où l'on vient, d'après le référent : rien n'est enregistré chez le lecteur
  const v = document.referrer && new URL(document.referrer), m = v && v.origin === location.origin && v.pathname !== location.pathname && /\/regtracker\/([^/]+)\/(article|annex)-([^/]+)\/$/.exec(v.pathname);
  if (m && P) { const nom = [...(acte ? acte.options : [])].find((o) => o.value.endsWith(`/${m[1]}/`)); P.innerHTML = `<a href="${esc(v.pathname)}">‹ ${esc((nom && !nom.selected ? nom.textContent + ", " : "") + (m[2] === "annex" ? M.annexe : "Article") + " " + (m[2] === "annex" ? m[3].toUpperCase() : m[3]))}</a>`; }
  if (art) {
    art.onchange = () => { if (art.value) location.href = art.value; };
    try { // la liste des articles vient du sommaire du texte
      const doc = await page(art.dataset.sommaire), o = [...doc.querySelectorAll(".rb-toc")];
      if (o.length) art.innerHTML = o.map((a) => `<option value="${esc(a.getAttribute("href"))}"${a.getAttribute("href") === location.pathname ? " selected" : ""}>${esc(a.dataset.nom)}</option>`).join("");
    } catch { /* la page garde l'article courant dans la liste */ }
  }
}

/* ---------- Sommaire d'un texte : filtre par mots et par couleur ---------- */
function initSommaire() {
  const f = document.querySelector(".tk-filtre"); if (!f) return;
  const plat = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const l = [...document.querySelectorAll(".rb-toc")].map((a) => [a, plat(a.textContent), [...a.querySelectorAll(".points i")].map((i) => i.dataset.c)]);
  const sommaire = document.querySelector(".rb-sommaire"), cle = document.querySelector(".cle"), vide = document.querySelector(".tk-vide"), couleurs = new Set();
  // Les couleurs choisies s'additionnent ; les mots cherchés restreignent encore.
  const filtrer = () => {
    const q = plat(f.value.trim()); let n = 0;
    for (const [a, t, c] of l) { a.hidden = !t.includes(q) || (couleurs.size > 0 && !c.some((x) => couleurs.has(x))); n += !a.hidden; }
    sommaire.classList.toggle("filtre", !!q || couleurs.size > 0); vide.textContent = n ? "" : vide.dataset.vide;
  };
  f.oninput = filtrer;
  cle?.querySelectorAll("button").forEach((b) => b.onclick = () => {
    const c = b.parentElement.dataset.c, actif = !couleurs.delete(c); if (actif) couleurs.add(c);
    b.setAttribute("aria-pressed", actif); filtrer();
    // Légende déjà collée sous l'en-tête : on revient au premier article retenu, au lieu de rester au milieu d'une liste raccourcie.
    const ecart = vide.getBoundingClientRect().top - cle.getBoundingClientRect().bottom; if (ecart < 0) scrollBy({ top: ecart, behavior: "instant" });
  });
}

// --- définitions soulignées -----------------------------------------------------------------------

let termes = null;
async function chargerTermes() {
  if (termes) return termes;
  try {
    termes = await fetch(document.querySelector(".texte").dataset.termes).then((r) => r.json());
  } catch { termes = {}; }
  return termes;
}

const echapperRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

async function soulignerDefinitions(article) {
  const slug = article.dataset.slug;
  const texte = article.querySelector(".corps");
  if (!slug || !texte) return;
  const t = (await chargerTermes()) || {};
  const defs = t[slug];
  if (!defs) return;
  const entrees = Object.entries(defs);
  if (!entrees.length || article.dataset.num === entrees[0][1][0]) return; // pas dans l'article des définitions
  const liste = entrees.map(([k]) => k).sort((a, b) => b.length - a.length);
  const motif = new RegExp(`(^|[^\\p{L}])(${liste.map(echapperRegex).join("|")})(s?)(?=[^\\p{L}]|$)`, "giu");
  const index = new Map(entrees.map(([k, v]) => [k.toLowerCase(), [k, ...v]]));
  const marcheur = document.createTreeWalker(texte, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => (n.parentElement.closest("a, button, .rb-n, .rb-def") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
  });
  const noeuds = [];
  while (marcheur.nextNode()) noeuds.push(marcheur.currentNode);
  for (const n of noeuds) {
    const s = n.nodeValue;
    motif.lastIndex = 0;
    if (!motif.test(s)) continue;
    motif.lastIndex = 0;
    const frag = document.createDocumentFragment();
    let dernier = 0;
    for (const m of s.matchAll(motif)) {
      const debut = m.index + m[1].length;
      const info = index.get(m[2].toLowerCase());
      if (!info) continue;
      frag.append(s.slice(dernier, debut));
      frag.append(el("span", { class: "rb-def", tabindex: "0", "data-terme": info[0], "data-ref": `${info[1]}(${info[2]})`, "data-def": info[3] }, m[2] + m[3]));
      dernier = debut + m[2].length + m[3].length;
    }
    frag.append(s.slice(dernier));
    n.replaceWith(frag);
  }
}

let bulle = null;
function fermerBulle() { if (bulle) { bulle.remove(); bulle = null; } }
function montrerBulle(cible) {
  fermerBulle();
  bulle = el("div", { class: "rb-bulle", role: "tooltip" }, cible.dataset.def,
    el("small", {}, `${M.defini} ${cible.dataset.ref}`));
  document.body.append(bulle);
  const r = cible.getBoundingClientRect();
  const b = bulle.getBoundingClientRect();
  bulle.style.left = Math.max(8, Math.min(r.left, innerWidth - b.width - 8)) + "px";
  bulle.style.top = (r.bottom + 6 + b.height > innerHeight ? r.top - b.height - 6 : r.bottom + 6) + "px";
}
document.addEventListener("mouseover", (e) => { const d = e.target.closest(".rb-def"); if (d) montrerBulle(d); });
document.addEventListener("mouseout", (e) => { if (e.target.closest(".rb-def")) fermerBulle(); });
document.addEventListener("focusin", (e) => { const d = e.target.closest(".rb-def"); if (d) montrerBulle(d); else fermerBulle(); });

// --- dictionnaire ----------------------------------------------------------------------------------

function initDictionnaire() {
  const champ = document.querySelector(".rb-dico-cherche");
  if (!champ) return;
  const choix = document.querySelector(".rb-dico-acte");
  const termesDom = [...document.querySelectorAll(".rb-terme")];
  const titres = [...document.querySelectorAll(".rb-dico h2")];
  const appliquer = () => {
    const q = champ.value.trim().toLowerCase();
    const acte = choix.value;
    for (const t of termesDom) {
      const nom = t.querySelector(".rb-terme-nom").textContent.toLowerCase();
      t.hidden = (q && !nom.includes(q)) || (acte && !t.dataset.actes.split(" ").includes(acte));
    }
    for (const h of titres) {
      let n = h.nextElementSibling, visible = false;
      while (n && n.tagName !== "H2") { if (!n.hidden) visible = true; n = n.nextElementSibling; }
      h.hidden = !visible;
    }
  };
  champ.addEventListener("input", appliquer);
  choix.addEventListener("change", appliquer);
  const h = location.hash.slice(1);
  if (h.startsWith("acte=")) { choix.value = h.slice(5); appliquer(); }
  else if (h) { const t = document.getElementById(h); if (t && t.tagName === "DETAILS") t.open = true; }
}

// --- démarrage -------------------------------------------------------------------------------------

initBarre();
initSommaire();
initDictionnaire();
if ($("graphe")) demarrerGraphe();
const lu = document.querySelector(".texte[data-type='article'], .texte[data-type='annexe']");
if (lu) soulignerDefinitions(lu);
