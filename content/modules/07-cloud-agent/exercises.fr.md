## Réécrire un ticket

Réécrivez le ticket « la page profil est lente » pour qu'un agent puisse le traiter.

<!-- solution -->
« Sur /profil, l'appel à `GET /api/users/:id/activity` prend plus de 2 s car il charge tout l'historique. Paginer par 20 éléments côté API (`src/api/activity.ts`) et côté interface (`ProfileActivity.tsx`). Critère : test d'API sur la pagination, `npm test` vert, temps de réponse sous 300 ms sur la base de démo. Ne pas changer le format des éléments renvoyés. »

## Préparer l'équipe

Votre organisation passe en Business. Listez ce qu'il faut faire avant de confier les premiers tickets à l'agent cloud.

<!-- solution -->
Faire activer l'agent cloud par un administrateur ; écrire ou relire `.github/copilot-instructions.md` et AGENTS.md avec les commandes de test ; vérifier la protection de branche (revue obligatoire, CI requise) ; choisir trois tickets simples et bien décrits pour un pilote ; décider qui relit les pull requests de l'agent.
