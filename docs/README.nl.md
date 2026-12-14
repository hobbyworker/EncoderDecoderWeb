<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="App-symbool"></p>

<h1 align="center">Encoder/decoder voor het web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/nl/services/encoder-decoder/">Website</a> · <a href="https://hobbyworker.me/nl/projects/encoder-decoder/">Blog</a> · <a href="mailto:support@hobbyworker.me">Contact</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <b>Nederlands</b> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Een webcomponent die een tekst of een bestand met veel coderingen tegelijk codeert – om te beginnen met Base64,
Base64URL, hexadecimaal, URL-codering, HTML-entiteiten en JavaScript-string, en met elk van de 61 zodra die is
aangezet – en ook de andere kant op decodeert: plak een gecodeerde waarde, en de component achterhaalt welke
codering het is en toont het origineel. Een waarde die meerdere keren is gecodeerd, wordt laag voor laag
gedecodeerd, en elke laag is een stap waar je naar terug kunt gaan. Alles gebeurt in de browser: de tekst, het
bestand en de resultaten worden nooit ergens naartoe gestuurd.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Encoder/decoder op het tabblad ‘Coderen’ met een ingetypte zin: de resultaten voor Base64, Base64URL, hexadecimaal, URL-codering, HTML-entiteiten en JavaScript-string, elk met knoppen voor opties, kopiëren, downloaden en opnieuw coderen">
  </picture>
</p>

| Groep               | Coderingen                                                                                                                                                                                                                                                       |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Base64 en verwanten | Base64 · Base64URL · Base32 · Base32hex · Crockford Base32 · z-base-32 · Base45 · Base58 · Base58Check · Base36 · Base62 · Ascii85 · Z85 · Base85 (RFC 1924) · basE91 · Bech32 · Bech32m · uuencode · xxencode · Eigen alfabet                                   |
| Bytes als getallen  | Hexadecimaal · Hexdump · Binair · Octaal · Decimale bytes · Unicode-codepunten · Codepunten in decimaal                                                                                                                                                          |
| URL's en het web    | URL-codering · URL-codering (hele URL) · URL-codering (elk teken) · Formuliercodering · Querystring · HTML-entiteiten · XML-escapes · Punycode · Geïnternationaliseerde domeinnaam · Data-URI · HTTP Basic-authenticatie · HTTP-headerparameter · MIME-parameter |
| Escapereeksen       | JSON-string · JavaScript-string · Python-string · Python-bytes · Java- en C#-string · Java .properties · C-string · CSS-escapes · %u-escapes · Reguliere expressie · Shell-quoting · SQL-string · CSV-veld                                                       |
| E-mail              | Quoted-Printable · MIME-encoded-word · UTF-7 · Aangepaste UTF-7 (IMAP)                                                                                                                                                                                           |
| Compressie          | gzip · zlib (deflate) · Raw deflate · Brotli                                                                                                                                                                                                                     |

- **Decoderen** – plak een waarde, en elke codering probeert die te lezen. De lezingen staan op volgorde, de
  beste eerst, en de eerste krijgt het label **Meest waarschijnlijk** wanneer de waarde de kenmerken van die
  codering heeft en wat eruit komt op zinvolle inhoud lijkt; lezingen die hetzelfde resultaat geven, worden als
  één lezing getoond, en de onwaarschijnlijke lezingen, de coderingen die niets veranderden en de coderingen die
  de waarde niet konden lezen – met wat er misging – zijn ingeklapt.
- **Decodeer alle lagen** – een waarde die meerdere keren is gecodeerd (bijvoorbeeld een URL-gecodeerde tekst in
  Base64) wordt meteen bij het invoeren tot het einde gedecodeerd, tot 8 lagen. Elke laag is een stap; druk op
  een stap om het resultaat ervan te zien, en ga zo heen en weer. Staat de schakelaar uit, dan wordt er één laag
  tegelijk gedecodeerd.
- **Stappen** – elk resultaat kan als volgende invoer worden genomen, om te coderen of te decoderen, zodat een
  keten als gzip, dan Base64, dan URL-codering stap voor stap wordt opgebouwd.
- **Bestanden en bytes** – in plaats van een tekst kun je een bestand van maximaal 10 MB slepen, plakken of
  kiezen. Wat er uit het decoderen komt, is niet altijd tekst: bytes worden getoond met hun grootte, hun eerste
  bytes in hexadecimaal en het soort bestand dat ze zijn, een afbeelding met een voorbeeld, en ze worden
  gedownload met de extensie van dat soort.
