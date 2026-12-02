---
name: menelki-fiches
description: À utiliser pour écrire ou améliorer les fiches produit MENELKI (titre, description, titre SEO, méta-description, mots-clés, légende de partage) pour la boutique en ligne, avec la méthode FABE et le ton de la marque.
---

# Fiches produit MENELKI

Adapté du skill `product-description-generator` (nexscope-ai/eCommerce-Skills, licence MIT), réduit à ce qui sert une boutique en ligne faite maison (GitHub Pages + Supabase) en Côte d'Ivoire. Identité et ton : voir `menelki-pub/references/marque.md`. Livraison, retours, tailles : `config.js` est la source de vérité.

## Deux modes
- **Créer** : nouvelle fiche à partir des informations de l'article.
- **Optimiser** : fiche existante à améliorer (avant → après, avec la liste des mots-clés manquants).

## Informations à demander (ne jamais les inventer)
Obligatoires : nom de l'article, marque, catégorie (vêtement, chaussures, accessoire), matière ou caractéristiques, tailles et couleurs disponibles, prix en FCFA.
Utiles : public visé, occasions d'usage, état (neuf), stock.
Si un prix, un stock, une promotion ou un délai manque : le demander ou le lire sur le site. Ne jamais l'inventer.

## Méthode FABE (pour chaque argument)
- **F**onction : ce que l'article a ou fait.
- **A**vantage : pourquoi c'est mieux que le reste.
- **B**énéfice : ce que ça change pour le client. Commencer par le bénéfice : le client achète un résultat, pas une caractéristique.
- **P**reuve (E dans la méthode d'origine) : un chiffre, une matière, une mesure.

Exemple : ✅ « Coupe ample, tu bouges sans te sentir serré : 100 % coton épais, 280 g/m² » plutôt que ❌ « Fabriqué en coton ».

## Règles de forme
- **Titre produit** : nom de l'article + marque + attribut clé (couleur ou matière).
- **Titre SEO** : 60 caractères maximum, mot-clé principal en premier, puis « MENELKI ».
- **Méta-description** : 160 caractères maximum ; mot-clé + bénéfice + appel à l'action.
- **Description** : accroche d'une ligne, 3 à 4 puces FABE, puis une ligne pratique (tailles, livraison, paiement). Une idée par puce.
- **Mots-clés** : mélanger le type d'article, la matière, l'usage, le public, la ville. Exemples : « sneakers Abidjan », « streetwear Yamoussoukro », « livraison Yamoussoukro ». Placer les plus importants dans le titre, les autres dans la description.
- **Légende de partage** (Instagram / WhatsApp) : accroche, 2 lignes, appel à l'action, 5 à 8 hashtags. Voir `menelki-pub` pour les formats.

## Ton
Tutoiement, phrases courtes, un peu de mystère, jamais de promesse exagérée. Français de Côte d'Ivoire naturel, sans argot forcé. Éviter « meilleur du monde », « 100 % garanti », etc.

## Règles de sécurité de la marque
1. Pour un article de marque connue (Nike, Adidas...), rester factuel : nommer la marque comme marque de l'article, jamais comme si c'était MENELKI, et ne pas utiliser son logo.
2. Ne jamais citer ni dénigrer une boutique concurrente.
3. Ne pas affirmer « authentique » ou « original » sans que le fournisseur l'ait confirmé.
4. Rappeler dans la fiche : livraison Yamoussoukro 1000 FCFA, Abidjan 1500 FCFA, 3 jours maximum (à vérifier dans `config.js` avant de publier).

## Mode Optimiser : analyse des écarts
1. Lister les mots-clés présents (titre, description) et ceux qui manquent.
2. Réécrire en montrant « Avant → Après » pour le titre et chaque puce.
3. Donner un taux de couverture : 90 % et plus = excellent, 70 à 89 % = bon, moins de 70 % = à retravailler.

## Format de sortie (prêt à copier sur iPhone)
1. **Titre** → 2. **Titre SEO** → 3. **Méta-description** → 4. **Description** → 5. **Mots-clés** → 6. **Légende de partage**.
Chaque bloc séparé et copiable seul. Pas de long rapport : un article à la fois, une étape à la fois.

## Recherche de mots-clés (limites)
La recherche web donne surtout des termes de marchés étrangers. Pour la Côte d'Ivoire, privilégier les termes locaux et ce que les clients demandent sur WhatsApp et Instagram. Ne pas annoncer de volumes de recherche : cette information n'est pas disponible gratuitement.
