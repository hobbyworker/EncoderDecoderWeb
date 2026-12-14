<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Appsymbol"></p>

<h1 align="center">Kodare/avkodare för webben</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/sv/services/encoder-decoder/">Webbplats</a> · <a href="https://hobbyworker.me/sv/projects/encoder-decoder/">Blogg</a> · <a href="mailto:support@hobbyworker.me">Kontakt</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <b>Svenska</b> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

En webbkomponent som kodar en text eller en fil med många kodningar på en gång – Base64, Base64URL,
hexadecimalt, URL-kodning, HTML-entiteter och JavaScript-sträng till att börja med, och vilken som helst av 61
när den har slagits på – och avkodar åt andra hållet: klistra in ett kodat värde, så tar den reda på vilken
kodning det är och visar originalet. Ett värde som har kodats flera gånger avkodas lager för lager, och varje
lager är ett steg som det går att gå tillbaka till. Allt sker i webbläsaren: texten, filen och resultaten
skickas aldrig någonstans.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Kodare/avkodare på fliken Koda med en mening inskriven: resultaten för Base64, Base64URL, hexadecimalt, URL-kodning, HTML-entiteter och JavaScript-sträng, vart och ett med knappar för alternativ, kopiering, nedladdning och kodning på nytt">
  </picture>
</p>

| Grupp                 | Kodningar                                                                                                                                                                                                                                                    |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Base64 och släktingar | Base64 · Base64URL · Base32 · Base32hex · Crockford Base32 · z-base-32 · Base45 · Base58 · Base58Check · Base36 · Base62 · Ascii85 · Z85 · Base85 (RFC 1924) · basE91 · Bech32 · Bech32m · uuencode · xxencode · Eget alfabet                                |
| Byte som tal          | Hexadecimalt · Hexdump · Binärt · Oktalt · Decimala byte · Unicode-kodpunkter · Kodpunkter decimalt                                                                                                                                                          |
| URL:er och webben     | URL-kodning · URL-kodning (hela URL:en) · URL-kodning (alla tecken) · Formulärkodning · Frågesträng · HTML-entiteter · XML-escape · Punycode · Internationaliserat domännamn · Data-URI · HTTP Basic-autentisering · Parameter i HTTP-huvud · MIME-parameter |
| Escape-sekvenser      | JSON-sträng · JavaScript-sträng · Python-sträng · Python-bytes · Java- och C#-sträng · Java .properties · C-sträng · CSS-escape · %u-escape · Reguljärt uttryck · Shell-citering · SQL-sträng · CSV-fält                                                     |
| E-post                | Quoted-Printable · MIME-kodat ord · UTF-7 · Modifierad UTF-7 (IMAP)                                                                                                                                                                                          |
| Komprimering          | gzip · zlib (deflate) · Raw deflate · Brotli                                                                                                                                                                                                                 |

- **Avkoda** – klistra in ett värde, så försöker varje kodning läsa det. Tolkningarna visas med den bästa först,
  och den första märks **Mest sannolik** när värdet har den kodningens kännetecken och det som kommer ut ser ut
  som meningsfullt innehåll; tolkningar som ger samma resultat visas som en enda, och de osannolika
  tolkningarna, kodningarna som inte ändrade något och kodningarna som inte kunde läsa värdet – med vad som gick
  fel – är hopfällda.
- **Avkoda alla lager** – ett värde som har kodats flera gånger (till exempel en URL-kodad text inuti Base64)
  avkodas till slutet så fort det matas in, upp till 8 lager. Varje lager är ett steg; tryck på ett steg för att
  se dess resultat, och gå fram och tillbaka. När reglaget är av avkodas ett lager i taget.
- **Steg** – vilket resultat som helst kan tas som nästa indata, för kodning eller avkodning, så att en kedja
  som gzip, sedan Base64, sedan URL-kodning byggs upp ett steg i taget.
- **Filer och byte** – i stället för en text kan en fil på upp till 10 MB släppas, klistras in eller väljas. Det
  som kommer ut av en avkodning är inte alltid text: byte visas med sin storlek, sina första byte hexadecimalt
  och vilken sorts fil de är, en bild med en förhandsvisning, och de laddas ned med den filtypens filändelse.
