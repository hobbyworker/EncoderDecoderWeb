<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Icona dell’app"></p>

<h1 align="center">Codifica/Decodifica per il web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/it/services/encoder-decoder/">Sito web</a> · <a href="https://hobbyworker.me/it/projects/encoder-decoder/">Blog</a> · <a href="mailto:support@hobbyworker.me">Contatti</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <b>Italiano</b> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Un componente web che codifica un testo o un file con molte codifiche contemporaneamente — all'inizio Base64,
Base64URL, esadecimale, codifica URL, entità HTML e stringa JavaScript, e una qualsiasi delle 61 una volta
attivata — e decodifica nel verso opposto: incolla un valore codificato e lo strumento scopre di quale codifica
si tratta e mostra l'originale. Un valore codificato più volte viene decodificato un livello alla volta, e ogni
livello è un passaggio a cui si può tornare. Tutto avviene nel browser: il testo, il file e i risultati non
vengono mai inviati da nessuna parte.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Codifica/Decodifica nella scheda «Codifica» con una frase inserita: i risultati in Base64, Base64URL, esadecimale, codifica URL, entità HTML e stringa JavaScript, ciascuno con i pulsanti per le opzioni, la copia, il download e una nuova codifica">
  </picture>
</p>

| Gruppo                | Codifiche                                                                                                                                                                                                                                                                        |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Base64 e simili       | Base64 · Base64URL · Base32 · Base32hex · Crockford Base32 · z-base-32 · Base45 · Base58 · Base58Check · Base36 · Base62 · Ascii85 · Z85 · Base85 (RFC 1924) · basE91 · Bech32 · Bech32m · uuencode · xxencode · Alfabeto personalizzato                                         |
| Byte come numeri      | Esadecimale · Dump esadecimale · Binario · Ottale · Byte in decimale · Code point Unicode · Code point in decimale                                                                                                                                                               |
| URL e web             | Codifica URL · Codifica URL (URL intero) · Codifica URL (ogni carattere) · Codifica dei form · Query string · Entità HTML · Escape XML · Punycode · Nome di dominio internazionalizzato · Data URI · Autenticazione HTTP Basic · Parametro di intestazione HTTP · Parametro MIME |
| Escape nelle stringhe | Stringa JSON · Stringa JavaScript · Stringa Python · Bytes Python · Stringa Java e C# · Java .properties · Stringa C · Escape CSS · Escape %u · Espressione regolare · Virgolette per la shell · Stringa SQL · Campo CSV                                                         |
| Email                 | Quoted-Printable · Parola codificata MIME · UTF-7 · UTF-7 modificato IMAP                                                                                                                                                                                                        |
| Compressione          | gzip · zlib (deflate) · Deflate grezzo · Brotli                                                                                                                                                                                                                                  |

- **Decodifica**: incolla un valore e tutte le codifiche provano a leggerlo. I risultati compaiono dal più al
  meno probabile, e il primo è contrassegnato con **Più probabile** quando il valore ha i segni caratteristici
  di quella codifica e ciò che ne esce sembra avere un senso; i risultati uguali sono mostrati come uno solo,
  mentre quelli poco probabili, le codifiche che non hanno cambiato nulla e quelle che non sono riuscite a
  leggerlo — con ciò che è andato storto — restano ripiegati.
- **Decodifica tutti i livelli**: un valore codificato più volte (per esempio un testo con codifica URL dentro
  Base64) viene decodificato fino in fondo appena inserito, fino a 8 livelli. Ogni livello è un passaggio; premi
  un passaggio per vederne il risultato e spostati avanti e indietro. Con l'interruttore disattivato viene
  decodificato un livello alla volta.
- **Passaggi**: qualsiasi risultato può essere preso come input successivo, per codificare o per decodificare,
  così una catena come gzip, poi Base64, poi codifica URL si costruisce un passaggio alla volta.
- **File e byte**: al posto di un testo si può trascinare, incollare o scegliere un file fino a 10 MB. Ciò che
  esce dalla decodifica non è sempre un testo: i byte sono mostrati con la loro dimensione, i primi byte in
  esadecimale e il tipo di file che sono — un'immagine, con un'anteprima — e vengono scaricati con l'estensione
  di quel tipo.
