# Bookend Photo

*Français plus bas.*

A Mac app for photographers: verified card ingest, then sorting, rating, labelling and keywording photos, export and publishing.

This repository only holds the test versions to download and the documentation. Bookend Photo is vibe-coded: written with AI coding tools, directed and tested by a photographer.

**➜ [Download the latest version](https://github.com/nwinspeare/bookend-photo-releases/releases/latest)** (`.dmg` file)

**➜ [Read the documentation](https://nwinspeare.github.io/bookend-photo-releases/)** (English and French)

Each test version works for 60 days after it is released. In the last 7 days the app warns you at launch; just download the new version here.

You need a Mac with an Apple chip (M1 or later) and macOS 11 or later. Intel Macs are not supported.

## Install

1. Open the downloaded `Bookend-Photo-….dmg` file.
2. Drag **Bookend Photo** into the **Applications** folder.

## First launch

The app is not signed by Apple (it's a test version), so macOS blocks it the first time. Two ways to allow it:

**Without Terminal**

1. Open Bookend Photo from Applications. macOS says it can't check the developer: click **Done**.
2. Open **System Settings › Privacy & Security**, scroll to the bottom and click **Open Anyway** next to Bookend Photo.
3. Confirm with your password. From then on it opens normally.

**With Terminal (quicker)**

Before opening the `.dmg` file, type in Terminal (change the name if the version differs):

```
xattr -c ~/Downloads/Bookend-Photo-2026.12.29.dmg
```

Then install as above: the app opens straight away, without a warning.

If you have already copied the app to Applications, type instead:

```
xattr -dr com.apple.quarantine "/Applications/Bookend Photo.app"
```

## Good to know

- The first time Bookend wants to control Photos or the Finder, macOS asks for permission: click **Allow**. It's for importing from and exporting to Apple Photos.
- The plugins (Helicon Focus, Zerene Stacker, Macro Studio, Photoshop layers, Hugin and Affinity panoramas) are in **Settings › Plugins › Load…**.
- Nothing else to install: all the tools are inside the app.
- For a new version, download it here and replace the old app in Applications: your settings and your photo database are kept.

Please report anything that doesn't work or isn't clear!

---

# Bookend Photo (français)

Application Mac pour photographes : import vérifié des cartes, tri, notes, étiquettes et mots-clés des photos, export et publication.

Ce dépôt ne contient que les versions de test à télécharger et la documentation. Bookend Photo est « vibe-codée » : écrite avec des outils de programmation par IA, dirigée et testée par un photographe.

**➜ [Télécharger la dernière version](https://github.com/nwinspeare/bookend-photo-releases/releases/latest)** (fichier `.dmg`)

**➜ [Lire la documentation](https://nwinspeare.github.io/bookend-photo-releases/bookend-documentation-fr.html)** (en français et en anglais)

Chaque version de test fonctionne 60 jours à partir de sa sortie ; les 7 derniers jours, l'app prévient au lancement. Il suffit alors de télécharger la nouvelle version ici.

Il faut un Mac avec une puce Apple (M1 ou plus récent) et macOS 11 ou plus récent. Les Mac Intel ne sont pas pris en charge.

## Installer

1. Ouvrez le fichier `Bookend-Photo-….dmg` téléchargé.
2. Faites glisser **Bookend Photo** dans le dossier **Applications**.

## Le premier lancement

L'app n'est pas signée par Apple (c'est une version de test), donc macOS la bloque la première fois. Deux façons de l'autoriser, au choix :

**Sans Terminal**

1. Ouvrez Bookend Photo depuis Applications. macOS dit qu'il ne peut pas vérifier le développeur : cliquez sur **Terminé**.
2. Ouvrez **Réglages Système › Confidentialité et sécurité**, descendez en bas de la page et cliquez sur **Ouvrir quand même** à côté de Bookend Photo.
3. Confirmez avec votre mot de passe. Ensuite l'app s'ouvre normalement.

**Avec le Terminal (plus rapide)**

Avant d'ouvrir le fichier `.dmg`, tapez dans le Terminal (en remplaçant le nom si la version est différente) :

```
xattr -c ~/Downloads/Bookend-Photo-2026.12.29.dmg
```

Puis installez comme ci-dessus : l'app s'ouvrira directement, sans avertissement.

Si vous avez déjà copié l'app dans Applications, tapez plutôt :

```
xattr -dr com.apple.quarantine "/Applications/Bookend Photo.app"
```

## Bon à savoir

- La première fois que Bookend veut piloter Photos ou le Finder, macOS demande la permission : cliquez sur **Autoriser**. Elle sert à importer depuis Apple Photos et à y exporter.
- Les plugins (Helicon Focus, Zerene Stacker, Macro Studio, calques Photoshop, panoramas Hugin et Affinity) se trouvent dans **Réglages › Plugins › Charger…**.
- Rien d'autre à installer : tous les outils sont inclus dans l'app.
- Pour une nouvelle version, téléchargez-la ici et remplacez l'ancienne app dans Applications : vos réglages et votre base de photos sont conservés.

Merci de signaler ce qui ne marche pas ou ce qui n'est pas clair !
