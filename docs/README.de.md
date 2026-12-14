<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="App-Symbol"></p>

<h1 align="center">Encoder/Decoder für das Web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/de/services/encoder-decoder/">Website</a> · <a href="https://hobbyworker.me/de/projects/encoder-decoder/">Blog</a> · <a href="mailto:support@hobbyworker.me">Kontakt</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <b>Deutsch</b> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Eine Webkomponente, die einen Text oder eine Datei mit vielen Kodierungen auf einmal kodiert – zunächst mit
Base64, Base64URL, Hexadezimal, URL-Kodierung, HTML-Entitäten und JavaScript-String, nach dem Einschalten mit
jeder der 61 – und in der Gegenrichtung dekodiert: Fügt man einen kodierten Wert ein, findet sie heraus, welche
Kodierung es ist, und zeigt das Original. Ein mehrfach kodierter Wert wird Ebene für Ebene dekodiert, und jede
Ebene ist ein Schritt, zu dem man zurückkehren kann. Alles geschieht im Browser: Der Text, die Datei und die
Ergebnisse werden nie irgendwohin gesendet.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Encoder/Decoder im Tab „Kodieren“ mit einem eingegebenen Satz: seine Ergebnisse für Base64, Base64URL, Hexadezimal, URL-Kodierung, HTML-Entitäten und JavaScript-String, jeweils mit Schaltflächen für Optionen, Kopieren, Herunterladen und erneutes Kodieren">
  </picture>
</p>

| Gruppe               | Kodierungen                                                                                                                                                                                                                                                                   |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Base64 und Verwandte | Base64 · Base64URL · Base32 · Base32hex · Crockford Base32 · z-base-32 · Base45 · Base58 · Base58Check · Base36 · Base62 · Ascii85 · Z85 · Base85 (RFC 1924) · basE91 · Bech32 · Bech32m · uuencode · xxencode · Eigenes Alphabet                                             |
| Bytes als Zahlen     | Hexadezimal · Hex-Dump · Binär · Oktal · Bytes dezimal · Unicode-Codepoints · Codepoints dezimal                                                                                                                                                                              |
| URLs und Web         | URL-Kodierung · URL-Kodierung (ganze URL) · URL-Kodierung (jedes Zeichen) · Formular-Kodierung · Query-String · HTML-Entitäten · XML-Escapes · Punycode · Internationalisierter Domainname · Data-URI · HTTP-Basic-Authentifizierung · HTTP-Header-Parameter · MIME-Parameter |
| Escape-Sequenzen     | JSON-String · JavaScript-String · Python-String · Python-Bytes · Java- und C#-String · Java .properties · C-String · CSS-Escapes · %u-Escapes · Regulärer Ausdruck · Shell-Quoting · SQL-String · CSV-Feld                                                                    |
| E-Mail               | Quoted-Printable · MIME-Encoded-Word · UTF-7 · Modifiziertes UTF-7 (IMAP)                                                                                                                                                                                                     |
| Komprimierung        | gzip · zlib (deflate) · Raw Deflate · Brotli                                                                                                                                                                                                                                  |

- **Dekodieren** – Fügt man einen Wert ein, versucht jede Kodierung, ihn zu lesen. Die Lesarten erscheinen
  geordnet, die beste zuerst, und die erste ist mit **Am wahrscheinlichsten** markiert, wenn der Wert die
  Merkmale dieser Kodierung trägt und das, was herauskommt, nach sinnvollem Inhalt aussieht; Lesarten mit
  demselben Ergebnis werden als eine angezeigt, und die unwahrscheinlichen Lesarten, die Kodierungen, die nichts
  geändert haben, und die, die den Wert nicht lesen konnten – samt dem, was nicht stimmte –, sind eingeklappt.
- **Alle Ebenen dekodieren** – Ein mehrfach kodierter Wert (etwa ein URL-kodierter Text in Base64) wird gleich
  beim Einfügen bis zum Ende dekodiert, bis zu 8 Ebenen. Jede Ebene ist ein Schritt; drückt man auf einen
  Schritt, erscheint dessen Ergebnis, und man kann vor- und zurückspringen. Ist der Schalter aus, wird jeweils
  nur eine Ebene dekodiert.
