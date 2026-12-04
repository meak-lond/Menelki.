---
name: menelki-performance
description: À utiliser pour la vitesse, l'adaptation téléphone et ordinateur, l'accessibilité et la vérification avant publication du site MENELKI (poids des images, chargement, animations, Safari iPhone, partage WhatsApp).
---

# Performance et vérification MENELKI

Adapté d'un skill reçu de l'utilisateur (4 déc 2026) pour le site réel : pages statiques sur GitHub Pages, Supabase, Motion, service worker `sw.js`, utilisateur sur iPhone uniquement.

## Objectifs
- Affichage du contenu principal (LCP) sous 2,5 s en 4G, réactivité (INP) sous 200 ms, pas de saut de mise en page (CLS sous 0,1).
- Première vue légère (visé : moins de 1 Mo) ; le premier article visible rapidement.

## Contrôles dans l'ordre
1. **Images** : formats WebP ou JPEG compressés, `width` et `height` renseignés, `loading="lazy"` sauf l'image du haut de page, `decoding="async"`. Repérer les fichiers lourds du dépôt (`find . -name '*.jpg' -size +300k`) avant de les afficher.
2. **Scripts** : versions précises des bibliothèques (jamais « latest »), scripts tiers (Analytics) chargés seulement si cookies acceptés, pas de bibliothèque lourde pour un petit effet.
3. **Animations** : seulement `transform` et `opacity`, arrêt hors écran, respect de `prefers-reduced-motion` (déjà géré pour la corde et Motion), repli propre si Motion ne charge pas.
4. **Safari iPhone** : ne jamais réintroduire `viewport-fit=cover` ; vérifier barres du haut et du bas, zone d'encoche, défilement, hauteur plein écran avec `100dvh`.
5. **Cache** : après un changement, augmenter les `?v=` concernés dans `index.html` / `admin.html` et `VERSION` dans `sw.js` (voir `menelki-site`).
6. **Accessibilité** : contraste du texte (4,5:1) sur fond crème et sur fond sombre, cibles tactiles d'au moins 44 px, `alt` sur les images utiles, `aria-label` sur les boutons-icônes.
7. **Partage** : titre, description et image Open Graph corrects, aperçu vérifié dans WhatsApp.
8. **Sécurité** : aucun secret dans le dépôt (seule la clé publique `anon` Supabase), `Disallow: /admin.html` conservé dans `robots.txt`.

## Appareils à tester
iPhone (Safari et application sur l'écran d'accueil), un Android d'entrée de gamme si possible, réseau lent simulé, et un grand écran pour la version ordinateur.

## Vérification finale
Chaque contrôle ci-dessus passé ? Si un point échoue, corriger puis revérifier ; ne jamais livrer en annonçant « à peaufiner plus tard » sur la fluidité ou la sécurité. Dire à l'utilisateur quoi vérifier sur son iPhone.
