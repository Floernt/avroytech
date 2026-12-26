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
  // Variables dont la ligne disparaît quand elles sont vides (au lieu de « [à compléter] »).
  var FACULTATIVES = ["telephone", "description"];

  function el(id) { return document.getElementById("l-" + id); }
  function val(id) { return el(id).value.trim(); }
  function dateLongue(date, locale) {
    return date.toLocaleDateString(locale || d.lang, { day: "numeric", month: "long", year: "numeric" });
  }

  function organisation() {
    var id = el("organisation").value;
    if (id === "autre") return { nom: val("autre-nom"), courriel: val("autre-courriel"), adresse: "" };
    var o = d.organisations.filter(function (x) { return x.id === id; })[0];
    return { nom: o.nom[code], courriel: o.courriel || "", adresse: o.adresse || "",
      note: o.note ? o.note[code] : "", lien: o.lien || "" };
  }

  // Remplacement en une seule passe : une saisie contenant {x} n'est pas réinterprétée.
  function remplir(modele, v, vide) {
    return modele.split("\n").filter(function (ligne) {
      return !FACULTATIVES.some(function (n) { return !v[n] && ligne.indexOf("{" + n + "}") !== -1; });
    }).join("\n").replace(/\{(\w+)\}/g, function (tout, n) {
      return v[n] ? v[n] : "[" + (vide || ui.a_completer) + "]";
    }).replace(/\n{3,}/g, "\n\n").trim();
  }

  function composer() {
    var type = el("type").value;
    var lettre = d.lettres[type];
    var org = organisation();
    // Certaines lettres (plainte à l'APD) sont rédigées en français quelle que soit la langue de la page.
    var enFrancais = lettre.langue === "fr" && code !== "fr";
    var langue = enFrancais ? "fr" : code;
    var locale = enFrancais ? d.fr.lang : d.lang;
    var vide = enFrancais ? d.fr.a_completer : ui.a_completer;
    var id = el("organisation").value;
    if (enFrancais && id !== "autre") {
      org.nom = d.organisations.filter(function (x) { return x.id === id; })[0].nom.fr;
    }
    var dest = lettre.destinataire === "apd"
      ? { nom: d.apd.nom[langue], courriel: d.apd.courriel || "", adresse: d.apd.adresse || "",
          note: d.apd.note[code], lien: d.apd.lien }
      : org;

    var date = val("date_connaissance").split("-");
    var v = {
      prenom: val("prenom"),
      nom: val("nom"),
      adresse: val("adresse"),
      courriel: val("courriel"),
      telephone: val("telephone"),
      organisation: org.nom,
      organisation_courriel: org.courriel,
      organisation_adresse: org.adresse,
      date_connaissance: date.length === 3 ? dateLongue(new Date(+date[0], +date[1] - 1, +date[2]), locale) : "",
      donnees: Array.prototype.map.call(
        racine.querySelectorAll("input[name=l-donnees]:checked"),
        function (c) { return "- " + (enFrancais ? c.getAttribute("data-fr") : c.value); }).join("\n"),
      description: val("description"),
      dommage: val("dommage"),
      montant: val("montant"),
      date: dateLongue(new Date(), locale)
    };
    var adresseVide = enFrancais ? d.fr.adresse_a_completer : ui.adresse_a_completer;
    v.destinataire = [dest.nom || "[" + vide + "]", dest.adresse || "[" + adresseVide + "]", dest.courriel]
      .filter(Boolean).join("\n");
    v.objet = remplir(lettre.objet, v, vide);
    v.corps = remplir(lettre.corps, v, vide);
    // Pas de bouton « messagerie » quand le destinataire connu n'a pas d'adresse électronique.
    var sansCourriel = !dest.courriel && !!dest.lien;
    return { type: type, a: dest.courriel, objet: v.objet, texte: remplir(enFrancais ? d.fr.gabarit : d.gabarit, v, vide),
      avertissement: lettre.avertissement || "",
      traduction: lettre.traduction ? remplir(lettre.traduction, anglais(v, date)) : "",
      note: dest.note || "", lien: dest.lien || "", sansCourriel: sansCourriel };
  }

  // Traduction indicative : date et données dans la langue de la page.
  function anglais(v, date) {
    var copie = Object.assign({}, v);
    if (date.length === 3) copie.date_connaissance = dateLongue(new Date(+date[0], +date[1] - 1, +date[2]));
    copie.donnees = Array.prototype.map.call(
      racine.querySelectorAll("input[name=l-donnees]:checked"),
      function (c) { return "- " + c.value; }).join("\n");
    return copie;
  }

  function mailto(a, objet, corps) {
    var url = "mailto:" + encodeURIComponent(a).replace(/%40/g, "@").replace(/%2C/g, ",") +
      "?subject=" + encodeURIComponent(objet);
    if (corps) url += "&body=" + encodeURIComponent(corps.replace(/\r?\n/g, "\r\n"));
    return url;
  }

  function rafraichir() {
    el("autre").hidden = el("organisation").value !== "autre";
    var indemnisation = el("type").value === "indemnisation";
    el("indemnisation").hidden = !indemnisation;
    el("dommage").required = indemnisation;
    if (val("dommage")) el("dommage").removeAttribute("aria-invalid");
    var l = composer();
    el("apercu").textContent = l.texte;
    el("canal").hidden = !l.note;
    el("canal-note").textContent = l.note;
    if (l.lien) el("canal-lien").href = l.lien;
    el("messagerie").hidden = l.sansCourriel;
    el("objet").textContent = ui.objet + " " + l.objet;
    el("avertissement").hidden = !l.avertissement;
    el("avertissement").textContent = l.avertissement;
    el("traduction").hidden = !l.traduction;
    el("traduction-texte").textContent = l.traduction;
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

  racine.hidden = false;
  rafraichir();
})();