- **Set di caratteri**: una codifica che lavora sui byte trasforma prima il testo in byte, in UTF-8 o in uno
  qualsiasi di 30 set di caratteri (UTF-16, UTF-32, EUC-KR, Shift_JIS, GBK, Big5, windows-1252 e altri), con un
  indicatore dell'ordine dei byte e i fine riga di Windows se richiesti. I byte decodificati vengono letti come
  testo nello stesso set di caratteri.
- **Opzioni**: la maggior parte delle codifiche ha le proprie, come il padding e la lunghezza della riga di
  Base64, l'alfabeto di Base58, il separatore e le maiuscole o minuscole dell'esadecimale, quali caratteri tocca
  un escape, e così via.
- **Guida**: una terza scheda spiega le codifiche, con una pagina per ogni famiglia che ne presenta le
  caratteristiche, uno schema che lo strumento stesso ricava da un campione, come funziona, dove si usa e dove è
  facile sbagliare.

<p align="center"><img src="../.github/decode.png" width="720" alt="La scheda «Decodifica» con «Decodifica tutti i livelli» attivo e un valore Base64 incollato: i passaggi Input, Base64 e Codifica URL, e il risultato dell'ultimo passaggio, la frase di partenza"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="La scheda «Guida» aperta su Base64: a sinistra l'elenco delle pagine e a destra una tabella delle caratteristiche — 64 caratteri, da 3 byte a 4 caratteri, RFC 4648 — sopra uno schema dei byte e dei bit di un campione, raggruppati di nuovo in gruppi di 6 bit con i rispettivi caratteri"></p>

Ogni codifica è scritta qui in TypeScript, senza librerie, a partire dalla sua specifica, ed è verificata con i
vettori di test della specifica stessa e decodificando ciò che ha codificato. Solo le compressioni sono quelle
del browser (`CompressionStream`), e i nomi delle entità HTML sono la tabella dell'HTML Standard.

Lo strumento è disponibile in 22 lingue — inglese, coreano, giapponese, cinese (semplificato e tradizionale),
tedesco, spagnolo (Spagna e America Latina), francese, italiano, portoghese (Portogallo e Brasile), olandese,
svedese, polacco, russo, turco, arabo, hindi, thailandese, indonesiano e vietnamita — e segue la lingua della
pagina in cui si trova. Per le altre lingue usa l'inglese. I suoi colori seguono l'impostazione chiara o scura
del dispositivo, oppure quella della pagina quando la pagina gliela passa.

