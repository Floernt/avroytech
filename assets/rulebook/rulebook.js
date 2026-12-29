// Rulebook avroy tech : lecteur à trois fenêtres.
// Chaque page reste lisible sans JavaScript ; ce script ajoute les fenêtres 2 et 3, le menu des
// couches (clic droit), l'état des fenêtres dans l'URL (#f2=…&f3=…), les infobulles de
// définitions et les filtres de la barre latérale et du dictionnaire.

const app = document.querySelector(".rb-app");
const LANG = app ? app.dataset.lang : "en";
const BASE = app ? app.dataset.base : "/rulebook/";
const T = {
  en: { ouvrir: "Open in window", article: "Article", annexe: "Annex", couches: "Layers", lies: "Related texts", documents: "documents", document: "document", recent: "latest", auteur: "Author", auteurs: "All authors", rien: "No document linked to this article yet.", fermer: "Close",
        page: "Open as page", considerants: "Recitals", vide: "Nothing open in this window",
        aide: "Click a cross-reference in the text, or right-click an article and pick a window.",
        tous: "All", charge: "Loading…", erreur: "This page could not be loaded.", def: "defined in" },
  fr: { ouvrir: "Ouvrir dans la fenêtre", article: "Article", annexe: "Annexe", couches: "Couches", lies: "Textes liés", documents: "documents", document: "document", recent: "le plus récent", auteur: "Auteur", auteurs: "Tous les auteurs", rien: "Aucun document lié à cet article pour l’instant.", fermer: "Fermer",
        page: "Ouvrir en page", considerants: "Considérants", vide: "Rien d'ouvert dans cette fenêtre",
        aide: "Cliquez sur un renvoi dans le texte, ou faites un clic droit sur un article et choisissez une fenêtre.",
        tous: "Tous", charge: "Chargement…", erreur: "Impossible de charger cette page.", def: "défini à" },
}[LANG] || {};

const cache = new Map();
const etat = { 2: null, 3: null };

// --- utilitaires ---------------------------------------------------------------------------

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

// « ai-act/article-5 » ou « ai-act/recitals#r=12,13 » ou « ai-act/article-5@couches:3 »
function cheminDepuisUrl(href) {
  const u = new URL(href, location.href);
  if (!u.pathname.startsWith(BASE)) return null;
  return u.pathname.slice(BASE.length).replace(/\/$/, "") + (u.hash || "");
}

