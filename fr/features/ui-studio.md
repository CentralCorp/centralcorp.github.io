---
title: "UI Studio : personnalisation complète sans coder"
description: Guide complet de l’éditeur visuel UI Studio de CentralCorp (aperçu 1:1, thèmes, icônes Lucide, polices, multilingue, pages statiques, onglet Logs et presets).
---

# UI Studio (Interface type Canva)

L’**UI Studio** (*Interface → UI Studio*) permet de personnaliser **chaque écran du launcher** sans toucher au code source : Accueil, Connexion (Azuriom, Microsoft, Hybride), Paramètres (Comptes, RAM, Lancement, Mods, Skin, Langue, Logs) et **pages statiques personnalisées**.

![UI Studio CentralCorp](/img/v2/panel-ui-studio.png)

## Fonctionnalités clés

- **Aperçu 1:1 en temps réel** : le canvas embarque le vrai rendu du launcher (`980×552`, `1280×720`, `1920×1080`) avec des barres d’alignement façon Canva.
- **Éléments protégés mais 100 % modifiables** : impossible de supprimer accidentellement les boutons essentiels (Jouer, Paramètres, Connexion, liens *Mot de passe oublié* / *Pas de compte ?*), mais leur texte, couleur, police, icône, taille, rayon, flou, ombre, survol (`hover`), état actif et position sont entièrement personnalisables.
- **Blocs libres & liaison parent/enfant** : déplacez la barre de navigation ou la barre des paramètres, liez/déliez les boutons, ajoutez des blocs de fond translucides, textes enrichis, images, vidéos ou menus déroulants.
- **Icônes Lucide & PNG** : recherchez dans toute la bibliothèque d’icônes vectorielles intégrées (avec couleur/taille) ou importez vos propres PNG.
- **Polices personnalisées** : large choix + champ libre compatible Google Fonts.
- **Pages supplémentaires statiques et sécurisées** : ajoutez des pages d’informations (règlement, boutique, wiki) — aucun script exécuté, uniquement texte, images, vidéos et boutons de retour personnalisables.
- **Multilingue par langue (`FR`, `EN`, `ES`, `DE`, `RU`)** : personnalisez chaque libellé indépendamment par langue ; sans surcharge, le launcher applique automatiquement sa traduction intégrée.
- **Export / Import de presets JSON** : sauvegardez et partagez vos thèmes entre plusieurs instances ou panels.

## Personnaliser l’onglet Logs des paramètres

Dans **Paramètres → catégorie Logs**, chaque élément est indépendant et personnalisable (ou masquable) :

- **Onglet Logs** (`settings_logs_tab`)
- **Titre Logs** (`settings_logs_title`)
- **Texte info Logs** (`settings_logs_info`) — éditeur enrichi multiligne indépendant
- **Visionneuse Logs anonymisés** (`settings_logs_viewer`)
- **Bouton Actualiser** (`settings_logs_refresh_btn`)
- **Bouton Envoyer les logs** (`settings_logs_send_btn`)
- **ID Rapport Support** (`settings_logs_report_id`) — affiché en exemple dans UI Studio, mais **masqué dans le launcher** jusqu’à ce que le joueur envoie ses logs ou rencontre une erreur.

![UI Studio sur l’onglet Logs](/img/v2/panel-ui-studio-logs.png)

::: tip Astuce
En mode **Plugin Azuriom**, l’UI Studio est strictement identique au panel autonome et utilise directement les mêmes presets JSON.
:::
