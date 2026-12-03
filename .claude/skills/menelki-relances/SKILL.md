---
name: menelki-relances
description: À utiliser pour relancer par WhatsApp les clients MENELKI qui ont une commande en attente de paiement (panier abandonné), et pour rédiger les messages de relance, de confirmation et de remerciement.
---

# Relances clients MENELKI

Adapté du skill `shopify-cart-abandonment` (nexscope-ai/eCommerce-Skills, licence MIT), réduit à ce que MENELKI peut faire sans budget : des messages WhatsApp personnels, envoyés à la main par l'utilisateur. Règles de livraison, retours et paiement : voir `menelki-commandes` et `config.js`.

## Ce qu'on peut relancer
Le panier reste dans le téléphone du visiteur : le serveur ne le voit pas. Seules les commandes **enregistrées mais non payées** sont relançables. Dans la table `commandes` (Supabase), ce sont celles dont `statut = 'en_attente'`, avec `telephone`, `articles`, `total` et `cree_le`.

## Avant tout message
1. Lire les commandes `en_attente` (lecture seule). Ne jamais modifier, annuler ni supprimer une commande sans l'accord explicite de l'utilisateur.
2. Écarter les commandes de test (téléphone de l'utilisateur, montants de test CinetPay) : demander en cas de doute.
3. Vérifier que la commande n'a pas été payée à la main (Wave / Orange Money) avant de relancer : demander à l'utilisateur de contrôler ses paiements.
4. Ne pas relancer une commande de plus de 7 jours : proposer de l'annuler ou de la laisser.

## Calendrier (3 messages maximum par commande)
- **Rappel 1**, 2 à 24 heures après la commande : rappel doux avec le moyen de payer.
- **Rappel 2**, à J+2 : lever les freins (livraison, tailles, retours).
- **Rappel 3**, à J+4 : dernier message, sans pression. Puis arrêter.
Ne jamais envoyer plus d'un message par jour au même client, ni écrire la nuit (de 21 h à 7 h).

## Modèles de messages (tutoiement, courts)
**Rappel 1**
```
Salut [Prénom], c'est MENELKI 👋 Ta commande [article] ([total] FCFA) t'attend. Pour la valider, il reste le paiement : [lien Wave / numéro Orange Money]. Écris-moi ici si tu as une question.
```
**Rappel 2**
```
Re [Prénom] ! Pour ta commande [article] : livraison à Yamoussoukro 1 000 FCFA, à Abidjan 1 500 FCFA, 3 jours maximum après paiement. Tu peux demander un retour sous 7 jours (article non porté, avec étiquettes). Un souci de taille ? Dis-moi, je t'aide à choisir.
```
**Rappel 3**
```
Dernier petit message, [Prénom] : on garde ta commande [article] encore [N] jours. Passé ce délai, on la libère. Si tu veux la valider, c'est par ici : [lien]. Merci, on gère le style, on est ensemble ! 🖤
```
**Confirmation de paiement**
```
C'est bien reçu [Prénom], merci ! Ta commande [article] part en livraison, 3 jours maximum. On te tient au courant.
```

## Règles
1. Ne jamais promettre une remise, un délai, un stock ni un remboursement qui n'est pas dans les règles du site. Pas de fausse urgence (« plus que 1 en stock ») sans confirmation du fournisseur.
2. Respecter l'accord du client : ne relancer que les personnes qui ont passé commande. Si quelqu'un dit stop, ne plus écrire.
3. Ne copier dans une réponse que les informations utiles (prénom, article, montant). Ne pas lister de numéros de téléphone sans nécessité.
4. Fournir les messages prêts à copier, un par client, pour l'iPhone. L'utilisateur les envoie lui-même.
5. Après quelques semaines, comparer le nombre de commandes payées après relance et celles sans relance, pour savoir si cela marche.
6. Pour baisser les abandons à la source : afficher le moyen de paiement et la livraison avant la validation, et garder un parcours de commande court.
