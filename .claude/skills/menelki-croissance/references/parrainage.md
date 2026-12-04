# Revenir et recommander

## Ce qui existe déjà sur le site
- Favoris (table `favoris`, cœur sur les cartes).
- Codes promo (table `codes_promo` : code, type pourcentage ou montant, valeur, minimum, expiration, nombre maximal d'utilisations ; vérifiés côté serveur par `verifier_code`, appliqués par `passer_commande`).
- Newsletter (table `abonnes`).
- Partage : à ajouter si besoin (lien WhatsApp avec le lien de l'article).

## Parrainage (à construire, pas encore fait)
Principe : chaque client reçoit un code court après sa première commande livrée ; le filleul le saisit au panier ; le parrain est récompensé après la livraison réelle de la commande du filleul.
- Plus simple pour démarrer : créer des codes promo ordinaires dans l'administration (un par parrain), sans nouvelle table.
- Version automatique : nouvelle table de codes de parrainage et colonne sur `commandes`, avec règles de sécurité (RLS) et modification de `passer_commande`. C'est un changement de base de données : le faire en petite étape, tester, et ne jamais ouvrir d'écriture publique.
- Un code ne peut pas être utilisé par son propriétaire ; une utilisation par nouveau client.
- Récompense réelle et supportable : calculer la marge avec `menelki-marges` avant de promettre un montant.

## Garde-fous
- Consentement : n'ajouter un numéro à une liste de diffusion que si la personne l'a demandé, avec sortie claire (« Réponds STOP »).
- Honnêteté : pas de faux avis ni de faux compteurs ; une photo client n'est publiée qu'avec son accord.
- Pression : un message par sortie, plus confirmation et suivi de commande.
- Données : ne collecter que le nécessaire ; mettre à jour `confidentialite.html` si on en collecte de nouvelles.
