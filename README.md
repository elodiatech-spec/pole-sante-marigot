# Pôle Santé – site patients (kit communication ElodiaTech)

Site de 4 pages destiné aux patients de la pharmacie cliente : accueil du Pôle Santé, puis une page par espace (téléconsultation, entretiens pharmaceutiques, prévention et dépistage). Personnalisé pour la Pharmacie du Marigot. Le logo Pôle Santé apparaît sur toutes les pages, pour tous les clients.

Ce dossier est indépendant de la maquette commerciale `elodiatech-spec/pole-sante`, qui n'est pas modifiée.

## Contenu

```
index.html                         Accueil du Pôle Santé
teleconsultation.html              Espace 1
entretiens-pharmaceutiques.html    Espace 2
prevention-depistage.html          Espace 3
assets/css/style.css               Styles communs
assets/js/client-config.js         Données de la pharmacie (le seul fichier à modifier)
assets/js/site.js                  Personnalisation automatique
assets/img/                        Logos, icônes, photos (issus du Drive ElodiaTech)
assets/video/                      Vidéo de présentation (accueil, au-dessus de « Comment en profiter ») et son image d'aperçu
assets/fonts/                      Polices Barlow hébergées sur le site (aucun appel à Google Fonts)
```

## Mise en ligne (GitHub Pages)

Dépôt : `elodiatech-spec/pole-sante-marigot`, branche `main`.
Activation : **Settings → Pages → Deploy from a branch → main / (root) → Save**.
Adresse : https://elodiatech-spec.github.io/pole-sante-marigot/

La maquette commerciale `elodiatech-spec/pole-sante` est un dépôt distinct, non modifié.

Le site fonctionne sans base de données ni outil de compilation. Pour le tester en local, utiliser un petit serveur (`python3 -m http.server`) : ouvert directement depuis le disque, le navigateur bloque les polices.

## Adapter le site à une autre pharmacie

1. Remplacer `assets/video/pole-sante-marigot.mp4` et son aperçu par la vidéo de la pharmacie (MP4 H.264 720p, environ 5 Mo).
2. Remplacer `assets/img/logo-client.png` et `assets/img/accueil-patients.jpg` (photo d'accueil), ainsi que les photos des espaces.
3. Modifier `assets/js/client-config.js` : nom, commune, coordonnées, couleur des boutons. Un champ vide est masqué.
4. Remplacer « Pharmacie du Marigot » dans les fichiers HTML (le texte par défaut, utilisé si JavaScript est désactivé et par les moteurs de recherche).

## Règles de contenu respectées

- Aucune publicité au sens du Code de la santé publique (art. R. 4235-22 et suivants) : pas de comparaison avec d'autres officines, pas de promesse de résultat, pas de tarif ni de rémunération de la pharmacie.
- Informations médicales issues de sources officielles, citées en bas de chaque page : Santé.fr (Mon Bilan Prévention, dépistages organisés des cancers), Ordre national des pharmaciens (entretiens pharmaceutiques), Haute Autorité de santé et Vidal (téléconsultation en officine).
- Rappel du 15 pour les urgences sur toutes les pages.
- Accessibilité : contrastes AA, navigation au clavier, lien d'évitement, textes alternatifs, mise en page mobile.

## Points à valider avant mise en ligne

- Horaires d'ouverture de la pharmacie (champ vide, donc masqué, dans `client-config.js`).
- La photo de l'espace entretiens est une illustration (légendée comme telle) : des textes illisibles apparaissent sur les dépliants. La remplacer par une photo réelle dès que possible.
- L'icône « entretien BPM » représente un tensiomètre ; dans le Pôle Santé, BPM désigne le bilan partagé de médication. Une icône « boîte de médicaments / pilulier » serait plus juste.
- Relecture par le pharmacien titulaire, M. Sébastien Narèce.