- **Schritte** – Jedes Ergebnis lässt sich als nächste Eingabe verwenden, zum Kodieren wie zum Dekodieren,
  sodass eine Kette wie gzip, dann Base64, dann URL-Kodierung Schritt für Schritt entsteht.
- **Dateien und Bytes** – Statt eines Texts lässt sich eine Datei von bis zu 10 MB ablegen, einfügen oder
  auswählen. Was beim Dekodieren herauskommt, ist nicht immer Text: Bytes werden mit ihrer Größe, ihren ersten
  Bytes hexadezimal und der Art der Datei angezeigt, ein Bild mit einer Vorschau, und sie werden mit der
  Dateiendung dieser Art heruntergeladen.
- **Zeichensätze** – Eine Kodierung, die mit Bytes arbeitet, wandelt den Text zuerst in Bytes um, in UTF-8 oder
  einem von 30 Zeichensätzen (UTF-16, UTF-32, EUC-KR, Shift_JIS, GBK, Big5, windows-1252 und anderen), auf
  Wunsch mit Byte-Order-Mark und Windows-Zeilenumbrüchen. Dekodierte Bytes werden im selben Zeichensatz als Text
  gelesen.
- **Optionen** – Die meisten Kodierungen haben eigene: Padding und Zeilenlänge bei Base64, das Alphabet bei
  Base58, Trennzeichen und Groß-/Kleinschreibung bei Hexadezimal, welche Zeichen ein Escape maskiert, und so
  weiter.
- **Erklärungen** – Ein dritter Tab erklärt die Kodierungen, mit einer Seite für jede Familie: ihre Eckdaten,
  eine Zeichnung, die das Tool selbst aus einem Beispiel erstellt, wie sie funktioniert, wo sie verwendet wird
  und was man leicht falsch macht.

<p align="center"><img src="../.github/decode.png" width="720" alt="Der Tab „Dekodieren“ mit eingeschaltetem „Alle Ebenen dekodieren“ und einem eingefügten Base64-Wert: die Schritte Eingabe, Base64 und URL-Kodierung sowie das Ergebnis des letzten Schritts, der Satz, mit dem alles begann"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="Der Tab „Erklärungen“, geöffnet bei Base64: links die Liste der Seiten, rechts eine Tabelle mit Eckdaten – 64 Zeichen, 3 Bytes zu 4 Zeichen, RFC 4648 – über einer Zeichnung, in der die Bytes und Bits eines Beispiels zu 6-Bit-Gruppen neu gruppiert sind, mit deren Zeichen"></p>

Jede Kodierung ist hier in TypeScript geschrieben, ohne Bibliothek, nach ihrer Spezifikation, und wird mit den
Testwerten der Spezifikation selbst geprüft sowie dadurch, dass das Kodierte wieder dekodiert wird. Nur die
Komprimierungen kommen vom Browser (`CompressionStream`), und die Namen der HTML-Entitäten stammen aus der
Tabelle des HTML Standard.

Das Tool ist in 22 Sprachen verfügbar – Englisch, Koreanisch, Japanisch, Chinesisch (vereinfacht und
traditionell), Deutsch, Spanisch (Spanien und Lateinamerika), Französisch, Italienisch, Portugiesisch (Portugal
und Brasilien), Niederländisch, Schwedisch, Polnisch, Russisch, Türkisch, Arabisch, Hindi, Thai, Indonesisch und
Vietnamesisch – und richtet sich nach der Sprache der Seite, in der es steht. Bei anderen Sprachen erscheint es
auf Englisch. Seine Farben folgen der Hell- oder Dunkel-Einstellung des Geräts – oder der Einstellung der Seite,
wenn die Seite sie weitergibt.

