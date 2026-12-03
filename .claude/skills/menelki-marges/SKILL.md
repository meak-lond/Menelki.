---
name: menelki-marges
description: À utiliser pour calculer la marge d'un article MENELKI, fixer son prix de vente, vérifier qu'un code promo ou une promotion ne fait pas vendre à perte, et estimer le nombre de ventes nécessaires.
---

# Marges et prix MENELKI

Méthode maison, inspirée du calculateur de marge du dépôt nexscope-ai/eCommerce-Skills (licence MIT), simplifiée pour une boutique sans budget, avec fournisseurs à Abidjan et clients à Yamoussoukro et Abidjan. Chaque calcul se fait pour une pièce, en FCFA.

## Données de départ (à reconfirmer si elles changent)
- Commission de paiement : 3,14 % (appliquée au montant payé, livraison comprise).
- Transport fournisseur → boutique : 500 FCFA par pièce.
- Livraison client : payée par le client (1 000 FCFA Yamoussoukro, 1 500 FCFA Abidjan) ; elle couvre le coût de livraison. Seule la commission de 3,14 % sur ces frais reste à la charge de MENELKI (environ 30 à 45 FCFA).
- Marge cible : 15 % du prix de vente au minimum.
- Publicité payante : aucune pour l'instant (budget zéro).

## Informations à demander (ne jamais les inventer)
Prix d'achat chez le fournisseur, par pièce. Si le transport ou la commission ont changé, le demander.

## Formules
- Coût de revient = prix d'achat + transport.
- Bénéfice = prix de vente − coût de revient − (prix de vente × 3,14 %).
- Marge (%) = bénéfice ÷ prix de vente.
- Seuil de rentabilité = coût de revient ÷ (1 − 0,0314).
- Prix pour une marge cible m = coût de revient ÷ (1 − 0,0314 − m). Arrondir au multiple de 500 FCFA supérieur.
- Remise maximale sans perte = bénéfice par pièce (en FCFA). Conseiller de ne jamais dépasser la moitié du bénéfice.
- Ventes nécessaires pour un objectif = objectif ÷ bénéfice par pièce, arrondi à l'entier supérieur.

## Exemple vérifié : T-shirt DIESEL
Achat 8 500 + transport 500 = coût de revient 9 000.
- Seuil de rentabilité : 9 292 FCFA.
- À 10 000 FCFA : bénéfice ≈ 685 (marge ≈ 7 %), donc trop juste.
- À 11 000 FCFA : bénéfice ≈ 1 655 (marge 15 %). Prix appliqué sur le site le 3 déc 2026.
- À 12 000 FCFA : bénéfice ≈ 2 623 (marge ≈ 22 %).

## Format de réponse
Un article à la fois : tableau court (prix de vente, achat, transport, commission, bénéfice, marge), prix conseillé avec 2 options (marge 15 % et 20 %), remise maximale, nombre de ventes pour 100 000 FCFA. Terminer par une question : appliquer le prix sur le site ?

## Règles
1. Ne jamais modifier un prix sur le site sans l'accord de l'utilisateur ; lui proposer, puis appliquer dans la table `produits` (colonne `prix`).
2. Ne pas toucher à `ancien_prix` ni `en_promo` sans demande : ils servent aux promotions affichées.
3. Prévenir que le prix de marché à Yamoussoukro peut limiter le prix ; proposer de comparer avec des articles équivalents.
4. Signaler qu'un retour ou un échange peut coûter plus que la marge de plusieurs ventes.
5. Si une hypothèse est incertaine (transport par lot, commission différente selon Wave ou Orange Money), la dire clairement et refaire le calcul quand l'utilisateur confirme.