- **Teckenuppsättningar** – en kodning som arbetar med byte gör först om texten till byte, i UTF-8 eller någon
  av 30 teckenuppsättningar (UTF-16, UTF-32, EUC-KR, Shift_JIS, GBK, Big5, windows-1252 med flera), med
  byteordningsmarkering och Windows-radbrytningar om så önskas. Avkodade byte läses som text i samma
  teckenuppsättning.
- **Alternativ** – de flesta kodningar har egna: utfyllnad och radlängd för Base64, alfabet för Base58,
  avgränsare och skiftläge för hexadecimalt, vilka tecken en escape-sekvens berör, och så vidare.
- **Guide** – en tredje flik förklarar kodningarna, med en sida för varje familj: fakta om den, en bild som
  verktyget självt ritar utifrån ett exempel, hur den fungerar, var den används och vad som är lätt att göra
  fel.

<p align="center"><img src="../.github/decode.png" width="720" alt="Fliken Avkoda med ”Avkoda alla lager” påslaget och ett inklistrat Base64-värde: stegen Indata, Base64 och URL-kodning, och resultatet av det sista steget, meningen som allt började med"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="Fliken Guide öppen på Base64: listan över sidor till vänster och till höger en tabell med fakta – 64 tecken, 3 byte till 4 tecken, RFC 4648 – ovanför en bild av hur ett exempels byte och bitar grupperas om till 6-bitarsgrupper och deras tecken"></p>

Varje kodning är skriven här i TypeScript, utan bibliotek, utifrån sin specifikation, och testas mot
specifikationens egna testvärden och genom att avkoda det den har kodat. Bara komprimeringarna är webbläsarens
(`CompressionStream`), och namnen på HTML-entiteterna kommer från tabellen i HTML Standard.

Verktyget finns på 22 språk – engelska, koreanska, japanska, kinesiska (förenklad och traditionell), tyska,
spanska (Spanien och Latinamerika), franska, italienska, portugisiska (Portugal och Brasilien), nederländska,
svenska, polska, ryska, turkiska, arabiska, hindi, thai, indonesiska och vietnamesiska – och följer språket på
den sida där det ligger. För andra språk visas engelska. Färgerna följer enhetens ljusa eller mörka inställning,
eller sidans egen när sidan skickar den vidare.

