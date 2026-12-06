# Roadmap
- [x] Catalogue physique : alertes par variante corrigées, protections examinées en lecture, formulaires vérifiés avec le compte connecté et parcours simulé sans écriture réelle.
- [ ] Catalogue physique : confirmer les écritures réelles et les refus entre boutiques/caissiers ; nécessite une base de test isolée ou une autorisation ciblée de modifier les données réelles.
- [x] Lot 3.2 implémenté : tables individuelles et historique/reprise, 50 tests ciblés réussis, refus des mutations sans connexion et écrans vides vérifiés sur ordinateur/téléphone ; non publié, aucun compte/achat créé.
- [ ] Lot 3.2 validation réelle : persistance après retour et second appareil, fin complète, isolation entre acheteurs et formation remplie sur téléphone ; bloquée par 0 commande payée et aucune formation publiée, faux achats interdits en production. Rapport docs/learner-progress-validation.md.
- [x] Validation ciblée : 32 tests en mémoire et navigateur (refus fichiers inexistants, récupération sans session, effacement cookie). Corrigé cache des contenus et destination récupération client. Rapport dans docs/purchase-validation.md ; aucun compte/commande créé, non publié.
- [x] Contrôle propriétaire appliqué aux cours/leçons/progression/suivi et téléchargements via relais serveur ; 25 tests ciblés réussis, refus HTTP 403 sans connexion/avec fausse connexion dans l’aperçu. Aucune donnée créée/modifiée, non publié.
- [ ] Tester réellement propriétaire sur deux appareils et ancien lien révoqué : bloqué par absence de commande réelle (0 commande), faux achats interdits.
- [x] Procédure de récupération et limites documentées : mot de passe via parcours existant ; perte d’e-mail exige vérification manuelle, aucun transfert automatique ; anciens liens directs valides jusqu’à expiration.
- [x] Vérifié le 27 octobre 2026 dans l’aperçu et sur getcommercestream.app : clics Monter/Descendre reflétés immédiatement, ordre et contenus conservés après enregistrement/quitter/recharger/réouvrir, modèles Progression et Expert sans écrasement ; brouillon de test 623a84b7-b1ae-4480-8f58-d12482891f3e supprimé via l’interface, absence confirmée en base. Aucun changement fonctionnel ni nouveau lancement des tests automatisés.
- [x] Liens personnalisés produits/boutiques : disponibilité, copie, modification, compatibilité UUID, brouillons et modification inter-créateurs vérifiés ; 12 tests ciblés réussis. Données temporaires nettoyées. Non publié.
- [x] Corriger les liens produits vers le domaine public ; vrai produit vérifié sans session, brouillons couverts par un test ciblé (aucun brouillon existant). Aucun changement de données ou permissions.
- [x] Préparer les e-mails de confirmation GestiPro avec le code officiel.
- [x] Domaine d’envoi vérifié, envoi personnalisé activé ; publication demandée.
- [ ] Vérifier le parcours avec un vrai code reçu : l’envoi à parcours.test3@boutik-test.app a été rejeté par la messagerie ; attente d’une adresse de test qui reçoit les e-mails.
- [x] Multi-tenant: organizations, organization_members, expenses, debts views, strict RLS
- [x] /admin (overview, utilisateurs + suspension, statistiques, boutiques)
- [x] Page Dépenses
- [x] Admin: AI-generated follow-up priorities + personalized messages to merchants (AI Gateway)
- [x] Admin settings for price + contact (paywall, Abonnement)

- [x] Carnet de crédits : bouton « + Ajouter une dette » (client, téléphone, articles, montant)

## Corrections audit
- [x] 1. Bloquer modification abonnement par le commerçant
- [x] 2. Mot de passe oublié
- [x] 3. Fonctions internes fermées aux visiteurs + customer_debt filtré
- [x] 4. Droits tables réduits
- [x] 5. Date de début abonnement + stats essai/actifs/expirés
- [x] 6. Boutiques >1000 + caissiers bloqués hors Premium
- [x] 7. 2e compte test + test isolation