Der Quellcode in diesem Repository steht unter der MIT-Lizenz. Das Symbol ganz oben dient nur der Anschauung: Es
fällt nicht unter die MIT-Lizenz, sondern unter CC BY-SA 4.0
([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), und Builds aus diesem Repository enthalten es
nicht.

## Ausprobieren

Der Encoder/Decoder läuft auf [hobbyworker.me](https://hobbyworker.me/de/services/encoder-decoder/), in allen 22
Sprachen.

## Voraussetzungen

- Ein aktueller Browser: Chrome oder Edge ab Version 117, Safari ab 16.4, Firefox ab 114.
- Brotli braucht einen Browser, dessen `CompressionStream` es unterstützt – zum Zeitpunkt des Schreibens sind
  das Firefox 147 und Safari 18.4, nicht aber Chrome oder Edge. Die anderen drei Komprimierungen funktionieren
  in allen oben genannten Browsern.
- Es gibt keine Verbindungen nach außen: Das Tool stellt keine Anfragen, außer um seine eigenen Dateien zu
  laden. Eine Content Security Policy muss diese Dateien erlauben (`script-src 'self'`), außerdem den Worker
  (`worker-src 'self'`, oder `script-src`, wo `worker-src` nicht gesetzt ist), die Styles, die das Element in
  seinen eigenen Shadow Root legt (`style-src 'unsafe-inline'`), und für die Vorschau eines dekodierten Bilds
  `img-src blob:`.

## Bauen

```sh
npm install
npm run dev     # die Demoseite auf Port 5188, mit Umschaltern für Sprache, Theme und Breite
npm test        # Unit-Tests (Vitest)
npm run build   # dist/encoder-decoder.js, seine Chunks und THIRD_PARTY_LICENSES.txt
```

Bauen und Testen wurden mit Node.js 24 geprüft.

`dist/encoder-decoder.js` ist ein ES-Modul, das Svelte enthält und beim Laden `<encoder-decoder>` registriert.
Daneben liegen seine Chunks, die bei Bedarf geladen werden: der Worker, der die Umwandlung übernimmt
(`encoder-decoder-worker-….js`), die Erklärungen auf Englisch (`encoder-decoder-en-….js`) und für jede andere
Sprache ihre Texte und ihre Erklärungen (zwei Dateien mit dem Namen `encoder-decoder-ko-….js`). Alle gehören in
denselben Ordner, und `THIRD_PARTY_LICENSES.txt` wird mit ihnen ausgeliefert.

## Verwendung

1. **Kodieren**, der erste Tab: Text eingeben oder einfügen – die kodierten Werte erscheinen schon beim Tippen,
   eine Zeile für jede eingeschaltete Kodierung. Oder eine Datei auf das Textfeld ziehen, eine Datei einfügen
   oder auf **Datei auswählen** drücken: Das Textfeld wird zur Karte der Datei, und **Datei entfernen** bringt
   es zurück. Ein Text mit mehr als 50.000 Zeichen ist zu lang zum Anzeigen: Das Textfeld wird zu einer Karte
   mit seiner Größe, der ganze Text wird trotzdem umgewandelt, und **Text löschen** bringt das leere Textfeld
   zurück.
2. **Kodierungen auswählen** öffnet die Liste aller 61, in den sechs Gruppen von oben; jede Kodierung hat eine
   Schaltfläche, die ihre Seite in den Erklärungen öffnet, und **Auf Standard zurücksetzen** schaltet wieder die
   ersten sechs ein. Die letzte Zeile der Ergebnisse, **Andere Kodierungen einschalten**, öffnet dieselbe Liste.
   Die eingeschalteten Kodierungen bleiben auf dem Gerät gespeichert.
3. Jedes Ergebnis hat Schaltflächen: **Optionen** für die eigenen Einstellungen der Kodierung, eine Schaltfläche
   zum Kopieren, eine zum Herunterladen und **Dieses Ergebnis erneut kodieren**, womit das Ergebnis zur Eingabe
   eines nächsten Schritts wird. **Alles kopieren** kopiert alle angezeigten Ergebnisse, eines pro Zeile
   (`Base64: …`). Von einem Ergebnis mit mehr als 20.000 Zeichen wird der Anfang angezeigt; beim Kopieren und
   Herunterladen ist alles enthalten.
4. **Zeichensatz** legt fest, wie der Text vor einer Kodierung, die mit Bytes arbeitet, zu Bytes wird – anfangs
   ist das UTF-8. **Byte-Order-Mark (BOM)** schreibt die Byte-Order-Mark des Zeichensatzes vor den Text, und
   **Windows-Zeilenumbrüche (CRLF)** kodiert die Zeilenumbrüche als CR LF. Ein Zeichen, das der Zeichensatz
   nicht darstellen kann, wird im Ergebnis genannt, statt ersetzt zu werden.
5. Sieht der Text im Tab „Kodieren“ schon kodiert aus, nennt eine Zeile die Kodierung, nach der er aussieht,
   zusammen mit **Dekodieren**.
6. **Dekodieren**, der zweite Tab: einen kodierten Wert einfügen oder eine Datei ablegen. Die Lesarten
   erscheinen geordnet, die beste zuerst, und die erste ist mit **Am wahrscheinlichsten** markiert;
   **Unwahrscheinliche Lesarten**, **Kodierungen ohne Änderung** und
   **Kodierungen, die den Wert nicht lesen konnten** öffnen die übrigen, die letzte Liste mit dem, was nicht
   stimmte – ein Zeichen, das in der Kodierung nicht vorkommt, und seine Position, eine Prüfsumme, die nicht
   stimmt, ein falsches Padding. **Zeichensatz** legt fest, wie die dekodierten Bytes als Text gelesen werden.
7. **Alle Ebenen dekodieren** dekodiert die wahrscheinlichste Lesart immer weiter, bis keine mehr am
   wahrscheinlichsten ist. Die durchlaufenen Schritte stehen in einer Reihe – **Eingabe**, dann jede
   Kodierung –, und ein Druck auf einen davon zeigt das Ergebnis dieses Schritts. Ist der Schalter aus,
   dekodiert **Dieses Ergebnis erneut dekodieren** an einer Lesart eine weitere Ebene. Die Schaltfläche neben
   dem Schalter erklärt, was er tut.
8. Bei einem Ergebnis, das kein Text ist, steht **Kein Text**, dazu seine Größe, seine ersten Bytes hexadezimal
   und, wenn die Bytes eine bekannte Art von Datei sind, welche; ein Bild wird als Vorschau gezeigt. Die
   Schaltfläche zum Herunterladen speichert die Bytes mit der Dateiendung dieser Art.
9. **Erklärungen**, der dritte Tab, listet die Familien der Kodierungen auf und erklärt die in der Liste
   ausgewählte; **Was Kodierung ist** steht an erster Stelle. In den anderen Tabs öffnet der Name eines
   Ergebnisses dessen Seite, und **Im Tab „Kodieren“ anzeigen** auf einer Seite schaltet diese Kodierung ein.

## Einbinden in eine Seite

```html
<script type="module" src="encoder-decoder.js"></script>
<encoder-decoder></encoder-decoder>
```

Das Element hat keine eigenen Attribute.

- Die Sprache ist das `lang` des Elements oder des nächsten Vorfahren – meist `<html lang>` – und ändert sich
  mit ihm. Nur wenn kein Element eine Sprache angibt, wird die Sprache des Browsers verwendet. Die Sprachen sind
  `en` `ko` `ja` `zh-hans` `zh-hant` `id` `es` (Spanien) `es-419` (Lateinamerika) `fr` `pt` (Portugal) `pt-br`
  (Brasilien) `vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; Tags wie `zh-TW` oder `pt-BR` werden
  zugeordnet. Im Arabischen ist das Tool von rechts nach links angeordnet, wobei Bytes, Ziffern und Code von
  links nach rechts bleiben.
- Hell oder dunkel ergibt sich aus der CSS-Eigenschaft `color-scheme`, standardmäßig aus der Einstellung des
  Geräts. Soll das Element dem Dunkelmodus der Seite folgen, braucht es einen eigenen Wert:
  `encoder-decoder { color-scheme: inherit; }` übernimmt den der Seite, oder
  `encoder-decoder { color-scheme: dark; }`, solange die Seite dunkel ist. Browser ohne `light-dark()` (Chrome
  und Edge vor 123, Firefox vor 120, Safari vor 17.5) zeigen die hellen Farben.
- Das Element füllt die Breite, die sein Container ihm gibt, und ordnet sich neu an, wenn sie schmal ist.
- `localStorage` enthält einen einzigen Eintrag, `encoder-decoder:preferences`: die eingeschalteten Kodierungen,
  ihre Optionen, den Zeichensatz, die Byte-Order-Mark, den Zeilenumbruch, ob zuletzt der Tab „Kodieren“ oder der
  Tab „Dekodieren“ verwendet wurde, und „Alle Ebenen dekodieren“. Der Text, der Dateiname und die Ergebnisse
  werden nie gespeichert.
- Die Adresse der Seite gibt an, welcher Tab offen ist: `?tab=encode`, `?tab=decode` oder `?tab=encodings` für
  die Erklärungen, mit `&encoding=base64` für die Seite einer Kodierung, sodass sich eine Seite der Erklärungen
  verlinken lässt. Ohne `tab` öffnet sich der zuletzt verwendete Tab. Das Element schreibt die beiden Parameter
  mit `history.replaceState` und lässt alle anderen Parameter, wie sie sind. Was getippt oder eingefügt wird,
  gelangt nie in die Adresse.
- Was Nutzerinnen und Nutzer tun, geht als `encoder-decoder`-Event nach außen, das bubbelt und composed ist.
  Sein `detail` enthält Arten und Zahlen, nie den Text, einen Dateinamen, ein Ergebnis oder einen Wert, der in
  eine Option getippt wurde:

  | `detail.type` | Gesendet                                                                                                                                                                     | Weitere Felder                                                                                                                                                                                                 |
  | ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `convert`     | wenn Ergebnisse angezeigt werden – bei einem Text, sobald er 1,5 Sekunden unverändert geblieben ist, bei einer Datei sofort; nie zweimal hintereinander für dieselbe Eingabe | `direction` (`encode` `decode`), `method` (`text` `file`), `count` – angezeigte Ergebnisse, `steps` – zuvor durchlaufene Schritte, `top` – beim Dekodieren die ID der wahrscheinlichsten Kodierung oder `none` |
  | `copy`        | wenn ein Ergebnis kopiert wird                                                                                                                                               | `direction`, `encoding` (eine ID wie `base64`, oder `all`, oder `step` für das Ergebnis eines Schritts)                                                                                                        |
  | `download`    | wenn ein Ergebnis als Datei gespeichert wird                                                                                                                                 | `direction`, `encoding`                                                                                                                                                                                        |
  | `continue`    | wenn ein Ergebnis zur Eingabe des nächsten Schritts gemacht wird                                                                                                             | `direction`, `encoding`, `steps` – danach vorhandene Schritte                                                                                                                                                  |
  | `direction`   | wenn der Tab „Kodieren“ oder der Tab „Dekodieren“ gewählt wird                                                                                                               | `direction`                                                                                                                                                                                                    |
  | `hint`        | wenn ein Text im Tab „Kodieren“, der kodiert aussah, stattdessen dekodiert wird                                                                                              | `encoding`                                                                                                                                                                                                     |
  | `encoding`    | wenn eine Kodierung ein- oder ausgeschaltet wird                                                                                                                             | `encoding`, `action` (`on` `off`), `count` – danach eingeschaltete Kodierungen                                                                                                                                 |
  | `option`      | wenn eine Option einer Kodierung geändert wird                                                                                                                               | `encoding`, `option`, `value` – die getroffene Wahl, `true` oder `false` bei einem Schalter und `text` bei einer Option, die getippt wird                                                                      |
  | `explain`     | wenn eine Seite der Erklärungen geöffnet wird                                                                                                                                | `encoding` (eine ID, oder `none` für die Seite über Kodierungen im Allgemeinen), `placement` (`tab` `list` `row` `picker`)                                                                                     |
  | `setting`     | wenn eine Einstellung geändert wird                                                                                                                                          | `setting` (`charset` `bom` `line_ending` `unwrap`), `value` – die ID des Zeichensatzes, `true` oder `false`, oder `lf` oder `crlf`                                                                             |

  `EVENT`, `TAG` und der Typ `CoderEvent` werden exportiert.

Ein eigener Build kann dem Tool zwei Teile hinzufügen. `buttonRowItem()` liefert eine Svelte-Komponente, die am
Ende der Zeile unter dem Textfeld gezeichnet wird, und `footer()` eine, die ganz unten gezeichnet wird; beide
bekommen die gerade angezeigte Sprache (`{ language }`) und liegen im Shadow Root des Tools, in dessen Farben:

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

`src/app/index.ts` registriert nichts, sodass die Unterklasse den Namen `encoder-decoder` übernehmen kann. Der
Quelltext verwendet die Pfad-Aliase, die in `vite.config.ts` gesetzt sind (`$domain`, `$data`, `$presentation`,
`$ui`); ein Build, der ihn kompiliert, braucht dieselben.

## Aufbau

```
src/
├── domain/         die Kodierungen und ihre Optionen, wie jede kodiert und dekodiert (codecs/), Zeichensätze, das Erkennen der Kodierung eines eingefügten Werts, das Bestimmen der Art einer Datei (keine Ein- oder Ausgabe)
├── data/           der Web Worker, der die Umwandlung übernimmt, Komprimierung und Text-Decoder des Browsers, Dateien, localStorage, die Zwischenablage, Adresse und Sprache der Seite
├── presentation/   was die Oberfläche zeichnet: die Ergebnisse und ihre Zustände, die Schritte, die Tabs, die Seiten und Zeichnungen der Erklärungen, die Events, die Sprache
├── ui/             die Oberfläche (Svelte), ihre Texte in 22 Sprachen (words/), die Erklärungen in 22 Sprachen (explain/), die Zeichnungen
└── app/            das Element <encoder-decoder> – index.ts ist die öffentliche API und registriert nichts, main.ts ist der Einstiegspunkt des Bundles
tests/              Vitest – die Testwerte der Spezifikationen für jede Kodierung, Kodieren und wieder Dekodieren, die Zeichensätze, das Erkennen der Kodierung, die Texte und die Erklärungen
scripts/            die Prüfung, dass jeder Import nach innen zeigt: ui → presentation → domain ← data
licenses/           der Hinweis zu den Entitätsnamen des HTML Standard und die Lizenz des Symbols ganz oben (CC BY-SA 4.0)
docs/               diese READMEs
index.html          die Demoseite
```

Nur `ui` und `app` importieren Svelte; `npm run check` stellt das sicher. Die Texte und die Erklärungen jeder
Sprache haben dieselben Schlüssel und Platzhalter wie die englischen, und jede übersetzte Erklärung behält die
Zahlen, den Code und die Ergebnisse der englischen bei; auch das stellen die Typprüfung und die Tests sicher.

## Einschränkungen

- Das sind Kodierungen, keine Verschlüsselung: Jeder kann sie dekodieren. Hashes, Signaturen und Chiffren sind
  nicht dabei, ebenso wenig JSON Web Tokens – die Teile eines Tokens lassen sich als Base64URL dekodieren, aber
  geprüft wird nichts.
- Eine Datei über 10 MB kann nicht geöffnet werden, und es wird jeweils nur eine Datei gelesen.
- Die Kodierung eines eingefügten Werts zu erkennen, ist eine Einschätzung: Viele Werte lassen sich in mehreren
  Kodierungen lesen (`deadbeef` ist ebenso Hexadezimal wie Base64), daher werden die Lesarten nach Rang geordnet
  und zusammen angezeigt, statt eine einzige als die richtige auszugeben.
- „Alle Ebenen dekodieren“ folgt nur einer Lesart, die am wahrscheinlichsten ist, und hört nach 8 Ebenen auf.
- Ein Text, der im falschen Zeichensatz dekodiert und so gespeichert wurde, wird nicht repariert; der
  Zeichensatz muss ausgewählt werden.
- Brotli hängt wie oben beschrieben vom Browser ab. Zstandard und andere Komprimierungen werden nicht angeboten.
- Die älteren Zeichensätze sind die des WHATWG Encoding Standard; ein Zeichen, das einer von ihnen nicht
  darstellen kann, führt zu einem Fehler, statt ersetzt zu werden.

## Lizenz

MIT – siehe [LICENSE](../LICENSE). Die Lizenzen von Svelte und der Entitätsnamen des HTML Standard (CC BY 4.0)
stehen in `THIRD_PARTY_LICENSES.txt`, das der Build schreibt; der Hinweis zu Letzteren steht außerdem in
[`licenses/whatwg-html.txt`](../licenses/whatwg-html.txt).
Das Symbol ganz oben: CC BY-SA 4.0 – siehe [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
