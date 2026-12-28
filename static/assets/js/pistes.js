// Barre d'accès rapide d'une page pilier : copie réduite des cartes « piste »,
// affichée sous l'en-tête quand celles-ci sont sorties de l'écran. Sans JavaScript, rien ne change.
(function () {
  "use strict";
  var cartes = document.getElementById("pistes");
  var entete = document.querySelector(".site-header");
  if (!cartes || !entete) return;

  var barre = document.createElement("nav");
  barre.className = "pistes-barre";
  barre.setAttribute("aria-label", document.getElementById("pistes-titre").textContent);
  var liste = document.createElement("ul");
  var liens = [];
  cartes.querySelectorAll(".piste").forEach(function (carte) {
    var lien = document.createElement("a");
    lien.href = carte.getAttribute("href");
    lien.appendChild(carte.querySelector("svg").cloneNode(true));
    lien.appendChild(document.createTextNode(carte.querySelector(".piste-titre").textContent));
    var item = document.createElement("li");
    item.appendChild(lien);
    liste.appendChild(item);
    liens.push({ lien: lien, cible: document.getElementById(lien.getAttribute("href").slice(1)) });
  });
  barre.appendChild(liste);
  document.body.appendChild(barre);
  // Fin de la dernière partie atteinte depuis les cartes.
  var fin = liens[liens.length - 1].cible.closest("section").nextElementSibling;
  if (fin && fin.tagName !== "SECTION") fin = null;
  var courant = null, prevu = false;

  function actualiser() {
    prevu = false;
    var haut = entete.offsetHeight;
    document.documentElement.style.setProperty("--entete", haut + "px");
    var visible = cartes.getBoundingClientRect().bottom < haut;
    barre.classList.toggle("visible", visible);
    var seuil = haut + barre.offsetHeight + 40, actif = null, meilleur = -Infinity;
    liens.forEach(function (l) {
      var y = l.cible.getBoundingClientRect().top;
      if (y <= seuil && y > meilleur) { meilleur = y; actif = l.lien; }
    });
    if (fin && fin.getBoundingClientRect().top <= seuil) actif = null;
    if (actif === courant) return;
    if (courant) courant.removeAttribute("aria-current");
    courant = actif;
    if (!courant) return;
    courant.setAttribute("aria-current", "true");
    centrer();
  }

  // Sur mobile la barre défile : la pastille active reste visible.
  function centrer() {
    if (courant) liste.scrollLeft = courant.parentNode.offsetLeft - (liste.clientWidth - courant.offsetWidth) / 2;
  }

  function planifier() {
    if (!prevu) { prevu = true; requestAnimationFrame(actualiser); }
  }
  window.addEventListener("scroll", planifier, { passive: true });
  window.addEventListener("resize", planifier);
  actualiser();
  // La police chargée après coup élargit les pastilles.
  if (document.fonts) document.fonts.ready.then(centrer);
})();
