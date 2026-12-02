/* MENELKI : animations avec Motion (motion.dev)
   Étape A : entrée du hero (slogan « On gère le style, on est ensemble »).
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

  // Pastilles de couleur d'une carte : elles « sortent » l'une après l'autre
  function pastillesEntree(carte, delaiCarte) {
    var ronds = carte.querySelectorAll('.pc-rond');
    ronds.forEach(function (r, i) {
      if (i > 7) { return; }
      r.style.opacity = '0';
      var a = animate(r, { opacity: [0, 1], scale: [0, 1] }, Object.assign({ delay: delaiCarte + 0.2 + i * 0.06 }, ressort));
      Promise.resolve(a).then(function () { r.style.opacity = ''; r.style.transform = ''; r.style.scale = ''; }, function () {});
    });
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
      if (el.classList.contains('fiche')) { pastillesEntree(el, delai); }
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

  /* ===== Étape C : cartes produit (effet au toucher, cœur, pastilles de couleur) ===== */
  try {
    function fini(anim, el) {
      Promise.resolve(anim).then(function () { el.style.transform = ''; el.style.scale = ''; el.style.opacity = ''; }, function () {});
    }

    // 1. Toucher une carte : elle s'enfonce légèrement, puis revient avec un ressort
    var carteAppuyee = null;
    document.addEventListener('pointerdown', function (e) {
      var t = e.target;
      if (!t.closest || t.closest('.coeur-f, .pc, button, a')) { return; }
      var carte = t.closest('.fiche');
      if (!carte) { return; }
      carteAppuyee = carte;
      animate(carte, { scale: 0.97 }, { duration: 0.15, ease: douce });
    }, { capture: true, passive: true });
    function relacher() {
      if (!carteAppuyee) { return; }
      var c = carteAppuyee; carteAppuyee = null;
      fini(animate(c, { scale: 1 }, ressort), c);
    }
    document.addEventListener('pointerup', relacher, { capture: true, passive: true });
    document.addEventListener('pointercancel', relacher, { capture: true, passive: true });

    // 2. Cœur des favoris : petit « pop »
    // 3. Pastille de couleur : petit « pop » au toucher
    document.addEventListener('click', function (e) {
      var t = e.target;
      if (!t.closest) { return; }
      var coeur = t.closest('.coeur-f');
      if (coeur) {
        var ic = coeur.querySelector('.ic') || coeur;
        fini(animate(ic, { scale: [1, 1.45, 1] }, { duration: 0.45, ease: douce }), ic);
        return;
      }
      var pc = t.closest('.pc');
      if (pc) {
        var rond = pc.querySelector('.pc-rond');
        if (rond) { fini(animate(rond, { scale: [1, 1.35, 1] }, { duration: 0.4, ease: douce }), rond); }
      }
    }, true);

  } catch (e) {}

  /* ===== Étape D : panier (ouverture qui glisse, compteur qui rebondit) ===== */
  try {
    racine.classList.add('mo-panier');

    // 1. Le panier monte depuis le bas, puis ses lignes arrivent l'une après l'autre
    var fondPanier = document.getElementById('panier-fond');
    if (fondPanier) {
      var etaitOuvert = fondPanier.classList.contains('open');
      new MutationObserver(function () {
        var ouvert = fondPanier.classList.contains('open');
        if (ouvert && !etaitOuvert) {
          var boite = fondPanier.querySelector('.compte');
          if (boite) {
            var a = animate(boite, { y: ['100%', '0%'], opacity: [0.4, 1] }, { type: 'spring', stiffness: 220, damping: 30 });
            Promise.resolve(a).then(function () { boite.style.transform = ''; boite.style.opacity = ''; }, function () {});
          }
          fondPanier.querySelectorAll('#panier-lignes .ligne-panier').forEach(function (l, i) {
            if (i > 8) { return; }
            l.style.opacity = '0';
            var b = animate(l, { opacity: [0, 1], y: [18, 0] }, Object.assign({ delay: 0.18 + i * 0.06 }, ressort));
            Promise.resolve(b).then(function () { l.style.opacity = ''; l.style.transform = ''; }, function () {});
          });
        }
        etaitOuvert = ouvert;
      }).observe(fondPanier, { attributes: true, attributeFilter: ['class'] });
    }

    // 2. Quand on ajoute un article : la pastille du compteur, l'icône du sac et la barre « Voir le panier » rebondissent
    var nPastille = document.getElementById('nb-panier');
    var dernierN = nPastille ? (parseInt(nPastille.textContent, 10) || 0) : 0;
    var debutPage = Date.now();
    document.addEventListener('mk-panier', function (e) {
      var n = (e.detail && e.detail.n) || 0;
      var avant = dernierN;
      dernierN = n;
      if (n <= avant || Date.now() - debutPage < 2500) { return; } // pas de rebond au chargement de la page
      var pastille = document.getElementById('nb-panier');
      var sac = document.querySelector('#btn-panier .ic');
      var pill = document.getElementById('pill-panier');
      function pop(el, fort) {
        if (!el) { return; }
        var a = animate(el, { scale: [1, fort, 1] }, { duration: 0.5, ease: douce });
        Promise.resolve(a).then(function () { el.style.scale = ''; el.style.transform = ''; }, function () {});
      }
      pop(pastille, 1.7);
      pop(sac, 1.25);
      if (pill && !pill.hidden) { pop(pill, 1.04); }
    });
  } catch (e) {
    racine.classList.remove('mo-panier');
  }

  /* ===== Étape E : vitrine (fondu des photos, zoom doux, textes et couleurs) =====
     app.js gère le défilement ; ici on surveille ses changements de classes et on joue les animations Motion. */
  try {
    var scene = document.getElementById('vit-scene');
    if (scene) {
      racine.classList.add('mo-vit');
      var encours = (typeof WeakMap === 'function') ? new WeakMap() : null;

      function lancer(el, props, options, nettoyage) {
        var avant = encours && encours.get(el);
        if (avant) { avant.forEach(function (c) { try { c.cancel(); } catch (e) {} }); }
        var ctrl = animate(el, props, options);
        if (encours) { encours.set(el, [ctrl]); }
        Promise.resolve(ctrl).then(function () { nettoyage(); }, function () {});
        return ctrl;
      }

      // 1. Photos : fondu enchaîné doux + zoom lent qui se pose
      var etatImg = (typeof WeakMap === 'function') ? new WeakMap() : null;
      function changementImage(img) {
        var on = img.classList.contains('on');
        if (etatImg) { if (etatImg.get(img) === on) { return; } etatImg.set(img, on); }
        if (on) {
          img.style.zIndex = '1';
          var a1 = animate(img, { opacity: [0, 1] }, { duration: 0.8, ease: 'easeInOut' });
          var a2 = animate(img, { scale: [1.09, 1] }, { duration: 5, ease: douce });
          Promise.resolve(a1).then(function () { img.style.opacity = ''; img.style.zIndex = ''; }, function () {});
          Promise.resolve(a2).then(function () { img.style.transform = ''; img.style.scale = ''; }, function () {});
        } else {
          img.style.zIndex = '';
          var a3 = animate(img, { opacity: [1, 0] }, { duration: 0.8, ease: 'easeInOut' });
          Promise.resolve(a3).then(function () { img.style.opacity = ''; }, function () {});
        }
      }
      var obsImg = new MutationObserver(function (liste) { liste.forEach(function (m) { changementImage(m.target); }); });
      ['vit-img-0', 'vit-img-1'].forEach(function (id) {
        var img = document.getElementById(id);
        if (!img) { return; }
        if (etatImg) { etatImg.set(img, img.classList.contains('on')); }
        obsImg.observe(img, { attributes: true, attributeFilter: ['class'] });
      });

      // 2. Textes : nom, prix et bouton arrivent avec un ressort quand l'article change
      var info = document.getElementById('vit-info');
      if (info) {
        new MutationObserver(function () {
          if (!info.classList.contains('chg')) { return; }
          [['vit-nom', 0, 18], ['vit-prix', 0.08, 18], ['vit-voir', 0.16, 14]].forEach(function (x) {
            var el = document.getElementById(x[0]);
            if (!el) { return; }
            lancer(el, { opacity: [0, 1], y: [x[2], 0] }, Object.assign({ delay: x[1] }, ressort), function () { el.style.opacity = ''; el.style.transform = ''; });
          });
        }).observe(info, { attributes: true, attributeFilter: ['class'] });
      }

      // 3. Couleurs : la pastille choisie fait un petit « pop »
      var etatCouleur = (typeof WeakMap === 'function') ? new WeakMap() : null;
      var zoneCouleurs = document.getElementById('vit-couleurs');
      if (zoneCouleurs) {
        new MutationObserver(function (liste) {
          liste.forEach(function (m) {
            var b = m.target;
            if (!b.classList || !b.classList.contains('vit-c')) { return; }
            var actif = b.classList.contains('actif');
            var avant = etatCouleur ? etatCouleur.get(b) : false;
            if (etatCouleur) { etatCouleur.set(b, actif); }
            if (actif && !avant) {
              var rond = b.querySelector('.vit-rond');
              if (rond) { lancer(rond, { scale: [1, 1.45, 1.08] }, { duration: 0.45, ease: douce }, function () { rond.style.transform = ''; rond.style.scale = ''; }); }
            }
          });
        }).observe(zoneCouleurs, { attributes: true, attributeFilter: ['class'], subtree: true });
      }
    }
  } catch (e) {
    racine.classList.remove('mo-vit');
  }
})();
