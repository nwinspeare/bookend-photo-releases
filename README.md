# Bookend Photo

*Français plus bas.*

## The idea

Bookend Photo takes care of everything **before** and **after** the raw editor, and leaves the editing itself to the editor you prefer (DxO PhotoLab, Lightroom, Capture One…).

**Before:** ingesting, culling, sorting, keywording.

**The raw editor exists only to return a MASTER BITMAP.** When it comes back, Bookend notices it on its own: it gets the "new edit" colour label and goes into the "To export" collection, which empties itself once the photo is exported.

**After:** the master bitmap is exported to drives and social media, archived, or re-edited in other photo apps. Extensive search (collections, smart collections and AI search) finds any photo in a large library.

**Nothing is locked in.** Raw files are never modified, and metadata goes into standard XMP sidecars that Lightroom, DxO and others read. Your folders on disk stay the reference: there is no closed catalogue to import into.

And also:

- **Safe ingest:** every copy is checked byte for byte against the card before it counts.
- **Everything stays on your Mac:** AI search, species identification and face recognition run locally; no photo is sent anywhere.
- **Masters made from several photos:** plugins send photos to focus-stacking or panorama software and bring the result back as a master, like an edit.
- **Compact archiving:** TIFF masters can be converted to JPEG XL with no loss, often at half the size or less.
- **Keywording help:** species identification and face naming fill in keywords for you, and a History window records every file Bookend touched.

## About this repository

This repository only holds the test versions to download and the documentation. Bookend Photo is vibe-coded: written with AI coding tools, directed and tested by a photographer.