- **Tekensets** – een codering die met bytes werkt, zet de tekst eerst om in bytes, in UTF-8 of een van 30
  tekensets (UTF-16, UTF-32, EUC-KR, Shift_JIS, GBK, Big5, windows-1252 en andere), desgewenst met een
  bytevolgordemarkering en Windows-regeleinden. Gedecodeerde bytes worden in dezelfde tekenset als tekst
  gelezen.
- **Opties** – de meeste coderingen hebben eigen opties: de opvulling en de regellengte van Base64, het alfabet
  van Base58, het scheidingsteken en het hoofdlettergebruik van hexadecimaal, welke tekens een escape raakt,
  enzovoort.
- **Uitleg** – een derde tabblad legt de coderingen uit, met een pagina voor elke familie: de kenmerken ervan,
  een tekening die de tool zelf van een voorbeeld maakt, hoe ze werkt, waar ze wordt gebruikt en wat er
  gemakkelijk misgaat.

<p align="center"><img src="../.github/decode.png" width="720" alt="Het tabblad ‘Decoderen’ met ‘Decodeer alle lagen’ aan en een geplakte Base64-waarde: de stappen Invoer, Base64 en URL-codering, en het resultaat van de laatste stap, de zin waarmee het begon"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="Het tabblad ‘Uitleg’, geopend op Base64: links de lijst met pagina's, en rechts een tabel met kenmerken – 64 tekens, 3 bytes naar 4 tekens, RFC 4648 – boven een tekening van de bytes en bits van een voorbeeld, opnieuw gegroepeerd in groepen van 6 bits, met hun tekens"></p>

Elke codering is hier in TypeScript geschreven, zonder bibliotheek, aan de hand van de specificatie, en wordt
getest met de testwaarden uit de specificatie zelf en door te decoderen wat ze heeft gecodeerd. Alleen de
compressies zijn van de browser (`CompressionStream`), en de namen van de HTML-entiteiten komen uit de tabel van
de HTML Standard.

De tool is beschikbaar in 22 talen – Engels, Koreaans, Japans, Chinees (vereenvoudigd en traditioneel), Duits,
Spaans (Spanje en Latijns-Amerika), Frans, Italiaans, Portugees (Portugal en Brazilië), Nederlands, Zweeds,
Pools, Russisch, Turks, Arabisch, Hindi, Thai, Indonesisch en Vietnamees – en volgt de taal van de pagina waarin
hij staat. Voor andere talen wordt Engels gebruikt. De kleuren volgen de instelling van het apparaat voor licht
of donker, of die van de pagina zelf wanneer de pagina die doorgeeft.

