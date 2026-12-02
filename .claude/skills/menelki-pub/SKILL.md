---
name: menelki-pub
description: À utiliser pour créer le contenu publicitaire de MENELKI (légendes, scripts de vidéos, calendrier de publications, messages WhatsApp, visuels) pour Instagram, TikTok et WhatsApp.
---

# Publicité MENELKI

Budget : zéro pour l'instant. Tout est organique (publications, vidéos courtes, bouche-à-oreille). Claude prépare le contenu, l'utilisateur publie lui-même.

## Identité
- Marque : MENELKI, streetwear élégant, mystérieux, urbain. Slogan : « On gère le style, on est ensemble, c'est MENELKI ohhh ! » (ancien : « Wear your story »).
- Palette et logo : voir `references/marque.md`.
- Ton : tutoiement, phrases courtes, un peu de mystère, jamais de promesse exagérée. Français de Côte d'Ivoire naturel, sans argot forcé.

## Règles
1. Ne jamais inventer de prix, de stock, de promotion ou de délai : les demander ou les lire sur le site.
2. Ne pas utiliser le nom ou le logo d'une marque connue (Nike, Adidas...) comme si c'était MENELKI. Pour parler d'un article de marque, rester factuel.
3. Chaque contenu se termine par un appel à l'action clair : lien du site, WhatsApp ou Instagram `menelki_shop`.
4. Fournir les contenus prêts à copier, un par un, pour l'iPhone. Pas de longs documents.
5. Avancer par petites étapes : un format ou une semaine à la fois.

## Vidéos
- Générateur : `scripts/make_video.py` (Python + ffmpeg, photos du lookbook et logo Éclat du dépôt). Lancer : `python3 .claude/skills/menelki-pub/scripts/make_video.py sortie.mp4`.
- Vidéos faites : `videos/menelki-pub-01-ton-style.mp4` (13 s, « Ton style / Ton histoire / Ton attitude », fin avec slogan, livraison, paiement et `@menelki_shop`). Détails dans `references/videos.md`.
- Toujours vérifier le rendu image par image avant d'envoyer. Les vidéos sont silencieuses : l'utilisateur ajoute la musique dans TikTok ou Instagram.
- Les enregistrements d'écran de l'utilisateur ne servent que s'ils montrent le site avec des produits avec photos et sans bannière de mode Concentration.

## Formats
- Vidéo verticale 9:16 (Instagram Reel, TikTok, statut WhatsApp) : 7 à 15 secondes, crochet dans la première seconde. Voir `references/formats.md`.
- Légendes : une accroche, 2 lignes de contenu, l'appel à l'action, 5 à 8 hashtags.
- Messages WhatsApp : courts, personnels, avec le lien du site.
- Calendrier : 3 à 4 publications par semaine, en alternant produit, ambiance, coulisses et preuve sociale.
