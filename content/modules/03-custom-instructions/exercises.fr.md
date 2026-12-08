## Écrire le fichier d'un dépôt

Écrivez un .github/copilot-instructions.md pour une application Next.js en TypeScript testée avec Vitest, avec au moins une commande, deux conventions et un interdit.

<!-- solution -->
Exemple : « Application Next.js 16 en TypeScript strict. Installer : `npm ci` ; tester : `npm test` (Vitest) ; vérifier : `npm run lint`. Composants serveur par défaut, `"use client"` seulement si nécessaire. Textes en français et en anglais dans `src/lib/i18n.ts`. Interdit : ajouter une dépendance sans le signaler dans la pull request. » Chaque ligne se vérifie.

## Découper par technologie

Le dépôt contient du Kotlin et du TypeScript. Proposez deux fichiers ciblés avec leur en-tête applyTo.

<!-- solution -->
`.github/instructions/kotlin.instructions.md` avec `applyTo: "**/*.kt,**/*.kts"` (coroutines plutôt que threads, tests JUnit 5 en Given / When / Then) et `.github/instructions/front.instructions.md` avec `applyTo: "**/*.ts,**/*.tsx"` (pas de any, composants en fonctions). Le fichier global garde seulement les commandes et les règles communes.