Källkoden i det här arkivet är MIT-licensierad. Ikonen högst upp visas som referens: den omfattas inte av
MIT-licensen utan av CC BY-SA 4.0 ([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), och byggen från
det här arkivet innehåller den inte.

## Prova

Kodare/avkodare finns på [hobbyworker.me](https://hobbyworker.me/sv/services/encoder-decoder/), på alla 22
språk.

## Krav

- En aktuell webbläsare: Chrome eller Edge 117 eller senare, Safari 16.4 eller senare, Firefox 114 eller senare.
- Brotli kräver en webbläsare vars `CompressionStream` har stöd för det – i skrivande stund Firefox 147 och
  Safari 18.4, inte Chrome eller Edge. De tre andra komprimeringarna fungerar i alla webbläsare ovan.
- Verktyget kontaktar ingenting: det gör inga anrop utöver att läsa in sina egna filer. En Content Security
  Policy måste tillåta de filerna (`script-src 'self'`), workern (`worker-src 'self'`, eller `script-src` där
  `worker-src` inte har angetts), de stilar som elementet lägger i sin egen shadow root
  (`style-src 'unsafe-inline'`) och, för förhandsvisningen av en avkodad bild, `img-src blob:`.

## Bygga

```sh
npm install
npm run dev     # demosidan på port 5188, med växlare för språk, tema och bredd
npm test        # enhetstester (Vitest)
npm run build   # dist/encoder-decoder.js, dess chunkar och THIRD_PARTY_LICENSES.txt
```

Bygge och tester har kontrollerats med Node.js 24.

`dist/encoder-decoder.js` är en ES-modul som innehåller Svelte och registrerar `<encoder-decoder>` när den läses
in. Bredvid den ligger dess chunkar, som läses in vid behov: workern som konverterar
(`encoder-decoder-worker-….js`), guiden på engelska (`encoder-decoder-en-….js`) och för varje annat språk dess
texter och dess guide (två filer med namnet `encoder-decoder-ko-….js`). Håll dem i en och samma mapp, och skicka
med `THIRD_PARTY_LICENSES.txt`.

## Användning

1. **Koda**, den första fliken: skriv eller klistra in en text, så visas de kodade värdena medan du skriver, en
   rad för varje påslagen kodning. Eller släpp en fil på textrutan, klistra in en fil eller tryck på
   **Välj en fil**: textrutan förvandlas till filens kort, och **Ta bort filen** tar tillbaka textrutan. En text
   på mer än 50 000 tecken är för lång för att visas: textrutan förvandlas till ett kort med dess storlek, hela
   texten konverteras ändå, och **Rensa texten** tar tillbaka den tomma textrutan.
2. **Välj kodningar** öppnar listan över alla 61, i de sex grupperna ovan; var och en har en knapp som öppnar
   dess sida i guiden, och **Återställ standard** slår på de sex första igen. Den sista raden bland resultaten,
   **Slå på andra kodningar**, öppnar samma lista. Enheten kommer ihåg vilka kodningar som är påslagna.
3. Varje resultat har knappar: **Alternativ** för kodningens egna inställningar, en kopieringsknapp, en
   nedladdningsknapp och **Koda resultatet igen**, som tar resultatet som indata till nästa steg.
   **Kopiera alla** kopierar alla resultat som visas, ett per rad (`Base64: …`). För ett resultat på mer än
   20 000 tecken visas början; kopiering och nedladdning ger hela resultatet.
4. **Teckenuppsättning** anger hur texten blir byte före en kodning som arbetar med byte – UTF-8 till att börja
   med. **Byteordningsmarkering (BOM)** skriver teckenuppsättningens byteordningsmarkering före texten, och
   **Windows-radbrytningar (CRLF)** kodar radbrytningarna som CR LF. Ett tecken som teckenuppsättningen inte kan
   skriva anges i resultatet i stället för att ersättas.
5. När texten på fliken Koda redan ser kodad ut säger en rad vilken kodning den ser ut som, tillsammans med
   **Avkoda**.
6. **Avkoda**, den andra fliken: klistra in ett kodat värde eller släpp en fil. Tolkningarna visas med den bästa
   först, och den första är märkt **Mest sannolik**; **Osannolika tolkningar**,
   **Kodningar som inte ändrade något** och **Kodningar som inte kunde läsa värdet** öppnar resten, den sista
   med vad som gick fel – ett tecken som kodningen inte använder och var det står, en kontrollsumma som inte
   stämmer, utfyllnad som är fel. **Teckenuppsättning** anger hur de avkodade bytena läses som text.
7. **Avkoda alla lager** fortsätter att avkoda den mest sannolika tolkningen tills ingen längre är mest
   sannolik. Stegen som har tagits visas på en rad – **Indata**, sedan varje kodning – och ett tryck på ett av
   dem visar det stegets resultat. När reglaget är av avkodar **Avkoda resultatet igen** vid en tolkning ett
   lager till. Knappen bredvid reglaget säger vad reglaget gör.
8. Ett resultat som inte är text visar **Inte text**, tillsammans med sin storlek, sina första byte hexadecimalt
   och, när bytena är en känd sorts fil, vilken sorts; en bild förhandsvisas. Nedladdningsknappen sparar bytena
   med den filtypens filändelse.
9. **Guide**, den tredje fliken, listar kodningsfamiljerna och förklarar den som valts i listan;
   **Vad kodning är** kommer först. Namnet på ett resultat på de andra flikarna öppnar dess sida, och
   **Visa på fliken Koda** på en sida slår på den kodningen.

## Användning på en sida

```html
<script type="module" src="encoder-decoder.js"></script>
<encoder-decoder></encoder-decoder>
```

Elementet har inga egna attribut.

- Språket är elementets `lang` eller den närmaste förfaderns – oftast `<html lang>` – och följer med när det
  ändras. Bara när inget element anger något språk används webbläsarens språk. Språken är `en` `ko` `ja`
  `zh-hans` `zh-hant` `id` `es` (Spanien) `es-419` (Latinamerika) `fr` `pt` (Portugal) `pt-br` (Brasilien) `vi`
  `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; taggar som `zh-TW` eller `pt-BR` mappas till rätt språk. På
  arabiska är verktyget upplagt från höger till vänster, medan byte, siffror och kod står kvar från vänster till
  höger.
- Ljust eller mörkt kommer från CSS-egenskapen `color-scheme`, som standard enhetens inställning. Om elementet
  ska följa sidans mörka läge ger du det ett eget värde: `encoder-decoder { color-scheme: inherit; }` tar över
  sidans, eller `encoder-decoder { color-scheme: dark; }` medan sidan är mörk. Webbläsare utan `light-dark()`
  (Chrome och Edge före 123, Firefox före 120, Safari före 17.5) visar de ljusa färgerna.
- Elementet fyller den bredd som dess behållare ger det och ordnar om sig när den är smal.
- `localStorage` innehåller en enda post, `encoder-decoder:preferences`: de påslagna kodningarna, deras
  alternativ, teckenuppsättningen, byteordningsmarkeringen, radbrytningen, om fliken Koda eller fliken Avkoda
  användes senast, och ”Avkoda alla lager”. Texten, filens namn och resultaten sparas aldrig.
- Sidans adress anger vilken flik som är öppen: `?tab=encode`, `?tab=decode` eller `?tab=encodings` för guiden,
  med `&encoding=base64` för en enskild kodnings sida, så det går att länka till en sida i guiden. Utan `tab`
  öppnas den flik som användes senast. Elementet skriver de två parametrarna med `history.replaceState` och
  låter alla andra parametrar vara. Det som skrivs eller klistras in läggs aldrig i adressen.
- Det användaren gör skickas ut som händelsen `encoder-decoder`, som bubblar och är composed. Dess `detail`
  innehåller typer och tal, aldrig texten, ett filnamn, ett resultat eller ett värde som har skrivits in i ett
  alternativ:

  | `detail.type` | Skickas                                                                                                                                   | Övriga fält                                                                                                                                                                                                 |
  | ------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `convert`     | när resultat visas – för en text när den har varit oförändrad i 1,5 sekunder, för en fil direkt; aldrig två gånger i rad för samma indata | `direction` (`encode` `decode`), `method` (`text` `file`), `count` – antalet visade resultat, `steps` – antalet steg som tagits innan, `top` – vid avkodning den mest sannolika kodningens id, eller `none` |
  | `copy`        | när ett resultat kopieras                                                                                                                 | `direction`, `encoding` (ett id som `base64`, eller `all`, eller `step` för ett stegs resultat)                                                                                                             |
  | `download`    | när ett resultat sparas som en fil                                                                                                        | `direction`, `encoding`                                                                                                                                                                                     |
  | `continue`    | när ett resultat tas som indata till nästa steg                                                                                           | `direction`, `encoding`, `steps` – antalet steg som finns efteråt                                                                                                                                           |
  | `direction`   | när fliken Koda eller fliken Avkoda väljs                                                                                                 | `direction`                                                                                                                                                                                                 |
  | `hint`        | när en text på fliken Koda som såg kodad ut avkodas i stället                                                                             | `encoding`                                                                                                                                                                                                  |
  | `encoding`    | när en kodning slås på eller av                                                                                                           | `encoding`, `action` (`on` `off`), `count` – antalet påslagna kodningar efteråt                                                                                                                             |
  | `option`      | när ett alternativ för en kodning ändras                                                                                                  | `encoding`, `option`, `value` – det val som gjorts, `true` eller `false` för ett reglage, och `text` för ett alternativ som skrivs in                                                                       |
  | `explain`     | när en sida i guiden öppnas                                                                                                               | `encoding` (ett id, eller `none` för sidan om kodningar i allmänhet), `placement` (`tab` `list` `row` `picker`)                                                                                             |
  | `setting`     | när en inställning ändras                                                                                                                 | `setting` (`charset` `bom` `line_ending` `unwrap`), `value` – teckenuppsättningens id, `true` eller `false`, eller `lf` eller `crlf`                                                                        |

  `EVENT`, `TAG` och typen `CoderEvent` exporteras.

Ett eget bygge kan lägga till två delar i verktyget. `buttonRowItem()` ger en Svelte-komponent som ritas i
slutet av raden under textrutan, och `footer()` en som ritas längst ned; var och en får det språk som visas
(`{ language }`) och ligger inuti verktygets shadow root, i dess färger:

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

`src/app/index.ts` registrerar ingenting, så underklassen kan ta namnet `encoder-decoder`. Källkoden är skriven
med de sökvägsalias som ställs in i `vite.config.ts` (`$domain`, `$data`, `$presentation`, `$ui`); ett bygge som
kompilerar den behöver samma alias.

## Struktur

```
src/
├── domain/         kodningarna och deras alternativ, hur var och en kodar och avkodar (codecs/), teckenuppsättningar, att hitta kodningen för ett inklistrat värde, att avgöra vilken sorts fil något är (ingen in- eller utmatning)
├── data/           den Web Worker som konverterar, webbläsarens komprimering och textavkodare, filer, localStorage, urklipp, sidans adress och språk
├── presentation/   det som gränssnittet ritar: resultaten och deras tillstånd, stegen, flikarna, guidens sidor och bilder, händelserna, språket
├── ui/             gränssnittet (Svelte), dess texter på 22 språk (words/), guiden på 22 språk (explain/), bilderna
└── app/            elementet <encoder-decoder> – index.ts är det publika API:et och registrerar ingenting, main.ts är bundelns ingångspunkt
tests/              Vitest – specifikationernas testvärden för varje kodning, kodning och avkodning tillbaka, teckenuppsättningarna, att hitta kodningen, texterna och guiden
scripts/            kontrollen av att varje import pekar inåt: ui → presentation → domain ← data
licenses/           licensmeddelandet för HTML Standards entitetsnamn och licensen för ikonen högst upp (CC BY-SA 4.0)
docs/               dessa README-filer
index.html          demosidan
```

Bara `ui` och `app` importerar Svelte; det kontrolleras av `npm run check`. Varje språks texter och guide har
samma nycklar och platshållare som de engelska, och varje översatt guide behåller den engelska guidens tal, kod
och resultat; det kontrolleras också, av typkontrollen och testerna.

## Begränsningar

- Det här är kodningar, inte kryptering: vem som helst kan avkoda dem. Hashar, signaturer och chiffer finns inte
  här, och inte heller JSON Web Tokens – delarna i en token kan avkodas som Base64URL, men ingenting verifieras.
- En fil på mer än 10 MB kan inte öppnas, och en fil läses åt gången.
- Att hitta kodningen för ett inklistrat värde är en bedömning: många värden går att läsa i flera kodningar
  (`deadbeef` är både hexadecimalt och Base64), så tolkningarna rangordnas och visas tillsammans i stället för
  att en enda slås fast.
- ”Avkoda alla lager” följer bara en tolkning som är mest sannolik, och slutar efter 8 lager.
- En text som har avkodats i fel teckenuppsättning och sparats så repareras inte; teckenuppsättningen måste
  väljas.
- Brotli beror på webbläsaren, som ovan. Zstandard och andra komprimeringar erbjuds inte.
- De äldre teckenuppsättningarna är de i WHATWG Encoding Standard; ett tecken som någon av dem inte kan skriva
  ger ett fel i stället för att ersättas.

## Licens

MIT – se [LICENSE](../LICENSE). Licenserna för Svelte och för HTML Standards entitetsnamn (CC BY 4.0) finns i
`THIRD_PARTY_LICENSES.txt`, som bygget skriver; licensmeddelandet för de senare finns också i
[`licenses/whatwg-html.txt`](../licenses/whatwg-html.txt).
Ikonen högst upp: CC BY-SA 4.0 – se [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
