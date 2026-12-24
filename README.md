# Récréation — CRPE 2027

Application indépendante de préparation au CRPE externe bac+5 : français, mathématiques, 58 modules, 297 variantes de jeux et exercices à difficulté progressive. Audit des notions intégré dans la section Audit.

## Hébergement

Site statique sans serveur ni dépendance à installer. Pour GitHub Pages : Settings → Pages → Deploy from a branch → `main` / `docs`.

## Développement

Ouvrir `docs/index.html` dans un navigateur. Tests : `node test.cjs` depuis la racine du dépôt.

Les résultats restent dans le stockage local du navigateur ; les paramètres permettent d'exporter et d'importer la progression au format JSON. Les annales et rapports sources ne sont pas inclus dans le dépôt ; les références sont indiquées dans le site.
