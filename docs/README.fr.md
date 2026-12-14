<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Icône de l’app"></p>

<h1 align="center">Encodeur/Décodeur pour le web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/fr/services/encoder-decoder/">Site web</a> · <a href="https://hobbyworker.me/fr/projects/encoder-decoder/">Blog</a> · <a href="mailto:support@hobbyworker.me">Contact</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <b>Français</b> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Un composant web qui encode un texte ou un fichier avec de nombreux encodages à la fois — Base64, Base64URL,
hexadécimal, encodage URL, entités HTML et chaîne JavaScript au départ, et n’importe lequel des 61 une fois
activé — et qui décode dans l’autre sens : collez une valeur encodée, et il trouve de quel encodage il s’agit et
affiche l’original. Une valeur encodée plusieurs fois est décodée couche par couche, chaque couche étant une
étape à laquelle on peut revenir. Tout se passe dans le navigateur : le texte, le fichier et les résultats ne
sont jamais envoyés nulle part.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Encodeur/Décodeur sur l’onglet Encoder avec une phrase saisie : ses résultats Base64, Base64URL, hexadécimal, encodage URL, entités HTML et chaîne JavaScript, chacun avec des boutons pour les options, la copie, le téléchargement et un nouvel encodage">
  </picture>
</p>

| Groupe                 | Encodages                                                                                                                                                                                                                                                                                      |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Base64 et apparentés   | Base64 · Base64URL · Base32 · Base32hex · Crockford Base32 · z-base-32 · Base45 · Base58 · Base58Check · Base36 · Base62 · Ascii85 · Z85 · Base85 (RFC 1924) · basE91 · Bech32 · Bech32m · uuencode · xxencode · Alphabet personnalisé                                                         |
| Octets en nombres      | Hexadécimal · Dump hexadécimal · Binaire · Octal · Octets en décimal · Points de code Unicode · Points de code en décimal                                                                                                                                                                      |
| URL et Web             | Encodage URL · Encodage URL (URL entière) · Encodage URL (tous les caractères) · Encodage de formulaire · Chaîne de requête · Entités HTML · Échappement XML · Punycode · Nom de domaine internationalisé · Data URI · Authentification HTTP Basic · Paramètre d’en-tête HTTP · Paramètre MIME |
| Échappement de chaînes | Chaîne JSON · Chaîne JavaScript · Chaîne Python · Bytes Python · Chaîne Java et C# · Java .properties · Chaîne C · Échappement CSS · Échappement %u · Expression régulière · Guillemets shell · Chaîne SQL · Champ CSV                                                                         |
| E-mail                 | Quoted-Printable · Mot encodé MIME · UTF-7 · UTF-7 modifié IMAP                                                                                                                                                                                                                                |
| Compression            | gzip · zlib (deflate) · Deflate brut · Brotli                                                                                                                                                                                                                                                  |

- **Décoder** : collez une valeur et chaque encodage tente de la lire. Les lectures s’affichent de la meilleure
  à la moins bonne, la première portant la mention **Le plus probable** lorsque la valeur porte les marques de
  cet encodage et que ce qui en sort ressemble à quelque chose ; les lectures qui donnent le même résultat sont
  regroupées en une seule, et les lectures peu probables, les encodages qui n’ont rien changé et ceux qui n’ont
  pas pu lire la valeur — avec ce qui n’allait pas — sont repliés.
- **Décoder toutes les couches** : une valeur encodée plusieurs fois (un texte en encodage URL à l’intérieur
  d’un Base64, par exemple) est décodée jusqu’au bout dès qu’elle est saisie, jusqu’à 8 couches. Chaque couche
  est une étape ; cliquez sur une étape pour voir son résultat, et allez et venez de l’une à l’autre. Lorsque
  l’interrupteur est désactivé, une seule couche est décodée à la fois.
- **Étapes** : n’importe quel résultat peut servir d’entrée suivante, pour encoder ou pour décoder ; un
  enchaînement tel que gzip, puis Base64, puis encodage URL se construit ainsi une étape à la fois.
- **Fichiers et octets** : à la place d’un texte, un fichier de 10 Mo au maximum peut être déposé, collé ou
  choisi. Ce qui sort d’un décodage n’est pas toujours du texte : les octets sont affichés avec leur taille,
  leurs premiers octets en hexadécimal et le type de fichier dont il s’agit, une image avec un aperçu, et ils
  sont téléchargés avec l’extension de ce type.
