# Installer Node.js pour le cours

Node.js permet de lancer les tests et le serveur local des ateliers. Le cours demande **Node.js 22 ou plus récent**. Si vous devez l’installer, choisissez la version **LTS** proposée sur le site officiel. LTS signifie que la version bénéficie d’un support à long terme. [Télécharger Node.js](https://nodejs.org/fr/download)

## Vérifier si Node.js est déjà installé

Ouvrez PowerShell sous Windows ou Terminal sous macOS ou Linux. Vous pouvez aussi utiliser le terminal intégré à votre éditeur. Tapez la commande suivante et appuyez sur Entrée.

```sh
node -v
```

Le premier nombre après le `v` est la version majeure. Par exemple, `v24.0.0` correspond à la version 24. Si le nombre est au moins 22, passez à la section « Tester l’installation ». Si la commande est introuvable ou si la version est trop ancienne, suivez les étapes pour votre système.

## Windows

1. Sur la page officielle, choisissez **Windows**, puis **Windows Installer (.msi)**. Choisissez **x64** pour un PC équipé d’un processeur Intel ou AMD, ou **ARM64** pour un PC Windows avec un processeur ARM. [Page de téléchargement de Node.js](https://nodejs.org/fr/download)
2. Ouvrez le fichier téléchargé et suivez l’assistant avec les options par défaut.
3. Fermez puis rouvrez PowerShell. Si vous utilisez le terminal de votre éditeur, redémarrez aussi l’éditeur.

## macOS

1. Sur la page officielle, choisissez **macOS**, puis l’installateur **.pkg**. Si la page vous demande de choisir une architecture, prenez **ARM64** pour une puce Apple ou **x64** pour un processeur Intel. Vous trouverez cette information dans **menu Apple → À propos de ce Mac**. [Page de téléchargement de Node.js](https://nodejs.org/fr/download)
2. Ouvrez le fichier téléchargé et suivez les étapes de l’installateur.
3. Fermez puis rouvrez Terminal ou redémarrez votre éditeur.

## Linux

1. Installez **nvm**, un outil qui installe Node.js dans votre dossier utilisateur. Dans un terminal, exécutez la commande de la section d’installation de sa documentation. [Installer nvm](https://github.com/nvm-sh/nvm#installing-and-updating)
2. Fermez puis rouvrez le terminal. Installez la version LTS avec cette commande.

   ```sh
   nvm install --lts
   ```

## Tester l’installation

Dans un nouveau terminal, exécutez ces deux commandes, une à la fois.

```sh
node -v
node -p "2 + 3"
```

La première doit afficher une version 22 ou plus récente. La seconde doit afficher `5`. Les exercices du cours n’exigent aucun paquet supplémentaire. Une fois la vérification terminée, suivez le README de votre activité.

Si `node` reste introuvable, essayez dans un nouveau terminal ouvert depuis le menu de votre système. Si la commande fonctionne dans ce terminal, redémarrez votre éditeur pour que son terminal reconnaisse l’installation. Sous Linux, si `nvm` est introuvable, suivez les étapes de dépannage de sa documentation. [Dépannage de nvm sous Linux](https://github.com/nvm-sh/nvm#troubleshooting-on-linux)