**➜ [Download the latest version](https://github.com/nwinspeare/bookend-photo-releases/releases/latest)** (`.dmg` file for Mac, `.exe` for Windows)

**➜ [Read the documentation](https://nwinspeare.github.io/bookend-photo-releases/)** (English and French)

Each test version works for 60 days after it is released. In the last 7 days the app warns you at launch; just download the new version here.

On a Mac you need an Apple chip (M1 or later) and macOS 11 or later; Intel Macs are not supported. On Windows you need Windows 10 or 11, 64-bit.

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
xattr -c ~/Downloads/Bookend-Photo-2027.1.2g.dmg
```

Then install as above: the app opens straight away, without a warning.

If you have already copied the app to Applications, type instead:

```
xattr -dr com.apple.quarantine "/Applications/Bookend Photo.app"
```

## Windows (first test version)

1. Download `Bookend-Photo-….exe` and open it.
2. Windows may say "Windows protected your PC", as the installer is not signed (it's a test version): click **More info**, then **Run anyway**.
3. Follow the installer. Bookend Photo is then in the Start menu.

On Windows, shortcuts use **Ctrl** where the Mac uses **⌘**, and **Delete** sends photos to the Recycle Bin. Import from and export to Apple Photos are Mac only. AI search and species identification work, more slowly than on a Mac. Keys and passwords are kept in the Windows Credential Manager.

## Good to know

- The first time Bookend wants to control Photos or the Finder, macOS asks for permission: click **Allow**. It's for importing from and exporting to Apple Photos.
- The plugins (Helicon Focus, Zerene Stacker, Macro Studio, Photoshop layers, Hugin and Affinity panoramas) are in **Settings › Plugins › Load…**.
- Nothing else to install: all the tools are inside the app.
- For a new version, download it here and replace the old app in Applications: your settings and your photo database are kept.

Please report anything that doesn't work or isn't clear!

---

# Bookend Photo (français)

## Le principe

Bookend Photo s'occupe de tout ce qui se passe **avant** et **après** le dérawtiseur, et laisse la retouche elle-même au logiciel de votre choix (DxO PhotoLab, Lightroom, Capture One…).

**Avant :** l'import, le tri, la sélection, les mots-clés.

**Le dérawtiseur n'existe que pour rendre un BITMAP MAÎTRE.** Quand il revient, Bookend le repère tout seul : il reçoit l'étiquette couleur des nouvelles retouches et entre dans la collection « À exporter », qui se vide d'elle-même une fois la photo exportée.

**Après :** le bitmap maître est exporté vers des disques et les réseaux sociaux, archivé, ou retouché à nouveau dans d'autres applications photo. Une recherche poussée (collections, collections intelligentes et recherche par IA) retrouve n'importe quelle photo dans une grande photothèque.

**Rien n'est enfermé.** Les fichiers RAW ne sont jamais modifiés, et les métadonnées vont dans des fichiers XMP standard, que Lightroom, DxO et d'autres lisent. Vos dossiers sur le disque restent la référence : pas de catalogue fermé dans lequel tout importer.

Et aussi :

- **Import sûr :** chaque copie est comparée octet par octet à la carte avant de compter.
- **Tout reste sur votre Mac :** la recherche par IA, l'identification des espèces et la reconnaissance des visages tournent en local ; aucune photo n'est envoyée nulle part.
- **Des bitmaps maîtres faits de plusieurs photos :** les plugins envoient les photos à un logiciel d'empilement de mise au point ou de panorama et ramènent le résultat comme un bitmap maître, comme une retouche.
- **Archivage compact :** les TIFF maîtres peuvent être convertis en JPEG XL sans aucune perte, souvent deux fois plus petits ou moins.
- **Aide aux mots-clés :** l'identification des espèces et le nommage des visages remplissent les mots-clés pour vous, et une fenêtre Historique garde la trace de chaque fichier que Bookend a touché.

## À propos de ce dépôt

Ce dépôt ne contient que les versions de test à télécharger et la documentation. Bookend Photo est « vibe-codée » : écrite avec des outils de programmation par IA, dirigée et testée par un photographe.

**➜ [Télécharger la dernière version](https://github.com/nwinspeare/bookend-photo-releases/releases/latest)** (fichier `.dmg` pour Mac, `.exe` pour Windows)

**➜ [Lire la documentation](https://nwinspeare.github.io/bookend-photo-releases/bookend-documentation-fr.html)** (en français et en anglais)

Chaque version de test fonctionne 60 jours à partir de sa sortie ; les 7 derniers jours, l'app prévient au lancement. Il suffit alors de télécharger la nouvelle version ici.

Sur Mac, il faut une puce Apple (M1 ou plus récent) et macOS 11 ou plus récent ; les Mac Intel ne sont pas pris en charge. Sous Windows, il faut Windows 10 ou 11 en 64 bits.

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
xattr -c ~/Downloads/Bookend-Photo-2027.1.2g.dmg
```

Puis installez comme ci-dessus : l'app s'ouvrira directement, sans avertissement.

Si vous avez déjà copié l'app dans Applications, tapez plutôt :

```
xattr -dr com.apple.quarantine "/Applications/Bookend Photo.app"
```

## Windows (première version de test)

1. Téléchargez `Bookend-Photo-….exe` et ouvrez-le.
2. Windows peut afficher « Windows a protégé votre ordinateur », car l'installateur n'est pas signé (c'est une version de test) : cliquez sur **Informations complémentaires**, puis **Exécuter quand même**.
3. Suivez l'installateur. Bookend Photo se trouve ensuite dans le menu Démarrer.

Sous Windows, les raccourcis utilisent **Ctrl** là où le Mac utilise **⌘**, et **Suppr** envoie les photos à la Corbeille. L'import depuis Apple Photos et l'export vers Photos n'existent que sur Mac. La recherche par IA et l'identification des espèces fonctionnent, plus lentement que sur Mac. Les clés et mots de passe sont gardés dans le Gestionnaire d'identification de Windows.

## Bon à savoir

- La première fois que Bookend veut piloter Photos ou le Finder, macOS demande la permission : cliquez sur **Autoriser**. Elle sert à importer depuis Apple Photos et à y exporter.
- Les plugins (Helicon Focus, Zerene Stacker, Macro Studio, calques Photoshop, panoramas Hugin et Affinity) se trouvent dans **Réglages › Plugins › Charger…**.
- Rien d'autre à installer : tous les outils sont inclus dans l'app.
- Pour une nouvelle version, téléchargez-la ici et remplacez l'ancienne app dans Applications : vos réglages et votre base de photos sont conservés.

Merci de signaler ce qui ne marche pas ou ce qui n'est pas clair !