- **Jeux de caractères** : un encodage qui travaille sur des octets transforme d’abord le texte en octets, en
  UTF-8 ou dans n’importe lequel de 30 jeux de caractères (UTF-16, UTF-32, EUC-KR, Shift_JIS, GBK, Big5,
  windows-1252 et d’autres), avec un indicateur d’ordre des octets et des fins de ligne Windows sur demande. Les
  octets décodés sont lus comme du texte dans le même jeu de caractères.
- **Options** : la plupart des encodages ont les leurs — le remplissage et la longueur de ligne de Base64,
  l’alphabet de Base58, le séparateur et la casse de l’hexadécimal, les caractères auxquels touche un
  échappement, et ainsi de suite.
- **Guide** : un troisième onglet explique les encodages, à raison d’une page par famille — ses
  caractéristiques, un schéma que l’outil réalise lui-même à partir d’un échantillon, son fonctionnement, ses
  utilisations et les erreurs fréquentes.

<p align="center"><img src="../.github/decode.png" width="720" alt="L’onglet Décoder avec le réglage Décoder toutes les couches activé et une valeur Base64 collée : les étapes Entrée, Base64 et Encodage URL, puis le résultat de la dernière étape, la phrase de départ"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="L’onglet Guide ouvert sur Base64 : la liste des pages à gauche et, à droite, un tableau de caractéristiques — 64 caractères, 3 octets pour 4 caractères, RFC 4648 — au-dessus d’un schéma des octets et des bits d’un échantillon, regroupés par groupes de 6 bits, avec leurs caractères"></p>

Chaque encodage est écrit ici en TypeScript, sans bibliothèque, à partir de sa spécification ; il est testé avec
les valeurs de test de cette spécification et en décodant ce qu’il a encodé. Seules les compressions sont celles
du navigateur (`CompressionStream`), et les noms des entités HTML sont ceux de la table du HTML Standard.

L’outil est disponible en 22 langues — anglais, coréen, japonais, chinois (simplifié et traditionnel), allemand,
espagnol (Espagne et Amérique latine), français, italien, portugais (Portugal et Brésil), néerlandais, suédois,
polonais, russe, turc, arabe, hindi, thaï, indonésien et vietnamien — et suit la langue de la page où il est
placé. Pour les autres langues, il s’affiche en anglais. Ses couleurs suivent le réglage clair ou sombre de
l’appareil, ou celui de la page lorsqu’elle le lui transmet.

