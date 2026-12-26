# Récréation — CRPE 2027

Application indépendante de préparation au CRPE externe bac+5 : français, mathématiques, 58 modules, 297 variantes de jeux et exercices à difficulté progressive. Audit des notions intégré dans la section Audit.

- **Les cours mais en moins cool** : 14 chapitres, 46 jeux supplémentaires tirés des notions des 19 supports transmis, intégrés à la progression.
- **Examens blancs** : quatre sujets originaux de 3 heures (deux par discipline), mode strict et fractionné, copie sauvegardée, correction et barème indicatif sur 20. Les copies font partie de l’export JSON.

## Hébergement

Site statique sans serveur ni dépendance à installer. Pour GitHub Pages : Settings → Pages → Deploy from a branch → `main` / `docs`.

## Développement

Ouvrir `docs/index.html` dans un navigateur. Tests : `node test.cjs` depuis la racine du dépôt.

Les résultats restent dans le stockage local du navigateur ; les paramètres permettent d'exporter et d'importer la progression au format JSON. Les annales et rapports sources ne sont pas inclus dans le dépôt ; les références sont indiquées dans le site.