function urlDepuisChemin(chemin) {
  const [p] = chemin.split(/[@#]/);
  return BASE + p + "/";
}

async function charger(url) {
  if (!cache.has(url)) {
    cache.set(url, fetch(url).then((r) => {
      if (!r.ok) throw new Error(r.status);
      return r.text();
    }).then((t) => new DOMParser().parseFromString(t, "text/html")));
  }
  return cache.get(url);
}

function fenetre(n) {
  return document.querySelector(`.rb-pane[data-pane="${n}"]`);
}

// --- état dans l'URL -------------------------------------------------------------------------

function ecrireEtat() {
  const parties = [];
  for (const n of [2, 3]) if (etat[n]) parties.push(`f${n}=${encodeURIComponent(etat[n])}`);
  const hash = parties.length ? "#" + parties.join("&") : "";
  history.replaceState(null, "", location.pathname + location.search + hash);
}

function lireEtat() {
  const h = location.hash.slice(1);
  if (!/(^|&)f[23]=/.test(h)) return;
  for (const part of h.split("&")) {
    const m = part.match(/^f([23])=(.*)$/);
    if (m) ouvrir(Number(m[1]), decodeURIComponent(m[2]), false);
  }
}

// --- fenêtres ----------------------------------------------------------------------------------

function viderFenetre(n) {
  const f = fenetre(n);
  if (!f) return;
  etat[n] = null;
  f.classList.add("rb-vide");
  f.querySelector(".rb-pane-titre").replaceChildren(el("span", {}, T.vide));
  f.querySelector(".rb-pane-actions").replaceChildren();
  f.querySelector(".rb-pane-corps").replaceChildren(el("p", { class: "rb-aide" }, T.aide));
  ecrireEtat();
}

async function ouvrir(n, chemin, memoriser = true, auto = false) {
  if (n === 1) {
    const etatHash = [2, 3].filter((k) => etat[k]).map((k) => `f${k}=${encodeURIComponent(etat[k])}`).join("&");
    location.href = urlDepuisChemin(chemin) + (etatHash ? "#" + etatHash : "");
    return;
  }
  const f = fenetre(n);
  if (!f) { location.href = urlDepuisChemin(chemin); return; }
  const corps = f.querySelector(".rb-pane-corps");
  corps.replaceChildren(el("p", { class: "rb-aide" }, T.charge));
  f.classList.remove("rb-vide", "rb-reduite");
  const url = urlDepuisChemin(chemin);
  let doc;
  try {
    doc = await charger(url);
  } catch {
    corps.replaceChildren(el("p", { class: "rb-aide" }, T.erreur));
    return;
  }
  const source = doc.querySelector('.rb-pane[data-pane="1"]');
  const article = source && source.querySelector(".rb-article");
  if (!article) { corps.replaceChildren(el("p", { class: "rb-aide" }, T.erreur)); return; }

  const titre = article.dataset.titre || doc.title;
  const tete = source.querySelector(".rb-pane-head");
  const ref = tete ? tete.querySelector(".rb-pane-titre small") : null;
  f.querySelector(".rb-pane-titre").replaceChildren(
    el("a", { href: url }, titre), ref ? el("small", {}, ref.textContent) : null);
  f.querySelector(".rb-pane-actions").replaceChildren(
    el("a", { class: "rb-bouton", href: url }, T.page),
    el("button", { type: "button", class: "rb-bouton", onclick: () => viderFenetre(n), "aria-label": T.fermer }, "×"));

  const mode = chemin.includes("@couches") ? "couches" : "texte";
  if (mode === "couches") {
    const niveau = (chemin.split("@couches:")[1] || "").trim();
    corps.replaceChildren(vueCouches(source, niveau, niveau === "*" ? `${T.lies} — ${titre}` : `${T.couches} — ${titre}`));
  } else {
    const copie = article.cloneNode(true);
    corps.replaceChildren(copie);
    const couches = source.querySelector(".rb-couches");
    if (couches) corps.append(couches.cloneNode(true));
    const ancre = chemin.split("#")[1];
    if (ancre) ciblerConsiderants(copie, ancre);
    else corps.scrollTop = 0;
    soulignerDefinitions(copie);
  }
  corps.dataset.slug = article.dataset.slug || "";
  // une fenêtre remplie d'office ne va pas dans l'URL : elle suivra l'article affiché en fenêtre 1
  if (!auto && (memoriser || !etat[n])) { etat[n] = chemin; ecrireEtat(); }
}

// « r=12,13 » : n'afficher que ces considérants ; « recital-12 » : les afficher tous, viser celui-là
function ciblerConsiderants(article, ancre) {
  const items = article.querySelectorAll(".rb-considerants li");
  const m = ancre.match(/^r=([\d,a-z]+)/);
  if (m) {
    const voulus = new Set(m[1].split(","));
    items.forEach((li) => { li.hidden = !voulus.has(li.id.replace("recital-", "")); });
    return;
  }
  const cible = article.querySelector("#" + CSS.escape(ancre));
  if (cible) {
    cible.classList.add("rb-cible");
    requestAnimationFrame(() => cible.scrollIntoView({ block: "start" }));
  }
}

// niveau « * » : tout sauf les considérants (droit dérivé, lignes directrices, décisions, arrêts…).
// Vue en fiches : onglets par famille (avec compteurs), filtre par auteur, compteurs tenus à jour.
function vueCouches(source, niveau, entete) {
  const couches = source.querySelector(".rb-couches");
  const bloc = el("div", { class: "rb-couches rb-couches-fenetre" }, el("h2", {}, entete));
  if (!couches) return bloc;
  const garder = (s) => !niveau || (niveau === "*" ? s.dataset.niveau !== "considerants" : s.dataset.niveau === niveau);
  const sections = [...couches.querySelectorAll(".rb-couche")].filter(garder).map((s) => s.cloneNode(true));
  if (!sections.length) {
    bloc.append(el("p", { class: "rb-couches-vide" }, T.rien));
    return bloc;
  }
  const docs = sections.flatMap((s) => [...s.querySelectorAll(".rb-doc")]);
  const dates = docs.map((d) => d.dataset.date).filter(Boolean).sort();
  const derniere = dates.length ? docs.find((d) => d.dataset.date === dates.at(-1)).querySelector("time") : null;
  bloc.append(el("p", { class: "rb-couches-resume" },
    `${docs.length} ${docs.length > 1 ? T.documents : T.document}`,
    derniere ? ` · ${T.recent} : ${derniere.textContent}` : null));

  let famille = "", auteur = "";
  const onglets = el("div", { class: "rb-familles", role: "tablist" });
  const visibles = (s) => s.querySelectorAll(".rb-doc:not([hidden])").length;
  const appliquer = () => {
    for (const d of docs) d.hidden = auteur !== "" && d.dataset.source !== auteur;
    for (const s of sections) {
      const n = visibles(s);
      s.hidden = (famille !== "" && s.dataset.niveau !== famille) || n === 0;
      s.querySelector(".rb-compte").textContent = n;
    }
    for (const b of onglets.children) {
      const f = b.dataset.famille;
      const n = (f ? sections.filter((s) => s.dataset.niveau === f) : sections).reduce((t, s) => t + visibles(s), 0);
      b.querySelector(".rb-nb").textContent = n;
      b.setAttribute("aria-selected", String(f === famille));
      b.disabled = n === 0 && f !== famille;
    }
  };
  const onglet = (f, libelle) => el("button", {
    type: "button", role: "tab", "data-famille": f, onclick: () => { famille = f; appliquer(); },
  }, libelle, " ", el("span", { class: "rb-nb" }));
  if (sections.length > 1) onglets.append(onglet("", T.tous));
  for (const s of sections) onglets.append(onglet(s.dataset.niveau, s.dataset.court || s.querySelector("h3").firstChild.textContent.trim()));
  const outils = el("div", { class: "rb-couches-outils" }, onglets);

  const auteurs = new Map();
  for (const d of docs) {
    const lib = d.querySelector(".rb-source");
    if (!auteurs.has(d.dataset.source)) auteurs.set(d.dataset.source, lib ? lib.textContent : d.dataset.source);
  }
  if (auteurs.size > 1) {
    const choix = el("select", { class: "rb-auteur", "aria-label": T.auteur, onchange: (e) => { auteur = e.target.value; appliquer(); } },
      el("option", { value: "" }, T.auteurs));
    for (const [k, v] of [...auteurs].sort((a, b) => a[1].localeCompare(b[1]))) choix.append(el("option", { value: k }, v));
    outils.append(choix);
  }
  bloc.append(outils, ...sections);
  appliquer();
  return bloc;
}

// --- clics sur les renvois ----------------------------------------------------------------------

function fenetreCible(depuis) {
  if (!fenetre(2)) return 1;
  if (window.matchMedia("(max-width: 1100px)").matches) return 1; // écran étroit : navigation simple
  return depuis >= 3 ? 2 : depuis + 1;
}

document.addEventListener("click", (e) => {
  const lien = e.target.closest("a.rb-ref, a.rb-toc, .rb-terme footer a");
  if (!lien || e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
  const pane = lien.closest(".rb-pane");
  if (!pane) return;
  const chemin = cheminDepuisUrl(lien.href);
  if (!chemin) return;
  e.preventDefault();
  const r = lien.closest(".rb-couche[data-niveau='considerants']");
  const n = fenetreCible(Number(pane.dataset.pane));
  if (r) {
    // un considérant cliqué depuis les couches : n'afficher que les considérants de l'article
    const nums = [...r.querySelectorAll("a")].map((a) => a.hash.replace("#recital-", ""));
    const cible = lien.hash.replace("#recital-", "");
    ouvrir(n, chemin.split("#")[0] + "#r=" + nums.join(",") + (cible ? "" : ""));
  } else {
    ouvrir(n, chemin);
  }
  pane.querySelectorAll(".rb-ref.rb-actif").forEach((a) => a.classList.remove("rb-actif"));
  lien.classList.add("rb-actif");
});

document.addEventListener("click", (e) => {
  const b = e.target.closest('[data-action="couches"]');
  if (!b) return;
  const pane = b.closest(".rb-pane");
  const c = pane && pane.querySelector(".rb-couches");
  if (c) { e.preventDefault(); c.scrollIntoView({ behavior: "smooth", block: "start" }); }
});

// --- menu contextuel (clic droit sur un article) ------------------------------------------------

let menu = null;
function fermerMenu() { if (menu) { menu.remove(); menu = null; } }
document.addEventListener("click", (e) => { if (menu && !menu.contains(e.target)) fermerMenu(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") { fermerMenu(); fermerBulle(); } });
window.addEventListener("scroll", fermerMenu, true);

function ligneMenu(libelle, chemin, compte) {
  const actif = chemin && compte !== 0;
  const ligne = el("div", { class: "rb-menu-ligne" + (actif ? "" : " rb-inactif") },
    el("span", {}, libelle + (compte ? ` (${compte})` : "")));
  for (const n of [1, 2, 3]) {
    ligne.append(el("button", {
      type: "button", disabled: !actif || (n > 1 && !fenetre(n)), title: `${T.ouvrir} ${n}`,
      onclick: () => { fermerMenu(); ouvrir(n, chemin); },
    }, String(n)));
  }
  return ligne;
}

document.addEventListener("contextmenu", (e) => {
  const article = e.target.closest(".rb-pane .rb-article[data-type='article'], .rb-pane .rb-article[data-type='annexe']");
  if (!article || e.shiftKey) return;
  e.preventDefault();
  fermerMenu();
  const pane = article.closest(".rb-pane");
  const chemin = cheminDepuisUrl(article.dataset.url);
  menu = el("div", { class: "rb-menu", role: "menu" });
  menu.append(el("p", {}, article.dataset.titre), ligneMenu(article.querySelector("h1").firstChild.textContent.trim(), chemin));
  const couches = pane.querySelector(".rb-couches");
  if (couches) {
    menu.append(el("p", {}, T.couches));
    for (const s of couches.querySelectorAll(".rb-couche")) {
      const titre = s.querySelector("h3").firstChild.textContent.trim();
      const nb = Number(s.querySelector(".rb-compte").textContent);
      if (s.dataset.niveau === "considerants") {
        const nums = [...s.querySelectorAll("a")].map((a) => a.hash.replace("#recital-", ""));
        menu.append(ligneMenu(titre, chemin.split("/")[0] + "/recitals#r=" + nums.join(","), nb));
      } else {
        menu.append(ligneMenu(titre, `${chemin}@couches:${s.dataset.niveau}`, nb));
      }
    }
    if (!couches.querySelector(".rb-couche")) menu.append(ligneMenu(T.couches, null, 0));
  }
  document.body.append(menu);
  const { innerWidth: w, innerHeight: h } = window;
  const r = menu.getBoundingClientRect();
  menu.style.left = Math.min(e.clientX, w - r.width - 8) + "px";
  menu.style.top = Math.min(e.clientY, h - r.height - 8) + "px";
});

// --- définitions soulignées -----------------------------------------------------------------------

let termes = null;
async function chargerTermes() {
  if (termes || !app || !app.dataset.termes) return termes;
  try {
    termes = await fetch(app.dataset.termes).then((r) => r.json());
  } catch { termes = {}; }
  return termes;
}

const echapperRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

async function soulignerDefinitions(article) {
  const slug = article.dataset.slug;
  const texte = article.querySelector(".rb-texte");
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
    acceptNode: (n) => (n.parentElement.closest("a, .rb-n, .rb-def") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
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
    el("small", {}, `${T.def} ${T.article.toLowerCase() === "article" ? "Art." : "art."} ${cible.dataset.ref}`));
  document.body.append(bulle);
  const r = cible.getBoundingClientRect();
  const b = bulle.getBoundingClientRect();
  bulle.style.left = Math.max(8, Math.min(r.left, innerWidth - b.width - 8)) + "px";
  bulle.style.top = (r.bottom + 6 + b.height > innerHeight ? r.top - b.height - 6 : r.bottom + 6) + "px";
}
document.addEventListener("mouseover", (e) => { const d = e.target.closest(".rb-def"); if (d) montrerBulle(d); });
document.addEventListener("mouseout", (e) => { if (e.target.closest(".rb-def")) fermerBulle(); });
document.addEventListener("focusin", (e) => { const d = e.target.closest(".rb-def"); if (d) montrerBulle(d); else fermerBulle(); });

// --- barre latérale ----------------------------------------------------------------------------

function initBarre() {
  const side = document.querySelector(".rb-side");
  if (!side) return;
  side.querySelectorAll(".rb-onglets button").forEach((b) => b.addEventListener("click", () => {
    side.querySelectorAll(".rb-onglets button").forEach((x) => x.setAttribute("aria-selected", String(x === b)));
    side.querySelectorAll(".rb-liste").forEach((l) => { l.hidden = l.dataset.groupe !== b.dataset.groupe; });
  }));
  const filtre = side.querySelector(".rb-filtre");
  filtre.addEventListener("input", () => {
    const q = filtre.value.trim().toLowerCase();
    side.querySelectorAll(".rb-liste li").forEach((li) => {
      li.hidden = q && !li.querySelector("a").dataset.cherche.includes(q);
    });
  });
}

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
initDictionnaire();
document.querySelectorAll('.rb-pane[data-pane="1"] .rb-article').forEach(soulignerDefinitions);
lireEtat();
remplirOffice();

// Sans état dans l'URL, un article ouvert en fenêtre 1 remplit les deux autres : ses textes liés
// (niveaux 2 à 4, CJUE, travaux, analyses) en fenêtre 2, ses considérants en fenêtre 3.
function remplirOffice() {
  if (!fenetre(2) || window.matchMedia("(max-width: 1100px)").matches) return;
  if (/(^|&)f[23]=/.test(location.hash.slice(1))) return;
  const pane = fenetre(1);
  const article = pane.querySelector(".rb-article[data-type='article'], .rb-article[data-type='annexe']");
  if (!article) return;
  const chemin = cheminDepuisUrl(article.dataset.url);
  if (!chemin) return;
  ouvrir(2, `${chemin}@couches:*`, false, true);
  const r = pane.querySelector(".rb-couche[data-niveau='considerants']");
  if (r && fenetre(3)) {
    const nums = [...r.querySelectorAll("a")].map((a) => a.hash.replace("#recital-", ""));
    ouvrir(3, chemin.split("/")[0] + "/recitals#r=" + nums.join(","), false, true);
  }
}