De broncode in deze repository valt onder de MIT-licentie. Het pictogram bovenaan staat er ter illustratie: het
valt niet onder de MIT-licentie maar onder CC BY-SA 4.0
([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), en het zit niet in builds uit deze repository.

## Uitproberen

Encoder/decoder draait op [hobbyworker.me](https://hobbyworker.me/nl/services/encoder-decoder/), in alle 22
talen.

## Vereisten

- Een recente browser: Chrome of Edge 117 of nieuwer, Safari 16.4 of nieuwer, Firefox 114 of nieuwer.
- Brotli heeft een browser nodig waarvan `CompressionStream` het ondersteunt – op het moment van schrijven
  Firefox 147 en Safari 18.4, niet Chrome of Edge. De andere drie compressies werken in elke browser hierboven.
- Er wordt nergens verbinding mee gemaakt: de tool doet geen verzoeken, behalve om de eigen bestanden te laden.
  Een Content Security Policy moet die bestanden toestaan (`script-src 'self'`), en ook de worker
  (`worker-src 'self'`, of `script-src` waar `worker-src` niet is ingesteld), de stijlen die het element in zijn
  eigen shadow root zet (`style-src 'unsafe-inline'`) en, voor het voorbeeld van een gedecodeerde afbeelding,
  `img-src blob:`.

## Bouwen

```sh
npm install
npm run dev     # de demopagina op poort 5188, met schakelaars voor taal, thema en breedte
npm test        # unittests (Vitest)
npm run build   # dist/encoder-decoder.js, de bijbehorende chunks en THIRD_PARTY_LICENSES.txt
```

Bouwen en testen zijn gecontroleerd met Node.js 24.

`dist/encoder-decoder.js` is een ES-module die Svelte bevat en bij het laden `<encoder-decoder>` registreert.
Ernaast staan de bijbehorende chunks, die worden geladen wanneer ze nodig zijn: de worker die het omzetten doet
(`encoder-decoder-worker-….js`), de uitleg in het Engels (`encoder-decoder-en-….js`), en voor elke andere taal
de teksten en de uitleg (twee bestanden met de naam `encoder-decoder-ko-….js`). Houd ze bij elkaar in één map en
lever `THIRD_PARTY_LICENSES.txt` mee.

## Gebruik

1. **Coderen**, het eerste tabblad: typ of plak een tekst, en de gecodeerde waarden verschijnen terwijl je typt,
   één regel voor elke codering die aanstaat. Of sleep een bestand naar het tekstvak, plak er een, of druk op
   **Kies een bestand**: het tekstvak verandert in de kaart van het bestand, en **Verwijder het bestand** brengt
   het tekstvak terug. Een tekst van meer dan 50.000 tekens is te lang om te tonen: het tekstvak wordt een kaart
   met de grootte ervan, de hele tekst wordt toch omgezet, en **Wis de tekst** brengt het lege tekstvak terug.
2. **Kies coderingen** opent de lijst van alle 61, in de zes groepen hierboven; elke codering heeft een knop die
   de bijbehorende pagina in de uitleg opent, en **Herstel standaardwaarden** zet de eerste zes weer aan. De
   laatste regel van de resultaten, **Andere coderingen aanzetten**, opent dezelfde lijst. De aangezette
   coderingen worden op het apparaat onthouden.
3. Elk resultaat heeft knoppen: **Opties** voor de eigen instellingen van de codering, een kopieerknop, een
   downloadknop, en **Codeer dit resultaat opnieuw**, waarmee het resultaat de invoer van een volgende stap
   wordt. **Kopieer alles** kopieert alle getoonde resultaten, één per regel (`Base64: …`). Van een resultaat
   van meer dan 20.000 tekens wordt het begin getoond; bij kopiëren en downloaden krijg je alles.
4. **Tekenset** bepaalt hoe de tekst bytes wordt vóór een codering die met bytes werkt – in het begin UTF-8.
   **Bytevolgordemarkering (BOM)** zet de bytevolgordemarkering van de tekenset vóór de tekst, en
   **Windows-regeleinden (CRLF)** codeert de regeleinden als CR LF. Een teken dat de tekenset niet kan
   weergeven, wordt in het resultaat genoemd in plaats van te worden vervangen.
5. Wanneer de tekst op het tabblad ‘Coderen’ er al gecodeerd uitziet, zegt een regel op welke codering hij
   lijkt, met daarbij **Decodeer**.
6. **Decoderen**, het tweede tabblad: plak een gecodeerde waarde, of sleep een bestand naar het tekstvak. De
   lezingen verschijnen op volgorde, de beste eerst, en de eerste heeft het label **Meest waarschijnlijk**;
   **Onwaarschijnlijke lezingen**, **Coderingen die niets veranderden** en
   **Coderingen die de waarde niet konden lezen** openen de rest, de laatste met wat er misging – een teken dat
   niet in de codering voorkomt en waar het staat, een controlesom die niet klopt, opvulling die niet klopt.
   **Tekenset** bepaalt hoe de gedecodeerde bytes als tekst worden gelezen.
7. **Decodeer alle lagen** blijft de meest waarschijnlijke lezing decoderen tot er geen lezing meer het meest
   waarschijnlijk is. De genomen stappen staan op een rij – **Invoer**, dan elke codering – en een druk op een
   stap toont het resultaat van die stap. Staat de schakelaar uit, dan decodeert
   **Decodeer dit resultaat opnieuw** bij een lezing nog één laag. De knop naast de schakelaar zegt wat de
   schakelaar doet.
8. Bij een resultaat dat geen tekst is, staat **Geen tekst**, met de grootte, de eerste bytes in hexadecimaal
   en, als de bytes een bekend soort bestand zijn, welk soort; van een afbeelding is een voorbeeld te zien. De
   downloadknop slaat de bytes op met de extensie van dat soort.
9. **Uitleg**, het derde tabblad, toont de lijst met families van coderingen en legt de daarin gekozen familie
   uit; **Wat codering is** staat vooraan. Op de andere tabbladen opent de naam van een resultaat de
   bijbehorende pagina, en **Tonen op het tabblad ‘Coderen’** op een pagina zet die codering aan.

## Gebruik in een pagina

```html
<script type="module" src="encoder-decoder.js"></script>
<encoder-decoder></encoder-decoder>
```

Het element heeft geen eigen attributen.

- De taal is de `lang` van het element of van de dichtstbijzijnde voorouder – meestal `<html lang>` – en
  verandert mee. Alleen als geen enkel element een taal opgeeft, wordt de taal van de browser gebruikt. De talen
  zijn `en` `ko` `ja` `zh-hans` `zh-hant` `id` `es` (Spanje) `es-419` (Latijns-Amerika) `fr` `pt` (Portugal)
  `pt-br` (Brazilië) `vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; tags zoals `zh-TW` of `pt-BR`
  worden omgezet. In het Arabisch is de tool van rechts naar links opgemaakt, terwijl bytes, cijfers en code van
  links naar rechts blijven staan.
- Licht of donker komt van de CSS-eigenschap `color-scheme`, standaard de instelling van het apparaat. Om de
  donkere modus van de pagina te volgen, geef je het element een eigen waarde:
  `encoder-decoder { color-scheme: inherit; }` neemt die van de pagina over, of
  `encoder-decoder { color-scheme: dark; }` zolang de pagina donker is. Browsers zonder `light-dark()` (Chrome
  en Edge vóór 123, Firefox vóór 120, Safari vóór 17.5) tonen de lichte kleuren.
- Het element vult de breedte die zijn container biedt en herschikt zichzelf wanneer die smal is.
- `localStorage` bewaart één item, `encoder-decoder:preferences`: de aangezette coderingen, de opties ervan, de
  tekenset, de bytevolgordemarkering, het regeleinde, of het tabblad ‘Coderen’ of het tabblad ‘Decoderen’ het
  laatst is gebruikt, en ‘Decodeer alle lagen’. De tekst, de bestandsnaam en de resultaten worden nooit bewaard.
- Het adres van de pagina zegt welk tabblad open is: `?tab=encode`, `?tab=decode`, of `?tab=encodings` voor de
  uitleg, met `&encoding=base64` voor de pagina van één codering, zodat er naar een pagina van de uitleg kan
  worden gelinkt. Zonder `tab` opent het tabblad dat het laatst is gebruikt. Het element schrijft de twee
  parameters met `history.replaceState` en laat alle andere parameters zoals ze zijn. Wat wordt getypt of
  geplakt, komt nooit in het adres.
- Wat de gebruiker doet, gaat naar buiten als een `encoder-decoder`-event dat bubbelt en composed is. De
  `detail` daarvan bevat soorten en getallen, nooit de tekst, een bestandsnaam, een resultaat of een waarde die
  in een optie is getypt:

  | `detail.type` | Verzonden                                                                                                                                                                    | Andere velden                                                                                                                                                                                                |
  | ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
  | `convert`     | wanneer er resultaten worden getoond – bij een tekst zodra die 1,5 seconde hetzelfde is gebleven, bij een bestand meteen; nooit twee keer achter elkaar voor dezelfde invoer | `direction` (`encode` `decode`), `method` (`text` `file`), `count` – getoonde resultaten, `steps` – eerder genomen stappen, `top` – bij het decoderen de id van de meest waarschijnlijke codering, of `none` |
  | `copy`        | wanneer een resultaat wordt gekopieerd                                                                                                                                       | `direction`, `encoding` (een id zoals `base64`, of `all`, of `step` voor het resultaat van een stap)                                                                                                         |
  | `download`    | wanneer een resultaat als bestand wordt opgeslagen                                                                                                                           | `direction`, `encoding`                                                                                                                                                                                      |
  | `continue`    | wanneer een resultaat als invoer van de volgende stap wordt genomen                                                                                                          | `direction`, `encoding`, `steps` – stappen die er daarna zijn                                                                                                                                                |
  | `direction`   | wanneer het tabblad ‘Coderen’ of het tabblad ‘Decoderen’ wordt gekozen                                                                                                       | `direction`                                                                                                                                                                                                  |
  | `hint`        | wanneer een tekst op het tabblad ‘Coderen’ die er gecodeerd uitzag, in plaats daarvan wordt gedecodeerd                                                                      | `encoding`                                                                                                                                                                                                   |
  | `encoding`    | wanneer een codering wordt aan- of uitgezet                                                                                                                                  | `encoding`, `action` (`on` `off`), `count` – daarna aangezette coderingen                                                                                                                                    |
  | `option`      | wanneer een optie van een codering wordt gewijzigd                                                                                                                           | `encoding`, `option`, `value` – de gemaakte keuze, `true` of `false` bij een schakelaar, en `text` bij een optie die wordt getypt                                                                            |
  | `explain`     | wanneer een pagina van de uitleg wordt geopend                                                                                                                               | `encoding` (een id, of `none` voor de pagina over coderingen in het algemeen), `placement` (`tab` `list` `row` `picker`)                                                                                     |
  | `setting`     | wanneer een instelling wordt gewijzigd                                                                                                                                       | `setting` (`charset` `bom` `line_ending` `unwrap`), `value` – de id van de tekenset, `true` of `false`, of `lf` of `crlf`                                                                                    |

  `EVENT`, `TAG` en het type `CoderEvent` worden geëxporteerd.

Een eigen build kan twee onderdelen aan de tool toevoegen. `buttonRowItem()` geeft een Svelte-component die aan
het eind van de rij onder het tekstvak wordt getekend, en `footer()` een component die helemaal onderaan wordt
getekend; elk krijgt de getoonde taal mee (`{ language }`) en staat binnen de shadow root van de tool, in de
kleuren ervan:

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

`src/app/index.ts` registreert niets, zodat de subklasse de naam `encoder-decoder` kan aannemen. De broncode
gebruikt de padaliassen die in `vite.config.ts` zijn ingesteld (`$domain`, `$data`, `$presentation`, `$ui`); een
build die de broncode compileert, heeft dezelfde aliassen nodig.

## Structuur

```
src/
├── domain/         de coderingen en hun opties, hoe elke codering codeert en decodeert (codecs/), tekensets, het vinden van de codering van een geplakte waarde, het bepalen van het soort bestand (geen invoer of uitvoer)
├── data/           de Web Worker die het omzetten doet, de compressie en de tekstdecoders van de browser, bestanden, localStorage, het klembord, het adres en de taal van de pagina
├── presentation/   wat de interface tekent: de resultaten en hun toestanden, de stappen, de tabbladen, de pagina's en tekeningen van de uitleg, de events, de taal
├── ui/             de interface (Svelte), de teksten ervan in 22 talen (words/), de uitleg in 22 talen (explain/), de tekeningen
└── app/            het element <encoder-decoder> – index.ts is de publieke API en registreert niets, main.ts is het startpunt van de bundel
tests/              Vitest – de testwaarden uit de specificaties voor elke codering, coderen en weer decoderen, de tekensets, het vinden van de codering, de teksten en de uitleg
scripts/            de controle dat elke import naar binnen wijst: ui → presentation → domain ← data
licenses/           de vermelding bij de entiteitsnamen van de HTML Standard en de licentie van het pictogram bovenaan (CC BY-SA 4.0)
docs/               deze README's
index.html          de demopagina
```

Alleen `ui` en `app` importeren Svelte; `npm run check` controleert dat. De teksten en de uitleg van elke taal
hebben dezelfde sleutels en placeholders als het Engels, en elke vertaalde uitleg behoudt de getallen, de code
en de resultaten van de Engelse; ook dat controleren de typechecker en de tests.

## Beperkingen

- Dit zijn coderingen, geen versleuteling: iedereen kan ze decoderen. Hashes, handtekeningen en
  versleutelingsmethoden zitten er niet in, en JSON Web Tokens evenmin – de delen van een token kunnen als
  Base64URL worden gedecodeerd, maar er wordt niets geverifieerd.
- Een bestand van meer dan 10 MB kan niet worden geopend, en er wordt één bestand tegelijk gelezen.
- De codering van een geplakte waarde vinden is een inschatting: veel waarden zijn in meerdere coderingen te
  lezen (`deadbeef` is zowel hexadecimaal als Base64), dus worden de lezingen gerangschikt en samen getoond in
  plaats van dat er één als de juiste wordt aangewezen.
- ‘Decodeer alle lagen’ volgt alleen een lezing die het meest waarschijnlijk is, en stopt na 8 lagen.
- Een tekst die in de verkeerde tekenset is gedecodeerd en zo is opgeslagen, wordt niet hersteld; de tekenset
  moet worden gekozen.
- Brotli hangt af van de browser, zoals hierboven. Zstandard en andere compressies worden niet aangeboden.
- De oudere tekensets zijn die van de WHATWG Encoding Standard; een teken dat een van die tekensets niet kan
  weergeven, geeft een fout in plaats van te worden vervangen.

## Licentie

MIT – zie [LICENSE](../LICENSE). De licenties van Svelte en van de entiteitsnamen van de HTML Standard
(CC BY 4.0) staan in `THIRD_PARTY_LICENSES.txt`, dat door de build wordt geschreven; de vermelding bij die
laatste staat ook in [`licenses/whatwg-html.txt`](../licenses/whatwg-html.txt).
Het pictogram bovenaan: CC BY-SA 4.0 – zie [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
