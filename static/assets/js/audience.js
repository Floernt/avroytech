// Mesure d'audience (Umami), seulement après accord du visiteur.
// Sans accord, umami.js n'est pas chargé et rien n'est envoyé. Le choix vaut six mois, dans ce navigateur.
(() => {
  const CLE = 'avroy.audience', MOIS = 6, balise = document.currentScript;
  const bandeau = document.getElementById('audience-bandeau');
  const reglage = document.getElementById('audience-reglage');

  const lire = () => {
    try {
      const c = JSON.parse(localStorage.getItem(CLE));
      const limite = new Date(c.date);
      limite.setMonth(limite.getMonth() + MOIS);
      return limite > new Date() && (c.choix === 'oui' || c.choix === 'non') ? c.choix : null;
    } catch { return null; }
  };
  const ecrire = choix => {
    try { localStorage.setItem(CLE, JSON.stringify({ choix, date: new Date().toISOString() })); } catch { /* stockage refusé */ }
    return lire() === choix;
  };
  // « Ne pas me pister » ou Global Privacy Control : vaut refus, sans poser la question.
  const signal = navigator.doNotTrack === '1' || navigator.globalPrivacyControl === true;
  const accepte = () => !signal && lire() === 'oui';

  // D'une adresse, seuls partent le chemin et les paramètres de campagne (utm_*) ; de la page d'origine, aucun paramètre.
  const propre = (adresse, utm) => {
    if (!adresse) return '';
    try {
      const u = new URL(adresse, location.origin);
      const q = utm ? u.search.slice(1).split('&').filter(x => /^utm_(source|medium|campaign|content|term)=/.test(x)).join('&') : '';
      return (u.origin === location.origin ? '' : u.origin) + u.pathname + (q ? '?' + q : '');
    } catch { return ''; }
  };
  // Appelée par umami.js avant chaque envoi : un retrait vaut aussitôt, y compris dans les autres onglets.
  window.avroyAudience = (type, d) => accepte() ? { ...d, url: propre(d.url, true), referrer: propre(d.referrer, false) } : null;

  const charger = () => {
    if (!accepte() || document.getElementById('audience-script')) return;
    const s = document.createElement('script');
    s.id = 'audience-script';
    s.src = balise.dataset.script;
    Object.assign(s.dataset, {
      websiteId: balise.dataset.site, hostUrl: balise.dataset.hote, domains: balise.dataset.domaine,
      excludeHash: 'true', doNotTrack: 'true', beforeSend: 'avroyAudience',
    });
    document.head.append(s);
  };
  const afficher = () => {
    const choix = lire();
    if (bandeau) bandeau.hidden = signal || choix !== null || !!reglage;
    if (!reglage) return;
    reglage.hidden = false;
    const etat = signal ? 'signal' : choix || 'aucun';
    reglage.querySelectorAll('[data-etat]').forEach(e => { e.hidden = e.dataset.etat !== etat; });
    reglage.querySelectorAll('[data-audience]').forEach(b => {
      b.hidden = signal;
      b.setAttribute('aria-pressed', String(b.dataset.audience === choix));
    });
  };

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-audience]');
    if (!b) return;
    const garde = ecrire(b.dataset.audience);
    afficher();
    if (!garde && bandeau) bandeau.hidden = true; // stockage bloqué : rien n'est mesuré
    charger();
  });
  addEventListener('storage', e => { if (e.key === CLE) afficher(); });

  afficher();
  charger();
})();