Il codice sorgente di questo repository è distribuito con licenza MIT. L’icona in alto è mostrata solo a titolo
illustrativo: non è coperta dalla licenza MIT ma dalla licenza CC BY-SA 4.0
([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), e non è inclusa nelle build ottenute da questo
repository.

## Provalo

Codifica/Decodifica è online su [hobbyworker.me](https://hobbyworker.me/it/services/encoder-decoder/), in tutte
le 22 lingue.

## Requisiti

- Un browser aggiornato: Chrome o Edge 117 o successivi, Safari 16.4 o successivi, Firefox 114 o successivi.
- Brotli richiede un browser il cui `CompressionStream` lo supporti — al momento in cui scriviamo Firefox 147 e
  Safari 18.4, non Chrome né Edge. Le altre tre compressioni funzionano in tutti i browser indicati sopra.
- Nessun server viene contattato: lo strumento non fa richieste oltre al caricamento dei propri file. Una
  Content Security Policy deve consentire quei file (`script-src 'self'`), il worker (`worker-src 'self'`,
  oppure `script-src` dove `worker-src` non è impostato), gli stili che l'elemento inserisce nel proprio shadow
  root (`style-src 'unsafe-inline'`) e, per l'anteprima di un'immagine decodificata, `img-src blob:`.

## Compilazione

```sh
npm install
npm run dev     # la pagina demo sulla porta 5188, con i selettori di lingua, tema e larghezza
npm test        # test unitari (Vitest)
npm run build   # dist/encoder-decoder.js, i suoi chunk e THIRD_PARTY_LICENSES.txt
```

La compilazione e i test sono stati verificati con Node.js 24.

`dist/encoder-decoder.js` è un modulo ES che include Svelte e registra `<encoder-decoder>` al caricamento.
Accanto ci sono i suoi chunk, caricati quando servono: il worker che esegue le conversioni
(`encoder-decoder-worker-….js`), la guida in inglese (`encoder-decoder-en-….js`) e, per ogni altra lingua, i suoi
testi e la sua guida (due file chiamati `encoder-decoder-ko-….js`). Tienili nella stessa cartella e distribuisci
insieme a loro `THIRD_PARTY_LICENSES.txt`.

## Uso

1. **Codifica**, la prima scheda: scrivi o incolla un testo e i valori codificati compaiono mentre scrivi, una
   riga per ogni codifica attivata. Oppure trascina un file sulla casella di testo, incollane uno o premi
   **Scegli un file**: la casella di testo diventa il riquadro del file, e **Rimuovi il file** la fa tornare. Un
   testo di oltre 50.000 caratteri è troppo lungo per essere mostrato: la casella di testo diventa un riquadro
   con la sua dimensione, la conversione avviene comunque su tutto il testo e **Cancella il testo** riporta la
   casella vuota.
2. **Scegli le codifiche** apre l'elenco di tutte e 61, nei sei gruppi indicati sopra; ognuna ha un pulsante che
   apre la sua pagina nella guida, e **Ripristina predefiniti** riattiva le prime sei. L'ultima riga dei
   risultati, **Attiva altre codifiche**, apre lo stesso elenco. Le codifiche attivate vengono ricordate sul
   dispositivo.
3. Ogni risultato ha dei pulsanti: **Opzioni** per le impostazioni proprie della codifica, un pulsante di copia,
   un pulsante di download e **Codifica di nuovo questo risultato**, che prende il risultato come input di un
   passaggio successivo. **Copia tutto** copia tutti i risultati mostrati, uno per riga (`Base64: …`). Di un
   risultato di oltre 20.000 caratteri viene mostrato l'inizio; copiandolo o scaricandolo lo si ottiene per
   intero.
4. **Set di caratteri** indica come il testo diventa byte prima di una codifica che lavora sui byte — all'inizio
   UTF-8. **Indicatore dell'ordine dei byte (BOM)** scrive l'indicatore del set di caratteri prima del testo, e
   **Fine riga di Windows (CRLF)** codifica gli a capo come CR LF. Un carattere che il set di caratteri non può
   rappresentare viene indicato nel risultato invece di essere sostituito.
5. Quando il testo nella scheda Codifica sembra già codificato, una riga indica a quale codifica somiglia, con
   **Decodifica**.
6. **Decodifica**, la seconda scheda: incolla un valore codificato oppure trascina un file. I risultati
   compaiono dal più al meno probabile, e il primo è contrassegnato con **Più probabile**;
   **Risultati poco probabili**, **Codifiche che non hanno cambiato nulla** e
   **Codifiche che non sono riuscite a leggerlo** aprono gli altri, l'ultimo con ciò che è andato storto: un
   carattere che la codifica non usa e la sua posizione, un checksum che non corrisponde, un padding non
   corretto. **Set di caratteri** indica come i byte decodificati vengono letti come testo.
7. **Decodifica tutti i livelli** continua a decodificare il risultato più probabile finché nessun risultato è
   il più probabile. I passaggi compiuti compaiono in fila — **Input**, poi ogni codifica — e premendone uno si
   vede il risultato di quel passaggio. Con l'interruttore disattivato, il pulsante
   **Decodifica di nuovo questo risultato** di un risultato decodifica un altro livello. Il pulsante accanto
   all'interruttore spiega che cosa fa quest'ultimo.
8. Un risultato che non è un testo riporta **Non è testo**, con la sua dimensione, i primi byte in esadecimale
   e, quando i byte sono un tipo di file noto, quale; di un'immagine viene mostrata l'anteprima. Il pulsante di
   download salva i byte con l'estensione di quel tipo.
9. **Guida**, la terza scheda, elenca le famiglie di codifiche e spiega quella scelta dall'elenco;
   **Che cos'è la codifica** viene per prima. Nelle altre schede il nome di un risultato apre la sua pagina, e
   **Mostra nella scheda Codifica**, in una pagina, attiva quella codifica.

## Uso in una pagina

```html
<script type="module" src="encoder-decoder.js"></script>
<encoder-decoder></encoder-decoder>
```

L'elemento non ha attributi propri.

- La lingua è quella dell'attributo `lang` dell'elemento o dell'antenato più vicino — di solito `<html lang>` —
  e cambia insieme a esso. La lingua del browser viene usata solo quando nessun elemento ne dichiara una. Le
  lingue sono `en` `ko` `ja` `zh-hans` `zh-hant` `id` `es` (Spagna) `es-419` (America Latina) `fr` `pt`
  (Portogallo) `pt-br` (Brasile) `vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; tag come `zh-TW` o
  `pt-BR` vengono ricondotti a una di queste. In arabo lo strumento è disposto da destra a sinistra, mentre i
  byte, le cifre e il codice restano da sinistra a destra.
- La modalità chiara o scura dipende dalla proprietà CSS `color-scheme`, che per impostazione predefinita segue
  il dispositivo. Per seguire la modalità scura della pagina, impostala sull'elemento:
  `encoder-decoder { color-scheme: inherit; }` prende quella della pagina, oppure
  `encoder-decoder { color-scheme: dark; }` finché la pagina è scura. I browser senza `light-dark()` (Chrome ed
  Edge prima della versione 123, Firefox prima della 120, Safari prima della 17.5) mostrano i colori chiari.
- L'elemento occupa la larghezza che gli dà il contenitore e si ridispone quando è stretta.
- `localStorage` conserva una sola voce, `encoder-decoder:preferences`: le codifiche attivate, le loro opzioni,
  il set di caratteri, l'indicatore dell'ordine dei byte, il fine riga, quale tra le schede Codifica e
  Decodifica è stata usata per ultima, e Decodifica tutti i livelli. Il testo, il nome del file e i risultati
  non vengono mai conservati.
- L'indirizzo della pagina dice quale scheda è aperta: `?tab=encode`, `?tab=decode` oppure `?tab=encodings` per
  la guida, con `&encoding=base64` per la pagina di una codifica, così si può creare un link a una pagina della
  guida. Senza `tab` si apre l'ultima scheda usata. L'elemento scrive i due parametri con
  `history.replaceState` e lascia invariati tutti gli altri. Ciò che viene scritto o incollato non finisce mai
  nell'indirizzo.
- Ciò che fa l'utente viene emesso come evento `encoder-decoder`, che risale il DOM (bubbling) e attraversa lo
  shadow root (composed). Il suo `detail` contiene tipi e numeri, mai il testo, il nome di un file, un risultato
  o un valore scritto in un'opzione:

  | `detail.type` | Inviato                                                                                                                                                             | Altri campi                                                                                                                                                                                                                   |
  | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `convert`     | quando vengono mostrati i risultati — per un testo, dopo che è rimasto invariato per 1,5 secondi; per un file, subito; mai due volte di seguito per lo stesso input | `direction` (`encode` `decode`), `method` (`text` `file`), `count` — il numero di risultati mostrati, `steps` — il numero di passaggi compiuti prima, `top` — in decodifica, l'id della codifica più probabile, oppure `none` |
  | `copy`        | quando viene copiato un risultato                                                                                                                                   | `direction`, `encoding` (un id come `base64`, oppure `all`, oppure `step` per il risultato di un passaggio)                                                                                                                   |
  | `download`    | quando un risultato viene salvato come file                                                                                                                         | `direction`, `encoding`                                                                                                                                                                                                       |
  | `continue`    | quando un risultato viene preso come input del passaggio successivo                                                                                                 | `direction`, `encoding`, `steps` — il numero di passaggi presenti dopo                                                                                                                                                        |
  | `direction`   | quando viene scelta la scheda Codifica o la scheda Decodifica                                                                                                       | `direction`                                                                                                                                                                                                                   |
  | `hint`        | quando un testo nella scheda Codifica che sembrava codificato viene invece decodificato                                                                             | `encoding`                                                                                                                                                                                                                    |
  | `encoding`    | quando una codifica viene attivata o disattivata                                                                                                                    | `encoding`, `action` (`on` `off`), `count` — il numero di codifiche attive dopo la modifica                                                                                                                                   |
  | `option`      | quando viene modificata un'opzione di una codifica                                                                                                                  | `encoding`, `option`, `value` — la scelta fatta, `true` o `false` per un interruttore, e `text` per un'opzione che si scrive                                                                                                  |
  | `explain`     | quando viene aperta una pagina della guida                                                                                                                          | `encoding` (un id, oppure `none` per la pagina sulle codifiche in generale), `placement` (`tab` `list` `row` `picker`)                                                                                                        |
  | `setting`     | quando viene modificata un'impostazione                                                                                                                             | `setting` (`charset` `bom` `line_ending` `unwrap`), `value` — l'id del set di caratteri, `true` o `false`, oppure `lf` o `crlf`                                                                                               |

  `EVENT`, `TAG` e il tipo `CoderEvent` sono esportati.

Chi compila una propria variante può aggiungere due parti allo strumento. `buttonRowItem()` restituisce un
componente Svelte disegnato alla fine della riga sotto la casella di testo, e `footer()` uno disegnato in fondo;
ciascuno riceve la lingua mostrata (`{ language }`) e si trova dentro lo shadow root dello strumento, con i suoi
colori:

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

`src/app/index.ts` non registra nulla, quindi la sottoclasse può prendere il nome `encoder-decoder`. Il codice
sorgente usa gli alias di percorso definiti in `vite.config.ts` (`$domain`, `$data`, `$presentation`, `$ui`);
chi lo compila ha bisogno degli stessi alias.

## Struttura

```
src/
├── domain/         le codifiche e le loro opzioni, come ciascuna codifica e decodifica (codecs/), i set di caratteri, la ricerca della codifica di un valore incollato, il riconoscimento del tipo di un file (nessun input/output)
├── data/           il Web Worker che esegue le conversioni, la compressione e i decodificatori di testo del browser, i file, localStorage, gli appunti, l'indirizzo e la lingua della pagina
├── presentation/   ciò che l'interfaccia disegna: i risultati e i loro stati, i passaggi, le schede, le pagine e gli schemi della guida, gli eventi, la lingua
├── ui/             l'interfaccia (Svelte), i suoi testi in 22 lingue (words/), la guida in 22 lingue (explain/), gli schemi
└── app/            l'elemento <encoder-decoder> — index.ts è l'API pubblica e non registra nulla, main.ts è il punto di ingresso del bundle
tests/              Vitest — i vettori di test delle specifiche per ogni codifica, codifica e decodifica di ritorno, i set di caratteri, la ricerca della codifica, i testi e la guida
scripts/            il controllo che ogni import punti verso l'interno: ui → presentation → domain ← data
licenses/           la nota di licenza dei nomi delle entità dell'HTML Standard e la licenza dell’icona in alto (CC BY-SA 4.0)
docs/               questi README
index.html          la pagina demo
```

Solo `ui` e `app` importano Svelte; `npm run check` lo verifica. I testi e la guida di ogni lingua hanno le
stesse chiavi e gli stessi segnaposto dell'inglese, e ogni guida tradotta mantiene i numeri, il codice e i
risultati di quella inglese; lo verificano anche il controllo dei tipi e i test.

## Limiti

- Sono codifiche, non cifratura: chiunque può decodificarle. Hash, firme e cifrari non ci sono, e nemmeno i JSON
  Web Token — le parti di un token si possono decodificare come Base64URL, ma non viene verificato nulla.
- Un file di oltre 10 MB non può essere aperto, e viene letto un file alla volta.
- Trovare la codifica di un valore incollato è una valutazione: molti valori si leggono in più codifiche
  (`deadbeef` è sia esadecimale sia Base64), perciò i risultati vengono ordinati e mostrati insieme, senza darne
  uno per certo.
- Decodifica tutti i livelli segue solo un risultato che sia il più probabile, e si ferma dopo 8 livelli.
- Un testo decodificato con il set di caratteri sbagliato e salvato così non viene riparato; il set di caratteri
  va scelto.
- Brotli dipende dal browser, come indicato sopra. Zstandard e altre compressioni non sono disponibili.
- I set di caratteri legacy sono quelli del WHATWG Encoding Standard; un carattere che uno di essi non può
  rappresentare dà un errore invece di essere sostituito.

## Licenza

MIT — vedi [LICENSE](../LICENSE). Le licenze di Svelte e dei nomi delle entità dell'HTML Standard (CC BY 4.0) si
trovano in `THIRD_PARTY_LICENSES.txt`, scritto durante la compilazione; la nota di licenza di questi ultimi è
anche in [`licenses/whatwg-html.txt`](../licenses/whatwg-html.txt).
L’icona in alto: CC BY-SA 4.0 – vedi [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