Le code source de ce dépôt est sous licence MIT. L’icône en haut de la page n’est présentée qu’à titre
d’illustration : elle n’est pas couverte par la licence MIT mais par la licence CC BY-SA 4.0
([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), et n’est pas incluse dans les compilations issues
de ce dépôt.

## Essayer

L’Encodeur/Décodeur est en ligne sur [hobbyworker.me](https://hobbyworker.me/fr/services/encoder-decoder/), dans
les 22 langues.

## Prérequis

- Un navigateur récent : Chrome ou Edge 117 ou version ultérieure, Safari 16.4 ou version ultérieure,
  Firefox 114 ou version ultérieure.
- Brotli nécessite un navigateur dont `CompressionStream` le prend en charge — Firefox 147 et Safari 18.4 au
  moment où ces lignes sont écrites, mais ni Chrome ni Edge. Les trois autres compressions fonctionnent dans
  tous les navigateurs ci-dessus.
- Aucun serveur n’est contacté : l’outil n’émet aucune requête en dehors du chargement de ses propres fichiers.
  Une Content Security Policy doit autoriser ces fichiers (`script-src 'self'`), le worker (`worker-src 'self'`,
  ou `script-src` lorsque `worker-src` n’est pas défini), les styles que l’élément place dans son propre shadow
  root (`style-src 'unsafe-inline'`) et, pour l’aperçu d’une image décodée, `img-src blob:`.

## Compilation

```sh
npm install
npm run dev     # la page de démonstration sur le port 5188, avec sélecteurs de langue, de thème et de largeur
npm test        # tests unitaires (Vitest)
npm run build   # dist/encoder-decoder.js, ses chunks et THIRD_PARTY_LICENSES.txt
```

La compilation et les tests ont été vérifiés avec Node.js 24.

`dist/encoder-decoder.js` est un module ES qui embarque Svelte et enregistre `<encoder-decoder>` à son
chargement. À côté de lui se trouvent ses chunks, chargés à la demande : le worker qui effectue les conversions
(`encoder-decoder-worker-….js`), le guide en anglais (`encoder-decoder-en-….js`) et, pour chaque autre langue,
ses textes et son guide (deux fichiers nommés `encoder-decoder-ko-….js`). Gardez-les dans un même dossier et
distribuez `THIRD_PARTY_LICENSES.txt` avec eux.

## Utilisation

1. **Encoder**, le premier onglet : saisissez ou collez un texte, et les valeurs encodées s’affichent au fil de
   la saisie, une ligne par encodage activé. Vous pouvez aussi déposer un fichier sur la zone de texte, en
   coller un ou appuyer sur **Choisir un fichier** : la zone de texte devient alors la carte du fichier, et
   **Retirer le fichier** la fait revenir. Un texte de plus de 50 000 caractères est trop long pour être
   affiché : la zone de texte devient une carte indiquant sa taille, la conversion porte quand même sur tout le
   texte, et **Effacer le texte** fait revenir la zone vide.
2. **Choisir les encodages** ouvre la liste des 61, répartis dans les six groupes ci-dessus ; chacun a un bouton
   qui ouvre sa page dans le guide, et **Rétablir les valeurs par défaut** réactive les six encodages de départ.
   La dernière ligne des résultats, **Activer d’autres encodages**, ouvre la même liste. Les encodages activés
   sont mémorisés sur l’appareil.
3. Chaque résultat a ses boutons : **Options** pour les réglages propres à l’encodage, un bouton de copie, un
   bouton de téléchargement et **Encoder à nouveau ce résultat**, qui prend le résultat comme entrée d’une étape
   suivante. **Tout copier** copie tous les résultats affichés, un par ligne (`Base64: …`). Un résultat de plus
   de 20 000 caractères n’affiche que son début ; la copie et le téléchargement le donnent en entier.
4. **Jeu de caractères** indique comment le texte devient des octets avant un encodage qui travaille sur des
   octets — UTF-8 au départ. **Indicateur d’ordre des octets (BOM)** écrit l’indicateur du jeu de caractères
   avant le texte, et **Fins de ligne Windows (CRLF)** encode les sauts de ligne sous la forme CR LF. Un
   caractère que le jeu de caractères ne peut pas représenter est indiqué dans le résultat au lieu d’être
   remplacé.
5. Lorsque le texte de l’onglet Encoder semble déjà encodé, une ligne indique à quel encodage il ressemble, avec
   **Décoder**.
6. **Décoder**, le deuxième onglet : collez une valeur encodée ou déposez un fichier. Les lectures s’affichent
   de la meilleure à la moins bonne, la première portant la mention **Le plus probable** ;
   **Résultats peu probables**, **Encodages qui n’ont rien changé** et **Encodages qui n’ont pas pu la lire**
   ouvrent le reste, le dernier avec ce qui n’allait pas — un caractère que l’encodage n’utilise pas et sa
   position, une somme de contrôle qui ne correspond pas, un remplissage incorrect. **Jeu de caractères**
   indique comment les octets décodés sont lus comme du texte.
7. **Décoder toutes les couches** continue de décoder la lecture la plus probable jusqu’à ce qu’aucune ne soit
   la plus probable. Les étapes parcourues s’affichent sur une rangée — **Entrée**, puis chaque encodage — et un
   clic sur l’une d’elles affiche le résultat de cette étape. Lorsque l’interrupteur est désactivé,
   **Décoder à nouveau ce résultat**, sur une lecture, décode une couche de plus. Le bouton situé à côté de
   l’interrupteur explique ce qu’il fait.
8. Un résultat qui n’est pas du texte porte la mention **Pas du texte**, avec sa taille, ses premiers octets en
   hexadécimal et, lorsque les octets sont un type de fichier connu, ce type ; une image est accompagnée d’un
   aperçu. Le bouton de téléchargement enregistre les octets avec l’extension de ce type.
9. **Guide**, le troisième onglet, liste les familles d’encodages et explique celle qui est choisie dans la
   liste ; **Ce qu’est l’encodage** vient en premier. Dans les autres onglets, le nom d’un résultat ouvre sa
   page, et **Afficher dans l’onglet Encoder**, sur une page, active cet encodage.

## Utilisation dans une page

```html
<script type="module" src="encoder-decoder.js"></script>
<encoder-decoder></encoder-decoder>
```

L’élément n’a aucun attribut qui lui soit propre.

- La langue est celle de l’attribut `lang` de l’élément ou de son ancêtre le plus proche — en général
  `<html lang>` — et change avec lui. La langue du navigateur n’est utilisée que si aucun élément n’en déclare
  une. Les langues sont `en` `ko` `ja` `zh-hans` `zh-hant` `id` `es` (Espagne) `es-419` (Amérique latine) `fr`
  `pt` (Portugal) `pt-br` (Brésil) `vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi` ; les étiquettes
  telles que `zh-TW` ou `pt-BR` sont ramenées à la langue correspondante. En arabe, l’outil est disposé de
  droite à gauche, tandis que les octets, les chiffres et le code restent de gauche à droite.
- Le mode clair ou sombre vient de la propriété CSS `color-scheme`, qui reprend par défaut le réglage de
  l’appareil. Pour suivre le mode sombre de la page, définissez cette propriété sur l’élément :
  `encoder-decoder { color-scheme: inherit; }` reprend celle de la page, ou
  `encoder-decoder { color-scheme: dark; }` tant que la page est sombre. Les navigateurs sans `light-dark()`
  (Chrome et Edge avant la version 123, Firefox avant la 120, Safari avant la 17.5) affichent les couleurs
  claires.
- L’élément occupe la largeur que lui donne son conteneur et se réorganise lorsqu’elle est étroite.
- `localStorage` conserve une seule entrée, `encoder-decoder:preferences` : les encodages activés, leurs
  options, le jeu de caractères, l’indicateur d’ordre des octets, la fin de ligne, lequel des onglets Encoder et
  Décoder a été utilisé en dernier, et le réglage Décoder toutes les couches. Le texte, le nom du fichier et les
  résultats ne sont jamais conservés.
- L’adresse de la page indique quel onglet est ouvert : `?tab=encode`, `?tab=decode`, ou `?tab=encodings` pour
  le guide, avec `&encoding=base64` pour la page d’un encodage, ce qui permet de faire un lien vers une page du
  guide. Sans `tab`, c’est l’onglet utilisé en dernier qui s’ouvre. L’élément écrit ces deux paramètres avec
  `history.replaceState` et laisse tous les autres tels quels. Ce qui est saisi ou collé n’est jamais placé dans
  l’adresse.
- Ce que fait l’utilisateur est émis sous la forme d’un événement `encoder-decoder` qui remonte dans le DOM
  (bubbling) et franchit le shadow root (composed). Son `detail` contient des types et des nombres, jamais le
  texte, le nom d’un fichier, un résultat ou une valeur saisie dans une option :

  | `detail.type` | Émis                                                                                                                                                                                   | Autres champs                                                                                                                                                                                                                           |
  | ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `convert`     | lorsque des résultats sont affichés — pour un texte, une fois qu’il est resté inchangé pendant 1,5 seconde ; pour un fichier, aussitôt ; jamais deux fois de suite pour la même entrée | `direction` (`encode` `decode`), `method` (`text` `file`), `count` — nombre de résultats affichés, `steps` — nombre d’étapes parcourues auparavant, `top` — lors d’un décodage, l’identifiant de l’encodage le plus probable, ou `none` |
  | `copy`        | lorsqu’un résultat est copié                                                                                                                                                           | `direction`, `encoding` (un identifiant tel que `base64`, ou `all`, ou `step` pour le résultat d’une étape)                                                                                                                             |
  | `download`    | lorsqu’un résultat est enregistré dans un fichier                                                                                                                                      | `direction`, `encoding`                                                                                                                                                                                                                 |
  | `continue`    | lorsqu’un résultat est pris comme entrée de l’étape suivante                                                                                                                           | `direction`, `encoding`, `steps` — nombre d’étapes ensuite                                                                                                                                                                              |
  | `direction`   | lorsque l’onglet Encoder ou l’onglet Décoder est choisi                                                                                                                                | `direction`                                                                                                                                                                                                                             |
  | `hint`        | lorsqu’un texte de l’onglet Encoder qui semblait encodé est décodé à la place                                                                                                          | `encoding`                                                                                                                                                                                                                              |
  | `encoding`    | lorsqu’un encodage est activé ou désactivé                                                                                                                                             | `encoding`, `action` (`on` `off`), `count` — nombre d’encodages activés ensuite                                                                                                                                                         |
  | `option`      | lorsqu’une option d’un encodage est modifiée                                                                                                                                           | `encoding`, `option`, `value` — le choix effectué, `true` ou `false` pour un interrupteur, et `text` pour une option que l’on saisit                                                                                                    |
  | `explain`     | lorsqu’une page du guide est ouverte                                                                                                                                                   | `encoding` (un identifiant, ou `none` pour la page sur les encodages en général), `placement` (`tab` `list` `row` `picker`)                                                                                                             |
  | `setting`     | lorsqu’un réglage est modifié                                                                                                                                                          | `setting` (`charset` `bom` `line_ending` `unwrap`), `value` — l’identifiant du jeu de caractères, `true` ou `false`, ou `lf` ou `crlf`                                                                                                  |

  `EVENT`, `TAG` et le type `CoderEvent` sont exportés.

En compilant sa propre variante, on peut ajouter deux parties à l’outil. `buttonRowItem()` fournit un composant
Svelte affiché au bout de la rangée située sous la zone de texte, et `footer()` un composant affiché tout en
bas ; chacun reçoit la langue affichée (`{ language }`) et prend place dans le shadow root de l’outil, avec ses
couleurs :

```ts
import { defineEncoderDecoder, EncoderDecoderElement } from "./src/app/index.ts";
import Footer from "./Footer.svelte";

class MyEncoderDecoder extends EncoderDecoderElement {
  protected footer() {
    return Footer;
  }
}
defineEncoderDecoder("encoder-decoder", MyEncoderDecoder);
```

`src/app/index.ts` n’enregistre rien ; la sous-classe peut donc prendre le nom `encoder-decoder`. Le code source
utilise les alias de chemin définis dans `vite.config.ts` (`$domain`, `$data`, `$presentation`, `$ui`) ; toute
variante qui le compile a besoin des mêmes alias.

## Structure

```
src/
├── domain/         les encodages et leurs options, la façon dont chacun encode et décode (codecs/), les jeux de caractères, la recherche de l’encodage d’une valeur collée, la reconnaissance du type d’un fichier (sans entrées-sorties)
├── data/           le Web Worker qui effectue les conversions, la compression et les décodeurs de texte du navigateur, les fichiers, localStorage, le presse-papiers, l’adresse et la langue de la page
├── presentation/   ce que l’interface affiche : les résultats et leurs états, les étapes, les onglets, les pages et les schémas du guide, les événements, la langue
├── ui/             l’interface (Svelte), ses textes en 22 langues (words/), le guide en 22 langues (explain/), les schémas
└── app/            l’élément <encoder-decoder> — index.ts est l’API publique et n’enregistre rien, main.ts est le point d’entrée du bundle
tests/              Vitest — les valeurs de test des spécifications pour chaque encodage, l’encodage suivi du décodage, les jeux de caractères, la recherche de l’encodage, les textes et le guide
scripts/            la vérification que chaque import pointe vers l’intérieur : ui → presentation → domain ← data
licenses/           la mention relative aux noms d’entités du HTML Standard et la licence de l’icône en haut de la page (CC BY-SA 4.0)
docs/               ces README
index.html          la page de démonstration
```

Seuls `ui` et `app` importent Svelte ; `npm run check` s’en assure. Les textes et le guide de chaque langue ont
les mêmes clés et les mêmes espaces réservés que l’anglais, et chaque guide traduit conserve les nombres, le
code et les résultats du guide anglais ; le vérificateur de types et les tests s’en assurent aussi.

## Limites

- Ce sont des encodages, pas du chiffrement : n’importe qui peut les décoder. Les hachages, les signatures et
  les algorithmes de chiffrement ne sont pas proposés, pas plus que les JSON Web Tokens — les parties d’un jeton
  peuvent être décodées en Base64URL, mais rien n’est vérifié.
- Un fichier de plus de 10 Mo ne peut pas être ouvert, et un seul fichier est lu à la fois.
- Trouver l’encodage d’une valeur collée est une question d’appréciation : de nombreuses valeurs se lisent dans
  plusieurs encodages (`deadbeef` est aussi bien de l’hexadécimal que du Base64) ; les lectures sont donc
  classées et affichées ensemble, sans qu’aucune soit donnée pour certaine.
- Le réglage Décoder toutes les couches ne suit qu’une lecture qui est la plus probable, et s’arrête après
  8 couches.
- Un texte décodé avec le mauvais jeu de caractères puis enregistré ainsi n’est pas réparé ; il faut choisir le
  jeu de caractères.
- Brotli dépend du navigateur, comme indiqué plus haut. Zstandard et les autres compressions ne sont pas
  proposés.
- Les anciens jeux de caractères sont ceux de l’Encoding Standard du WHATWG ; un caractère que l’un d’eux ne
  peut pas représenter provoque un échec au lieu d’être remplacé.

## Licence

MIT — voir [LICENSE](../LICENSE). Les licences de Svelte et des noms d’entités du HTML Standard (CC BY 4.0) se
trouvent dans `THIRD_PARTY_LICENSES.txt`, écrit lors de la compilation ; la mention relative à ces derniers
figure aussi dans [`licenses/whatwg-html.txt`](../licenses/whatwg-html.txt).
L’icône en haut de la page : CC BY-SA 4.0 — voir [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
