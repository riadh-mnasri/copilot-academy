## Réécrire une demande vague

Réécrivez « améliore ce code » pour obtenir un résultat utile sur une fonction de calcul de TVA ouverte dans l'éditeur.

<!-- solution -->
Sélectionnez la fonction puis : « Dans #selection, gère les taux à 0 %, 5,5 %, 10 % et 20 %, refuse un taux inconnu avec une erreur explicite, et ajoute les tests correspondants. Les tests existants doivent rester verts. » Mode Ask pour discuter, Agent pour appliquer et lancer les tests.

## Choisir le mode

Vous devez ajouter un champ « date de livraison » qui touche l'API, la base et l'interface. Décrivez l'enchaînement des modes.

<!-- solution -->
Plan d'abord : demander un plan qui liste les fichiers touchés, la migration et les tests. Relire et corriger le plan. Passer ensuite en Agent avec ce plan, en acceptant chaque commande après lecture. Finir par une relecture du diff complet avant le commit.
