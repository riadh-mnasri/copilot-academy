## Estimer un budget de revue

Une équipe ouvre 120 pull requests par mois : 80 petites, 35 normales et 5 sur le module d'authentification. Proposez un niveau d'effort pour chaque groupe et estimez le coût.

<!-- solution -->
Lite pour les 80 petites (80 × 0,25 $ = 20 $), Balanced pour les 35 normales (35 × 1,50 $ = 52,50 $), Max pour les 5 sensibles (5 × 10 $ = 50 $). Total : environ 122,50 $, soit 12 250 crédits. Un ruleset par dossier ou par dépôt permet d'appliquer ces niveaux sans y penser.

## Déployer la revue automatique

Décrivez le déploiement de la revue Copilot dans une organisation de 6 dépôts.

<!-- solution -->
Choisir un dépôt pilote, y créer le ruleset « Automatically request Copilot code review » en Balanced. Ajouter dans les consignes les règles de revue propres au dépôt. Après deux semaines, mesurer les commentaires utiles et les faux positifs, ajuster les consignes, puis étendre le ruleset à l'organisation. Garder une revue humaine obligatoire dans la protection de branche.
