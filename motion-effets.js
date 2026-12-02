/* MENELKI : animations avec Motion (motion.dev)
   Étape A : entrée du hero (« Wear your story »).
   Si Motion ne charge pas, ou si l'iPhone a « Réduire les animations », on retire la classe .mo
   et le hero s'affiche normalement (aucun élément ne reste caché). */
(function () {
  var racine = document.documentElement;
  var M = window.Motion;
  var reduit = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function secours() { racine.classList.remove('mo'); }
  if (!M || typeof M.animate !== 'function' || reduit) { secours(); return; }

  var animate = M.animate;
  var ressort = { type: 'spring', stiffness: 170, damping: 22 };
  var douce = [0.22, 1, 0.36, 1];

  try {
    var sur = document.querySelector('.hero-sur');
    var mots = document.querySelectorAll('.hero-titre .ligne > span');
    var sous = document.querySelector('.hero-sous');
    var boutons = document.querySelector('.hero .boutons');
    var fond = document.querySelector('.hero-fonds img');
    var defiler = document.querySelector('.defiler');

    // Photo de fond : zoom très léger qui se pose
    if (fond) { animate(fond, { scale: [1.08, 1] }, { duration: 2.2, ease: douce }); }

    // Petite ligne au-dessus du titre
    if (sur) { animate(sur, { opacity: [0, 1], y: [14, 0] }, { duration: 0.7, delay: 0.1, ease: douce }); }

    // Titre : chaque mot remonte depuis le bas de sa ligne, l'un après l'autre
    mots.forEach(function (mot, i) {
      animate(mot, { y: ['110%', '0%'], opacity: [0, 1] }, Object.assign({ delay: 0.25 + i * 0.14 }, ressort));
    });

    // Sous-titre puis boutons
    if (sous) { animate(sous, { opacity: [0, 1], y: [16, 0] }, { duration: 0.8, delay: 0.85, ease: douce }); }
    if (boutons) { animate(boutons, { opacity: [0, 1], y: [20, 0] }, { duration: 0.8, delay: 1.0, ease: douce }); }
    if (defiler) { animate(defiler, { opacity: [0, 1] }, { duration: 1, delay: 1.4 }); }

    // Une fois lancé, on retire la classe : les éléments gardent l'état final posé par Motion
    setTimeout(function () { racine.classList.remove('mo'); }, 2600);
  } catch (e) {
    secours();
  }

  /* ===== Étape B : apparition au scroll, en cascade =====
     app.js ajoute la classe .visible quand un élément .revele arrive à l'écran.
     Ici on surveille ce changement et on joue l'animation Motion à la place de la transition CSS. */
  try {
    racine.classList.add('mo-scroll');
    var deja = (typeof WeakSet === 'function') ? new WeakSet() : null;
    var rang = 0, minuteurRang = null;

    function apparait(el) {
      if (deja) { if (deja.has(el)) { return; } deja.add(el); }
      // Éléments qui arrivent en même temps : on les décale l'un après l'autre (6 maximum)
      var delai = Math.min(rang, 6) * 0.08;
      rang++;
      clearTimeout(minuteurRang);
      minuteurRang = setTimeout(function () { rang = 0; }, 150);

      var grand = el.classList.contains('cat');
      el.style.opacity = '0'; // caché pendant le petit délai de la cascade
      var anim = animate(el, { opacity: [0, 1], y: [grand ? 44 : 26, 0] }, Object.assign({ delay: delai }, ressort));
      // Quand c'est fini, on retire les styles posés par Motion pour ne pas gêner le survol / le CSS
      Promise.resolve(anim).then(function () { el.style.opacity = ''; el.style.transform = ''; }, function () {});
    }

    new MutationObserver(function (liste) {
      liste.forEach(function (m) {
        var el = m.target;
        if (el.classList && el.classList.contains('revele') && el.classList.contains('visible')) { apparait(el); }
      });
    }).observe(document.body, { attributes: true, attributeFilter: ['class'], subtree: true });

    // Éléments déjà visibles avant que Motion soit prêt : on ne les relance pas
    document.querySelectorAll('.revele.visible').forEach(function (el) { if (deja) { deja.add(el); } });
  } catch (e) {
    racine.classList.remove('mo-scroll');
  }
})();
