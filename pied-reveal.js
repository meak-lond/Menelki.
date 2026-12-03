/* MENELKI : « footer reveal » (inspiré d'une démo Motion)
   Le pied de page reste fixé en bas, caché derrière la page. Quand on arrive en bas,
   la page glisse vers le haut et le dévoile ; son contenu se déploie pendant ce temps.
   Sans effet si l'iPhone a « Réduire les animations », ou si le pied de page est plus haut que l'écran. */
(function () {
  var racine = document.documentElement;
  var pied = document.querySelector('footer');
  var page = document.getElementById('contenu');
  if (!pied || !page) { return; }
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) { return; }

  var defile = document.body;            // sur ce site, c'est le body qui défile (voir style.css)
  var hauteur = 0, attente = false;

  function mesurer() {
    // On mesure avec l'effet activé : la hauteur finale inclut la place réservée à la barre du bas
    racine.classList.add('pied-reveal');
    var h = pied.offsetHeight;
    if (h > 0 && h <= window.innerHeight * 0.92) {
      hauteur = h;
      racine.style.setProperty('--pied-h', h + 'px');
    } else {
      racine.classList.remove('pied-reveal');   // pied de page trop haut pour cet écran : affichage normal
    }
    progression();
  }

  function progression() {
    if (!racine.classList.contains('pied-reveal')) { pied.style.removeProperty('--rev'); return; }
    // 0 = pied de page encore caché, 1 = entièrement dévoilé
    var reste = defile.scrollHeight - defile.scrollTop - defile.clientHeight;   // px qu'il reste à défiler
    var p = 1 - Math.min(Math.max(reste / hauteur, 0), 1);
    pied.style.setProperty('--rev', p.toFixed(3));
  }

  function auDefilement() {
    if (attente) { return; }
    attente = true;
    requestAnimationFrame(function () { attente = false; progression(); });
  }

  mesurer();
  defile.addEventListener('scroll', auDefilement, { passive: true });
  window.addEventListener('resize', function () { mesurer(); });
  window.addEventListener('load', mesurer);
  if (document.fonts && document.fonts.ready) { document.fonts.ready.then(mesurer); }
  setTimeout(mesurer, 1500);   // les images et textes peuvent changer la hauteur après le chargement
})();
