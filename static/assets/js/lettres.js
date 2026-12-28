// Générateur de lettres « fuite de données ». Tout reste dans le navigateur :
// ni requête réseau, ni stockage. Les saisies ne sont écrites qu'avec textContent.
(function () {
  "use strict";
  var source = document.getElementById("lettres-data");
  var racine = document.getElementById("lettres");
  if (!source || !racine) return;
  var d = JSON.parse(source.textContent);
  var ui = d.ui, code = d.code;
  var LIMITE_MAILTO = 1800;
  // Variables dont la ligne disparaît quand elles sont vides.
  var FACULTATIVES = ["telephone", "description"];
  var LIBRES = ["prenom", "nom", "adresse", "courriel", "telephone", "description",
    "relation", "reproche", "demarches", "procedures", "resultat", "pieces",
    "manquement", "dommage", "causalite", "montant"];

  function el(id) { return document.getElementById("l-" + id); }
  function val(id) { return el(id).value.trim(); }
  function dateLongue(date, locale) {
    var l = locale || d.lang;
    var texte = date.toLocaleDateString(l, { day: "numeric", month: "long", year: "numeric" });
    return l.indexOf("fr") === 0 ? texte.replace(/^1 /, "1er ") : texte;
  }

  // Trois listes plutôt qu'un champ « date » : l'ordre jour/mois de ce dernier
  // dépend de la langue du navigateur, pas de celle de la page.
  function remplirListes() {
    for (var m = 0; m < 12; m++) {
      el("mois").add(new Option(new Date(2000, m, 1).toLocaleDateString(d.lang, { month: "long" }), m + 1));
    }
    for (var a = new Date().getFullYear(); a >= 2018; a--) el("annee").add(new Option(a, a));
  }

  // null : date incomplète ; false : date inexistante ou future.
  function dateSaisie() {
    var j = +el("jour").value, m = +el("mois").value, a = +el("annee").value;
    if (!j || !m || !a) return null;
    var date = new Date(a, m - 1, j);
    return date.getDate() === j && date <= new Date() ? date : false;
  }

  function cochees(nom, francais) {
    return Array.prototype.map.call(
      racine.querySelectorAll("input[name=l-" + nom + "]:checked"),
      function (c) { return "- " + (francais ? c.getAttribute("data-fr") : c.value); }).join("\n");
  }

  // Rend des segments [texte, nature] : null = modèle, "saisi", "vide" = à compléter.
  // Une seule passe : une saisie contenant {x} n'est pas réinterprétée.
  function remplir(modele, v, guides) {
    var texte = modele.split("\n").filter(function (ligne) {
      return !FACULTATIVES.some(function (n) { return !v[n] && ligne.indexOf("{" + n + "}") !== -1; });
    }).join("\n").replace(/\n{3,}/g, "\n\n").trim();
    var segments = [];
    texte.split(/(\{\w+\})/).forEach(function (morceau) {
      var n = /^\{(\w+)\}$/.exec(morceau);
      if (!n) { if (morceau) segments.push([morceau, null]); return; }
      var x = v[n[1]];
      if (Array.isArray(x)) segments.push.apply(segments, x);
      else if (x) segments.push([x, "saisi"]);
      else segments.push([guides[n[1]] || "", "vide"]);
    });
    return segments;
  }

  function enTexte(segments) { return segments.map(function (s) { return s[0]; }).join(""); }

  function afficher(noeud, segments) {
    noeud.textContent = "";
    segments.forEach(function (s) {
      var n = s[1] ? document.createElement(s[1] === "vide" ? "mark" : "span") : document.createTextNode("");
      if (s[1]) n.className = "l-" + s[1];
      n.textContent = s[0];
      noeud.appendChild(n);
    });
  }

  // Valeurs communes à la lettre et à sa traduction indicative.
  function valeurs(francais) {
    var locale = francais ? d.fr.lang : d.lang;
    var date = dateSaisie();
    var v = {};
    LIBRES.forEach(function (n) { v[n] = val(n); });
    // Un montant saisi en chiffres seuls reçoit son unité.
    if (/^\d[\d\s.,]*$/.test(v.montant)) v.montant += francais || code === "fr" ? " euros" : " EUR";
    v.organisation = val("organisation");
    v.organisation_courriel = val("organisation_courriel");
    v.organisation_adresse = val("organisation_adresse");
    v.date_connaissance = date ? dateLongue(date, locale) : "";
    v.donnees = cochees("donnees", francais);
    v.motifs = cochees("motifs", francais);
    v.date = [[dateLongue(new Date(), locale), null]];
    return v;
  }

  function composer() {
    var type = el("type").value;
    var lettre = d.lettres[type];
    // La plainte à l'APD est rédigée en français quelle que soit la langue de la page.
    var enFrancais = lettre.langue === "fr" && code !== "fr";
    var langue = enFrancais ? "fr" : code;
    var guides = enFrancais ? d.fr.guides : d.guides;
    var v = valeurs(enFrancais);
    var apd = lettre.destinataire === "apd";
    var lignes;
    if (apd) {
      lignes = [[d.apd.nom[langue], null], [d.apd.adresse, null]];
    } else {
      lignes = [v.organisation ? [v.organisation, "saisi"] : [guides.organisation, "vide"]];
      if (v.organisation_adresse) lignes.push([v.organisation_adresse, "saisi"]);
      else if (!v.organisation_courriel) lignes.push([guides.organisation_adresse, "vide"]);
      if (v.organisation_courriel) lignes.push([v.organisation_courriel, "saisi"]);
    }
    v.destinataire = [];
    lignes.forEach(function (l, i) {
      if (i) v.destinataire.push(["\n", null]);
      v.destinataire.push(l);
    });
    v.objet = remplir(lettre.objet, v, guides);
    v.corps = remplir(lettre.corps, v, guides);
    var segments = remplir(enFrancais ? d.fr.gabarit : d.gabarit, v, guides);
    return {
      type: type,
      a: apd ? "" : v.organisation_courriel,
      apd: apd,
      objet: enTexte(v.objet),
      segments: segments,
      texte: enTexte(segments),
      avertissement: lettre.avertissement || "",
      traduction: lettre.traduction ? remplir(lettre.traduction, valeurs(false), d.guides) : null
    };
  }

  function mailto(a, objet, corps) {
    var url = "mailto:" + encodeURIComponent(a).replace(/%40/g, "@").replace(/%2C/g, ",") +
      "?subject=" + encodeURIComponent(objet);
    if (corps) url += "&body=" + encodeURIComponent(corps.replace(/\r?\n/g, "\r\n"));
    return url;
  }

  function rafraichir() {
    var type = el("type").value;
    el("plainte").hidden = type !== "plainte";
    el("effacement").hidden = type !== "effacement";
    el("pieces-groupe").hidden = type !== "plainte" && type !== "indemnisation";
    el("date-erreur").hidden = dateSaisie() !== false;
    var indemnisation = el("type").value === "indemnisation";
    el("indemnisation").hidden = !indemnisation;
    el("dommage").required = indemnisation;
    if (val("dommage")) el("dommage").removeAttribute("aria-invalid");
    var l = composer();
    afficher(el("apercu"), l.segments);
    // Un même élément peut revenir plusieurs fois : on le compte une seule fois.
    var vides = {};
    l.segments.forEach(function (x) { if (x[1] === "vide") vides[x[0]] = true; });
    var n = Object.keys(vides).length;
    el("reste").textContent = n === 0 ? ui.reste_zero : n === 1 ? ui.reste_un : ui.reste_plusieurs.replace("{n}", n);
    el("canal-note").textContent = l.apd ? d.apd.note[code] : ui.canal_organisation;
    el("canal-lien").parentNode.hidden = !l.apd;
    if (l.apd) el("canal-lien").href = d.apd.lien;
    el("messagerie").hidden = l.apd;
    el("objet").textContent = ui.objet + " " + l.objet;
    el("avertissement").hidden = !l.avertissement;
    el("avertissement").textContent = l.avertissement;
    el("traduction").hidden = !l.traduction;
    if (l.traduction) afficher(el("traduction-texte"), l.traduction);
    el("long").hidden = true;
    el("statut").textContent = "";
  }

  // Pour une demande d'indemnisation, aucune sortie sans description du dommage.
  function pret() {
    if (el("type").value !== "indemnisation" || val("dommage")) return true;
    el("statut").textContent = ui.dommage_obligatoire;
    el("dommage").setAttribute("aria-invalid", "true");
    el("dommage").focus();
    return false;
  }

  function annoncer(texte) { el("statut").textContent = texte; }

  function copierParSelection() {
    var plage = document.createRange();
    plage.selectNodeContents(el("apercu"));
    var sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(plage);
    annoncer(document.execCommand("copy") ? ui.copie : ui.copie_echec);
  }

  function copier() {
    if (!pret()) return;
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(composer().texte)
        .then(function () { annoncer(ui.copie); }, copierParSelection);
    } else {
      copierParSelection();
    }
  }

  function messagerie() {
    if (!pret()) return;
    var l = composer();
    var url = mailto(l.a, l.objet, l.texte);
    if (url.length <= LIMITE_MAILTO) {
      window.location.href = url;
      return;
    }
    el("mailto-objet").href = mailto(l.a, l.objet);
    el("long").hidden = false;
  }

  function telecharger() {
    if (!pret()) return;
    var l = composer();
    var blob = new Blob(["\ufeff" + l.texte.replace(/\r?\n/g, "\r\n")], { type: "text/plain;charset=utf-8" });
    var lien = document.createElement("a");
    lien.href = URL.createObjectURL(blob);
    lien.download = ui.fichier + "-" + l.type + ".txt";
    document.body.appendChild(lien);
    lien.click();
    lien.remove();
    setTimeout(function () { URL.revokeObjectURL(lien.href); }, 1000);
  }

  racine.addEventListener("input", rafraichir);
  racine.addEventListener("change", rafraichir);
  el("copier").addEventListener("click", copier);
  el("copier-long").addEventListener("click", copier);
  el("messagerie").addEventListener("click", messagerie);
  el("telecharger").addEventListener("click", telecharger);
  el("imprimer").addEventListener("click", function () { if (pret()) window.print(); });

  remplirListes();
  racine.hidden = false;
  rafraichir();
})();
