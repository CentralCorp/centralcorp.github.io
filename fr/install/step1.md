---
title: "Étape 1 : Créer le fork GitHub"
description: Forkez le repository CentralCorp-Launcher sur votre compte GitHub pour pouvoir le personnaliser et le compiler automatiquement.
---

# Étape 1 : GitHub & Fork du Launcher

::: info 🎯 Objectif
Créer votre copie personnelle du launcher afin d’en modifier l’identité, l’URL du panel et déclencher la compilation automatique via GitHub Actions.
:::

## 1. Forker le dépôt Launcher

1. Connectez-vous sur [GitHub](https://github.com/).
2. Ouvrez [CentralCorp/CentralCorp-Launcher](https://github.com/CentralCorp/CentralCorp-Launcher).
3. Cliquez sur **Fork** en haut à droite.
4. Choisissez votre compte ou organisation, puis validez avec **Create fork**.

## 2. Cloner le fork sur votre PC

Avec **GitHub Desktop** : `File` → `Clone Repository` → sélectionnez votre fork.

Ou en ligne de commande :

```bash
git clone https://github.com/VOTRE-PSEUDO/CentralCorp-Launcher.git
cd CentralCorp-Launcher
```

::: tip 💡 Mettez à jour facilement
En conservant le lien avec le fork d’origine, vous pourrez récupérer les nouvelles mises à jour (correctifs, compatibilité Minecraft, UI Studio) via **Sync fork** sur GitHub.
:::

Passez à l’[Étape 2 : Configuration du Launcher](/fr/install/step2).
