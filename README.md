# Copilot Academy

Formation pratique et bilingue (français, anglais) pour tirer le meilleur de **GitHub Copilot**, de l'éditeur à la pull request : leçons illustrées, quiz expliqués, examen final, exercices corrigés, projets guidés, fiches mémo et glossaire. Progression enregistrée dans le navigateur, sans compte.

**Site en ligne : [copilot-academy-gamma.vercel.app](https://copilot-academy-gamma.vercel.app)**

[English version](README.en.md)

## À qui s'adresse la formation

Aux développeurs et tech leads qui veulent utiliser Copilot au quotidien puis le déployer dans une équipe : consignes de dépôt, agents personnalisés, MCP, CLI, agent cloud, revue de code et maîtrise des crédits.

## Contenu

8 modules, de l'installation à l'usage d'équipe :

| # | Module |
|---|---|
| 01 | Découvrir GitHub Copilot : surfaces, offres, crédits, modèles |
| 02 | Copilot dans l'IDE : complétions, modes, participants, variables |
| 03 | Instructions personnalisées : copilot-instructions.md, applyTo, AGENTS.md |
| 04 | Prompts, agents, skills et hooks |
| 05 | MCP : brancher des outils |
| 06 | Copilot CLI : modes, permissions, commandes |
| 07 | L'agent cloud : du ticket à la pull request |
| 08 | Revue de code et administration |

Chaque module contient une leçon, un quiz de 6 questions expliquées, des exercices corrigés et une fiche mémo. S'y ajoutent deux projets guidés (déployer Copilot dans une équipe, du ticket à la fusion), un examen final et un glossaire de 20 termes.

Les faits (commandes, fichiers, offres, niveaux d'effort) ont été vérifiés dans la [documentation officielle de GitHub Copilot](https://docs.github.com/en/copilot) en décembre 2026. Copilot évolue vite : vérifiez la documentation officielle avant une décision qui engage l'équipe ou un budget.

## Lancer le site en local

Prérequis : Node.js 24.

```bash
npm ci
npm run dev        # http://localhost:3660
npm test           # intégrité du contenu et progression
npm run build
```

## Organisation

- `content/` : modules (leçon, quiz, exercices, fiche, en `fr` et `en`), projets et glossaire.
- `src/lib/brand.ts` : tout ce qui dépend du sujet (nom, accroches, couleurs du schéma), pour réutiliser la même base sur une autre formation.
- `tests/` : vérifie que chaque module est complet dans les deux langues, que les liens internes existent et qu'aucun tiret cadratin ne s'est glissé.

Stack : Next.js 16, React 19, TypeScript, Tailwind CSS 4, déployé sur Vercel.

## Avertissement

Formation indépendante, non affiliée à GitHub ni à Microsoft. « GitHub » et « Copilot » sont des marques de GitHub, Inc.

© 2026 Riadh MNASRI. Licence MIT.
