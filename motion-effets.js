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
})();
