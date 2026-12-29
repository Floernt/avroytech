// Sommaire des articles : signale la section en cours de lecture.
(() => {
  const liens = [...document.querySelectorAll('.sommaire a')];
  const titres = liens.map(a => document.getElementById(decodeURIComponent(a.hash.slice(1))));
  const suivre = () => {
    let courant = -1;
    titres.forEach((t, i) => { if (t && t.getBoundingClientRect().top < 160) courant = i; });
    liens.forEach((a, i) => i === courant ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  };
  addEventListener('scroll', suivre, { passive: true });
  addEventListener('resize', suivre);
  suivre();
})();
