/* Inscription aux lettres (site/layouts/_partials/lettres-form.html).
   - #texte=nis2 ou #theme=cyber dans l'adresse coche l'alerte et ce choix ; une valeur inconnue est ignorée.
   - Un thème entier inclut les textes ajoutés plus tard ; des textes précis n'incluent qu'eux.
   - ALTCHA, servi par le site, calcule sa preuve à l'envoi, sans rien demander. Rien n'est gardé dans le navigateur. */
(function () {
  var form = document.getElementById("form-lettres");
  if (!form) return;
  var d = form.dataset, f = form.elements, bouton = form.querySelector("button[type=submit]");
  var erreur = document.getElementById("lettres-erreur"), DELAI = 30000, chargement = null;
  var VERSION = "2026-12-30"; // version des textes « J'accepte… » affichés : TEXTES.md du relais
  var tous = function (s) { return Array.prototype.slice.call(form.querySelectorAll(s)); };
  var textes = function (theme) { return tous('[name=texte][data-theme="' + theme + '"]'); };
  var theme = function (id) { return tous("[name=theme]").filter(function (c) { return c.value === id; })[0]; };

  // Ce qui dépend des choix : consentements, textes des thèmes choisis, aperçu des lettres.
  function suivre() {
    tous("[data-accord]").forEach(function (p) { p.hidden = !f[p.dataset.accord].checked; });
    var affines = 0;
    tous("[data-affiner]").forEach(function (g) {
      var t = theme(g.dataset.affiner);
      g.hidden = !(t.checked || t.indeterminate);
      if (!g.hidden) affines++;
    });
    form.querySelector(".affiner").hidden = !affines;
    var c = criteres(), n = 0, tout = !c.themes.length && !c.textes.length;
    tous("[data-actes]").forEach(function (li) {
      var garde = n < 3 && (tout || c.themes.indexOf(li.dataset.theme) >= 0 ||
        li.dataset.actes.split(" ").some(function (a) { return c.textes.indexOf(a) >= 0; }));
      li.hidden = !garde;
      if (garde) n++;
    });
    form.querySelector(".apercu-vide").hidden = n > 0;
    var m = f.mensuelle.checked;
    form.querySelector(".lettres-themes").hidden = m && !f.alerte.checked;
    form.querySelector("[data-apercu=alerte]").hidden = m && !f.alerte.checked;
    form.querySelector("[data-apercu=mensuelle]").hidden = !m;
  }
  // Le thème reflète ses textes : coché s'ils le sont tous, à demi s'il en manque.
  function refleter(id) {
    var l = textes(id), n = l.filter(function (c) { return c.checked; }).length, t = theme(id);
    t.checked = n > 0 && n === l.length;
    t.indeterminate = n > 0 && n < l.length;
  }
  form.addEventListener("change", function (e) {
    if (e.target.name === "theme") textes(e.target.value).forEach(function (c) { c.checked = e.target.checked; });
    if (e.target.name === "texte") refleter(e.target.dataset.theme);
    if ((e.target.name === "theme" || e.target.name === "texte") && e.target.checked) f.alerte.checked = true;
    suivre();
  });

  function choisir() {
    var p = new URLSearchParams(location.hash.slice(1));
    p.getAll("theme").forEach(function (v) {
      var t = theme(v);
      if (t) { t.checked = true; f.alerte.checked = true; textes(v).forEach(function (c) { c.checked = true; }); }
    });
    p.getAll("texte").forEach(function (v) {
      var c = tous("[name=texte]").filter(function (x) { return x.value === v; })[0];
      if (c) { c.checked = true; f.alerte.checked = true; refleter(c.dataset.theme); }
    });
    if (p.has("mensuelle")) f.mensuelle.checked = true;
    suivre();
  }

  function charger() {
    if (window.customElements.get("altcha-widget")) return Promise.resolve();
    chargement = chargement || new Promise(function (oui, non) {
      var s = document.createElement("script");
      s.src = "/assets/js/altcha.min.js";
      s.onload = oui;
      s.onerror = function () { s.remove(); chargement = null; non(new Error("altcha")); };
      document.head.append(s);
    });
    return chargement;
  }
  // Un composant neuf à chaque envoi : une preuve ne sert qu'une fois.
  function prouver() {
    return charger().then(function () {
      return new Promise(function (oui, non) {
        var w = document.createElement("altcha-widget"), m = setTimeout(function () { fin(); }, DELAI);
        function fin(preuve) { clearTimeout(m); w.remove(); if (preuve) oui(preuve); else non(new Error("preuve")); }
        w.hidden = true;
        w.setAttribute("challengeurl", d.relais + "/altcha");
        w.setAttribute("auto", "onload");
        w.addEventListener("statechange", function (e) {
          if (e.detail.state === "verified") fin(e.detail.payload);
          else if (e.detail.state === "error" || e.detail.state === "expired") fin();
        });
        form.append(w);
      });
    });
  }

  function montrer(texte, champ) {
    erreur.textContent = texte;
    erreur.hidden = false;
    if (champ) { champ.setAttribute("aria-invalid", "true"); champ.focus(); }
  }
  function criteres() {
    var themes = tous("[name=theme]:checked").map(function (c) { return c.value; });
    return { themes: themes, textes: tous("[name=texte]:checked").filter(function (c) { return themes.indexOf(c.dataset.theme) < 0; }).map(function (c) { return c.value; }) };
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (bouton.getAttribute("aria-disabled") === "true") return;
    erreur.hidden = true;
    tous("[aria-invalid]").forEach(function (c) { c.removeAttribute("aria-invalid"); });
    if (!f.alerte.checked && !f.mensuelle.checked) return montrer(d.errChoix, f.alerte);
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(f.email.value.trim())) return montrer(d.errAdresse, f.email);
    var libelle = bouton.textContent;
    bouton.setAttribute("aria-disabled", "true");
    bouton.textContent = d.envoi;
    prouver().then(function (preuve) {
      var arret = new AbortController(), m = setTimeout(function () { arret.abort(); }, DELAI);
      return fetch(d.relais + "/inscription", {
        method: "POST", headers: { "Content-Type": "application/json" }, signal: arret.signal,
        body: JSON.stringify({
          email: f.email.value.trim(), lang: d.lang, mensuelle: f.mensuelle.checked,
          alerte: f.alerte.checked ? criteres() : null, texte: VERSION, website: f.website.value, altcha: preuve
        })
      }).finally(function () { clearTimeout(m); });
    }).then(function (r) {
      if (r.status === 400) return montrer(d.errAdresse, f.email);
      if (!r.ok) throw new Error("refus");
      var merci = form.querySelector(".lettres-merci");
      form.querySelector(".lettres-champs").hidden = true;
      merci.hidden = false;
      merci.focus();
    }).catch(function () { montrer(d.errEnvoi); }).then(function () {
      bouton.removeAttribute("aria-disabled");
      bouton.textContent = libelle;
    });
  });

  choisir();
  window.addEventListener("hashchange", choisir);
  bouton.disabled = false;
})();
